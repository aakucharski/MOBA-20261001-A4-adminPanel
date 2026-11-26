import type { ButtonHTMLAttributes, KeyboardEvent, ReactNode } from "react";

import { Icon, type IconName } from "./icon";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "key";
type ButtonSize = "small" | "medium" | "large";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  iconLeft?: IconName;
  iconRight?: IconName;
};

export function Button({
  children,
  fullWidth = false,
  iconLeft,
  iconRight,
  size = "medium",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className="ac-button"
      data-full-width={fullWidth || undefined}
      data-size={size}
      data-variant={variant}
      type={type}
    >
      {iconLeft ? <Icon name={iconLeft} size={size === "small" ? 15 : 17} /> : null}
      <span>{children}</span>
      {iconRight ? <Icon name={iconRight} size={size === "small" ? 15 : 17} /> : null}
    </button>
  );
}

type TextLinkProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  arrow?: boolean;
};

export function TextLink({ arrow = true, children, href = "#", onClick }: TextLinkProps) {
  return (
    <a className="ac-text-link" href={href} onClick={onClick}>
      <span>{children}</span>
      {arrow ? <Icon name="arrow-right" size={16} /> : null}
    </a>
  );
}

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: IconName;
  label: string;
  variant?: "plain" | "outlined";
};

export function IconButton({
  icon,
  label,
  type = "button",
  variant = "plain",
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      aria-label={label}
      className="ac-icon-button"
      data-variant={variant}
      title={label}
      type={type}
    >
      <Icon name={icon} />
    </button>
  );
}

type CardProps = {
  children: ReactNode;
  variant?: "default" | "featured" | "muted";
  padding?: "compact" | "default" | "roomy";
};

export function Card({ children, padding = "default", variant = "default" }: CardProps) {
  return (
    <section className="ac-card" data-padding={padding} data-variant={variant}>
      {children}
    </section>
  );
}

export function CardHeader({
  action,
  description,
  title,
}: {
  action?: ReactNode;
  description?: ReactNode;
  title: ReactNode;
}) {
  return (
    <div className="ac-card-header">
      <div className="ac-card-heading">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {action ? <div className="ac-card-header-action">{action}</div> : null}
    </div>
  );
}

export function CardFooter({ children }: { children: ReactNode }) {
  return <div className="ac-card-footer">{children}</div>;
}

type StatusTone = "confirmed" | "scheduled" | "declined" | "neutral" | "info";

export function StatusPill({ children, tone = "neutral" }: { children: ReactNode; tone?: StatusTone }) {
  return (
    <span className="ac-status-pill" data-tone={tone}>
      <span aria-hidden="true" className="ac-status-dot" />
      {children}
    </span>
  );
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "green" | "gold" }) {
  return <span className="ac-tag" data-tone={tone}>{children}</span>;
}

export function Avatar({ initials, size = "medium" }: { initials: string; size?: "small" | "medium" | "large" }) {
  return <span aria-label={initials} className="ac-avatar" data-size={size}>{initials}</span>;
}

type Metric = {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
};

export function MetricStrip({ items }: { items: Metric[] }) {
  return (
    <div className="ac-metric-strip">
      {items.map((item) => (
        <div className="ac-metric" key={item.label}>
          <span className="ac-metric-label">{item.label}</span>
          <strong>{item.value}</strong>
          {item.detail ? <small>{item.detail}</small> : null}
        </div>
      ))}
    </div>
  );
}

type Column<T> = {
  align?: "left" | "right" | "center";
  header: ReactNode;
  key: string;
  render: (row: T) => ReactNode;
  width?: string;
};

export function DataTable<T>({
  caption,
  columns,
  getRowKey,
  onRowClick,
  rows,
}: {
  caption?: string;
  columns: Column<T>[];
  getRowKey?: (row: T, index: number) => string | number;
  onRowClick?: (row: T) => void;
  rows: T[];
}) {
  return (
    <div className="ac-table-wrap">
      <table className="ac-table">
        {caption ? <caption>{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <th data-align={column.align ?? "left"} key={column.key} style={{ width: column.width }}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              className={onRowClick ? "ac-table-row-button" : undefined}
              key={getRowKey?.(row, rowIndex) ?? rowIndex}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              onKeyDown={onRowClick ? (event: KeyboardEvent<HTMLTableRowElement>) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onRowClick(row);
                }
              } : undefined}
              tabIndex={onRowClick ? 0 : undefined}
            >
              {columns.map((column) => (
                <td data-align={column.align ?? "left"} key={column.key}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EmptyState({
  action,
  description,
  icon = "calendar",
  title,
}: {
  action?: ReactNode;
  description: ReactNode;
  icon?: IconName;
  title: ReactNode;
}) {
  return (
    <div className="ac-empty-state">
      <span className="ac-empty-icon"><Icon name={icon} size={22} /></span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

export function Alert({
  children,
  title,
  tone = "info",
}: {
  children?: ReactNode;
  title: ReactNode;
  tone?: "info" | "success" | "warning" | "danger";
}) {
  return (
    <div className="ac-alert" data-tone={tone} role={tone === "danger" ? "alert" : "status"}>
      <Icon name={tone === "success" ? "check-circle" : tone === "info" ? "help" : "alert"} />
      <div>
        <strong>{title}</strong>
        {children ? <p>{children}</p> : null}
      </div>
    </div>
  );
}

export function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div className="ac-progress">
      <div className="ac-progress-label">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div
        aria-label={`${label}: ${value}%`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={value}
        className="ac-progress-track"
        role="progressbar"
      >
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function ShowcaseGrid({ children }: { children: ReactNode }) {
  return <div className="ac-showcase-grid">{children}</div>;
}

export function ShowcaseItem({
  children,
  code,
  description,
  title,
}: {
  children: ReactNode;
  code: string;
  description?: string;
  title: string;
}) {
  return (
    <article className="ac-showcase-item">
      <div className="ac-showcase-copy">
        <h3>{title}</h3>
        {description ? <p>{description}</p> : null}
      </div>
      <div className="ac-showcase-preview">{children}</div>
      <pre className="ac-code"><code>{code}</code></pre>
    </article>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return <main className="ac-page">{children}</main>;
}

export function PageHeader({
  action,
  eyebrow,
  subtitle,
  title,
}: {
  action?: ReactNode;
  eyebrow?: ReactNode;
  subtitle?: ReactNode;
  title: ReactNode;
}) {
  return (
    <header className="ac-page-header">
      <div>
        {eyebrow ? <span className="ac-eyebrow">{eyebrow}</span> : null}
        <h1>{title}</h1>
        {subtitle ? <p className="ac-page-subtitle">{subtitle}</p> : null}
      </div>
      {action ? <div className="ac-page-header-action">{action}</div> : null}
    </header>
  );
}

export function SectionHeading({
  action,
  description,
  title,
}: {
  action?: ReactNode;
  description?: ReactNode;
  title: ReactNode;
}) {
  return (
    <div className="ac-section-heading">
      <div>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

export function Grid({
  children,
  columns = "two",
}: {
  children: ReactNode;
  columns?: "two" | "three" | "four" | "split" | "balanced";
}) {
  return <div className="ac-grid" data-columns={columns}>{children}</div>;
}

export function Stack({ children }: { children: ReactNode }) {
  return <div className="ac-stack">{children}</div>;
}

export function Inline({ children }: { children: ReactNode }) {
  return <div className="ac-inline">{children}</div>;
}

export function ScreenFooter({
  children,
  context,
}: {
  children: ReactNode;
  context?: ReactNode;
}) {
  return (
    <>
      <div className="ac-screen-footer-context">{context}</div>
      <div className="ac-screen-footer-actions">{children}</div>
    </>
  );
}
