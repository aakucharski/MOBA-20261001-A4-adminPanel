"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import { Icon, type IconName } from "./icon";

const navigationItems: { href: string; icon: IconName; label: string; meta?: string }[] = [
  { href: "/admin", icon: "dashboard", label: "Dashboard", meta: "3" },
  { href: "/planner", icon: "calendar", label: "Planner", meta: "8" },
  { href: "/components", icon: "grid", label: "UI library" },
];

export function PanelShell({
  aside,
  children,
  footer,
}: {
  aside?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPage = navigationItems.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="ac-shell" data-has-aside={aside ? "true" : undefined} data-has-footer={footer ? "true" : undefined}>
      <aside className="ac-left-sidebar" data-open={menuOpen || undefined}>
        <div className="ac-sidebar-brand">
          <Link aria-label="All Concierge dashboard" className="ac-wordmark" href="/admin">
            ALL CONCIERGE
          </Link>
          <button
            aria-label="Close navigation"
            className="ac-sidebar-close"
            onClick={() => setMenuOpen(false)}
            type="button"
          >
            <Icon name="x" />
          </button>
        </div>
        <nav aria-label="Admin navigation" className="ac-sidebar-nav">
          <span className="ac-sidebar-label">Workspace</span>
          {navigationItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link aria-current={active ? "page" : undefined} href={item.href} key={item.href}>
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
                {item.meta ? <small>{item.meta}</small> : null}
              </Link>
            );
          })}
        </nav>
        <div className="ac-sidebar-account">
          <span className="ac-avatar" data-size="small">JK</span>
          <span>
            <strong>Jon Kelly</strong>
            <small>Administrator</small>
          </span>
        </div>
      </aside>

      <button
        aria-label="Close navigation"
        className="ac-sidebar-backdrop"
        data-open={menuOpen || undefined}
        onClick={() => setMenuOpen(false)}
        type="button"
      />

      <div className="ac-shell-main">
        <header className="ac-contextbar">
          <button
            aria-expanded={menuOpen}
            aria-label="Open navigation"
            className="ac-mobile-menu-button"
            onClick={() => setMenuOpen(true)}
            type="button"
          >
            <Icon name="menu" />
          </button>
          <span className="ac-mobile-wordmark">All Concierge</span>
          <div className="ac-contextbar-location">
            <span>Admin workspace</span>
            <Icon name="chevron-right" size={13} />
            <strong>{currentPage?.label ?? "Dashboard"}</strong>
          </div>
          <div className="ac-contextbar-actions">
            <button aria-label="Notifications" className="ac-contextbar-icon" type="button">
              <Icon name="bell" size={18} />
              <span className="ac-notification-dot" />
            </button>
          </div>
        </header>

        <div className="ac-workspace" data-has-aside={aside ? "true" : undefined}>
          <div className="ac-workspace-main">{children}</div>
          {aside ? <aside aria-label="Context details" className="ac-detail-sidebar">{aside}</aside> : null}
        </div>

        {footer ? <footer className="ac-screen-footer">{footer}</footer> : null}
      </div>
    </div>
  );
}

export function Tabs({
  defaultValue,
  items,
}: {
  defaultValue?: string;
  items: { content: ReactNode; label: string; value: string }[];
}) {
  const [active, setActive] = useState(defaultValue ?? items[0]?.value ?? "");
  const activeItem = items.find((item) => item.value === active) ?? items[0];

  return (
    <div className="ac-tabs">
      <div aria-label="Content tabs" className="ac-tab-list" role="tablist">
        {items.map((item) => (
          <button
            aria-selected={active === item.value}
            className="ac-tab"
            key={item.value}
            onClick={() => setActive(item.value)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="ac-tab-panel" role="tabpanel">{activeItem?.content}</div>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="ac-breadcrumbs">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          {item.href ? <a href={item.href}>{item.label}</a> : <span>{item.label}</span>}
          {index < items.length - 1 ? <Icon name="chevron-right" size={13} /> : null}
        </span>
      ))}
    </nav>
  );
}

export function Pagination({
  current = 1,
  pages = 4,
}: {
  current?: number;
  pages?: number;
}) {
  return (
    <nav aria-label="Pagination" className="ac-pagination">
      <button aria-label="Previous page" disabled={current === 1} type="button">
        <Icon name="chevron-left" size={16} />
      </button>
      {Array.from({ length: pages }, (_, index) => index + 1).map((page) => (
        <button aria-current={page === current ? "page" : undefined} key={page} type="button">
          {page}
        </button>
      ))}
      <button aria-label="Next page" disabled={current === pages} type="button">
        <Icon name="chevron-right" size={16} />
      </button>
    </nav>
  );
}

export function BottomNavigation({
  active,
  items,
}: {
  active: string;
  items: { icon: IconName; label: string; value: string }[];
}) {
  return (
    <nav aria-label="Bottom navigation" className="ac-bottom-navigation">
      {items.map((item) => (
        <button
          aria-current={active === item.value ? "page" : undefined}
          key={item.value}
          type="button"
        >
          <Icon name={item.icon} size={18} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
