import type { ReactNode } from "react";

import { Icon } from "./icon";
import { StatusPill } from "./core";

export function Toolbar({ children }: { children: ReactNode }) {
  return <div className="ac-toolbar">{children}</div>;
}

export function FilterBar({ children }: { children: ReactNode }) {
  return <div className="ac-filter-bar">{children}</div>;
}

export type PlannerBooking = {
  client: string;
  id: string;
  service: string;
  status: "confirmed" | "scheduled" | "declined" | "info" | "neutral";
  statusLabel: string;
  time: string;
  venue: string;
  workers: string;
};

export function BookingCard({
  booking,
  onClick,
  compact = false,
}: {
  booking: PlannerBooking;
  compact?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      className="ac-booking-card"
      data-compact={compact || undefined}
      onClick={onClick}
      type="button"
    >
      <span className="ac-booking-card-top">
        <span className="ac-booking-time">{booking.time}</span>
        <StatusPill tone={booking.status}>{booking.statusLabel}</StatusPill>
      </span>
      <strong>{booking.service}</strong>
      <span className="ac-booking-venue"><Icon name="map-pin" size={14} />{booking.venue}</span>
      {!compact ? (
        <span className="ac-booking-foot">
          <span>{booking.client}</span>
          <span>{booking.workers}</span>
        </span>
      ) : null}
    </button>
  );
}

export function PlannerWeek({
  days,
}: {
  days: {
    date: string;
    id: string;
    label: string;
    items: ReactNode;
    today?: boolean;
  }[];
}) {
  return (
    <div className="ac-planner-scroll">
      <div className="ac-planner-week">
        {days.map((day) => (
          <section className="ac-planner-day" data-today={day.today || undefined} key={day.id}>
            <header>
              <span>{day.label}</span>
              <strong>{day.date}</strong>
            </header>
            <div className="ac-planner-day-body">{day.items}</div>
          </section>
        ))}
      </div>
    </div>
  );
}

export function AssignmentRow({
  initials,
  name,
  role,
  state,
}: {
  initials: string;
  name: string;
  role: string;
  state: ReactNode;
}) {
  return (
    <div className="ac-assignment-row">
      <span className="ac-avatar" data-size="small">{initials}</span>
      <span>
        <strong>{name}</strong>
        <small>{role}</small>
      </span>
      {state}
    </div>
  );
}

export function PlannerLegend() {
  return (
    <div className="ac-planner-legend" aria-label="Planner status legend">
      <span><i data-tone="confirmed" />Confirmed</span>
      <span><i data-tone="scheduled" />Awaiting terms</span>
      <span><i data-tone="declined" />Cancelled</span>
    </div>
  );
}
