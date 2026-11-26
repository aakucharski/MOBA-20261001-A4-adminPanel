import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";

const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 9333;
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--remote-allow-origins=*",
    `--remote-debugging-port=${port}`,
    "--user-data-dir=/private/tmp/all-concierge-visual-qa",
    "--window-size=1440,1200",
    "about:blank",
  ],
  { stdio: "ignore" },
);

async function waitForChrome() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (response.ok) return response.json();
    } catch {
      // Chrome is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Chrome did not expose the debugging endpoint.");
}

const targets = await waitForChrome();
const pageTarget = targets.find((target) => target.type === "page");
if (!pageTarget) throw new Error("No page target found.");

const socket = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let messageId = 0;
const pending = new Map();
const runtimeErrors = [];
socket.addEventListener("message", (event) => {
  const message = JSON.parse(String(event.data));
  if (message.method === "Runtime.exceptionThrown") {
    runtimeErrors.push(message.params.exceptionDetails?.text ?? "Runtime exception");
  }
  if (message.method === "Log.entryAdded" && message.params.entry.level === "error") {
    runtimeErrors.push(message.params.entry.text);
  }
  if (!message.id) return;
  const request = pending.get(message.id);
  if (!request) return;
  pending.delete(message.id);
  if (message.error) request.reject(new Error(message.error.message));
  else request.resolve(message.result);
});

function send(method, params = {}) {
  const id = ++messageId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    awaitPromise: true,
    expression,
    returnByValue: true,
  });
  return result.result.value;
}

async function capture(name, url, width, height, fullPage = true) {
  await send("Emulation.setDeviceMetricsOverride", {
    deviceScaleFactor: 1,
    height,
    mobile: width < 600,
    screenHeight: height,
    screenWidth: width,
    width,
  });
  await send("Page.navigate", { url });

  for (let attempt = 0; attempt < 80; attempt += 1) {
    const ready = await evaluate("document.readyState === 'complete'");
    if (ready) break;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  await new Promise((resolve) => setTimeout(resolve, 500));

  const layout = await send("Page.getLayoutMetrics");
  const content = layout.cssContentSize;
  const overflow = await evaluate(`(() => {
    const root = document.documentElement;
    const width = root.clientWidth;
    if (root.scrollWidth <= width) return [];
    return [...document.querySelectorAll("body *")]
      .map((element) => ({
        tag: element.tagName.toLowerCase(),
        className: typeof element.className === "string" ? element.className : "",
        left: Math.round(element.getBoundingClientRect().left),
        right: Math.round(element.getBoundingClientRect().right),
        width: Math.round(element.getBoundingClientRect().width),
      }))
      .filter((element) => element.right > width + 1 || element.left < -1)
      .slice(0, 20);
  })()`);

  const screenshot = await send("Page.captureScreenshot", {
    captureBeyondViewport: fullPage,
    clip: fullPage
      ? {
          height: Math.min(content.height, 14000),
          scale: 1,
          width: content.width,
          x: 0,
          y: 0,
        }
      : undefined,
    format: "png",
    fromSurface: true,
  });
  await writeFile(`/private/tmp/all-concierge-${name}.png`, Buffer.from(screenshot.data, "base64"));
  console.log(JSON.stringify({
    content: { height: Math.round(content.height), width: Math.round(content.width) },
    name,
    overflow,
  }));
}

async function waitForReady() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const ready = await evaluate("document.readyState === 'complete'");
    if (ready) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}

async function captureViewport(name) {
  const screenshot = await send("Page.captureScreenshot", {
    captureBeyondViewport: false,
    format: "png",
    fromSurface: true,
  });
  await writeFile(`/private/tmp/all-concierge-${name}.png`, Buffer.from(screenshot.data, "base64"));
}

try {
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await capture("admin-desktop-full", "http://127.0.0.1:3000/admin/", 1440, 1200);
  await capture("admin-mobile-full", "http://127.0.0.1:3000/admin/", 390, 844);
  await capture("planner-mobile-full", "http://127.0.0.1:3000/planner/", 390, 844);
  await capture("components-mobile-full", "http://127.0.0.1:3000/components/", 390, 844);
  await capture("planner-desktop-full", "http://127.0.0.1:3000/planner/", 1440, 1200);
  await capture("components-desktop-full", "http://127.0.0.1:3000/components/", 1440, 1200);

  await send("Emulation.setDeviceMetricsOverride", {
    deviceScaleFactor: 1,
    height: 1200,
    mobile: false,
    screenHeight: 1200,
    screenWidth: 1440,
    width: 1440,
  });
  await send("Page.navigate", { url: "http://127.0.0.1:3000/admin/" });
  await waitForReady();
  await new Promise((resolve) => setTimeout(resolve, 1500));
  const workerSidebar = await evaluate(`(() => {
    const rows = [...document.querySelectorAll(".ac-table-row-button")];
    rows[1]?.click();
    return document.querySelector(".ac-worker-preview h2")?.textContent ?? null;
  })()`);
  await new Promise((resolve) => setTimeout(resolve, 500));
  const selectedWorker = await evaluate("document.querySelector('.ac-worker-preview h2')?.textContent ?? null");
  const drawerOpened = await evaluate(`(() => {
    const button = [...document.querySelectorAll(".ac-screen-footer button")]
      .find((element) => element.textContent?.includes("Review requests"));
    button?.click();
    return Boolean(button);
  })()`);
  await new Promise((resolve) => setTimeout(resolve, 700));
  const drawerMetrics = await evaluate(`(() => {
    const drawer = document.querySelector('.ac-overlay[data-kind="form"]');
    if (!drawer) return null;
    const rect = drawer.getBoundingClientRect();
    return {
      footerHeight: Math.round(drawer.querySelector(".ac-overlay-footer")?.getBoundingClientRect().height ?? 0),
      headerHeight: Math.round(drawer.querySelector(".ac-overlay-header")?.getBoundingClientRect().height ?? 0),
      height: Math.round(rect.height),
      width: Math.round(rect.width),
    };
  })()`);
  await captureViewport("admin-form-drawer");

  const madeDirty = await evaluate(`(() => {
    const input = document.querySelector("#request-rate");
    const closeButton = document.querySelector('.ac-overlay[data-kind="form"] .ac-overlay-header button');
    if (!(input instanceof HTMLInputElement) || !(closeButton instanceof HTMLButtonElement)) return false;
    const valueSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    valueSetter?.call(input, "30.00");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    closeButton.click();
    return true;
  })()`);
  await new Promise((resolve) => setTimeout(resolve, 300));
  const confirmation = await evaluate(`(() => {
    const dialog = document.querySelector('.ac-overlay[data-kind="confirm"]');
    return dialog ? {
      buttons: [...dialog.querySelectorAll(".ac-overlay-footer button")].map((button) => button.textContent),
      title: dialog.querySelector(".ac-overlay-header h2")?.textContent ?? null,
    } : null;
  })()`);
  await captureViewport("admin-unsaved-dialog");
  const keptEditing = await evaluate(`(() => {
    const button = [...document.querySelectorAll('.ac-overlay[data-kind="confirm"] button')]
      .find((element) => element.textContent?.includes("Keep editing"));
    button?.click();
    return Boolean(button);
  })()`);
  await new Promise((resolve) => setTimeout(resolve, 200));
  const drawerAfterKeep = Boolean(await evaluate(`Boolean(document.querySelector('.ac-overlay[data-kind="form"]'))`));
  const confirmAfterKeep = Boolean(await evaluate(`Boolean(document.querySelector('.ac-overlay[data-kind="confirm"]'))`));
  await evaluate(`document.querySelector('.ac-overlay[data-kind="form"] .ac-overlay-header button')?.click()`);
  await new Promise((resolve) => setTimeout(resolve, 200));
  const discarded = await evaluate(`(() => {
    const button = [...document.querySelectorAll('.ac-overlay[data-kind="confirm"] button')]
      .find((element) => element.textContent?.includes("Close without saving"));
    button?.click();
    return Boolean(button);
  })()`);
  await new Promise((resolve) => setTimeout(resolve, 250));
  const drawerAfterDiscard = Boolean(await evaluate(`Boolean(document.querySelector('.ac-overlay[data-kind="form"]'))`));
  console.log(JSON.stringify({
    confirmAfterKeep,
    confirmation,
    drawerAfterKeep,
    drawerAfterDiscard,
    drawerMetrics,
    drawerOpened,
    discarded,
    keptEditing,
    madeDirty,
    name: "admin-interactions",
    runtimeErrors,
    selectedWorker,
    workerSidebar,
  }));
} finally {
  socket.close();
  chrome.kill("SIGTERM");
}
