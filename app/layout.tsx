import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./design-system.css";

export const metadata: Metadata = {
  title: {
    default: "All Concierge Admin",
    template: "%s | All Concierge",
  },
  description: "Admin workspace, planner and UI component templates for All Concierge.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
