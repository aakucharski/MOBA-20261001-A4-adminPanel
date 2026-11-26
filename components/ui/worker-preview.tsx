import type { ReactNode } from "react";

import { Avatar, Progress, StatusPill, Tag } from "./core";

export type WorkerPreviewData = {
  availability: string;
  email: string;
  lastOpened: string;
  name: string;
  nextAssignment?: string;
  phone: string;
  profileComplete: number;
  role: string;
  status: "approved" | "review" | "restricted";
  statusLabel: string;
  documents: {
    label: string;
    state: "Approved" | "Under review" | "Expired";
  }[];
};

export function WorkerPreviewPanel({
  footer,
  worker,
}: {
  footer?: ReactNode;
  worker: WorkerPreviewData;
}) {
  return (
    <div className="ac-worker-preview">
      <header className="ac-detail-sidebar-header">
        <div className="ac-detail-sidebar-profile">
          <Avatar initials={initials(worker.name)} size="large" />
          <div>
            <h2>{worker.name}</h2>
            <p>{worker.role}</p>
          </div>
        </div>
        <StatusPill tone={worker.status === "approved" ? "confirmed" : "scheduled"}>
          {worker.statusLabel}
        </StatusPill>
      </header>

      <section>
        <h3>Profile</h3>
        <dl className="ac-sidebar-definition">
          <div><dt>Email</dt><dd>{worker.email}</dd></div>
          <div><dt>Phone</dt><dd>{worker.phone}</dd></div>
          <div><dt>Availability</dt><dd>{worker.availability}</dd></div>
          <div><dt>Last opened app</dt><dd>{worker.lastOpened}</dd></div>
        </dl>
        <Progress label="Profile complete" value={worker.profileComplete} />
      </section>

      <section>
        <h3>Documents</h3>
        <div className="ac-sidebar-list">
          {worker.documents.map((document) => (
            <div className="ac-sidebar-list-row" key={document.label}>
              <span>{document.label}</span>
              <StatusPill tone={document.state === "Approved" ? "confirmed" : document.state === "Expired" ? "declined" : "scheduled"}>
                {document.state}
              </StatusPill>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Next assignment</h3>
        {worker.nextAssignment ? (
          <div className="ac-sidebar-callout">
            <Tag tone="green">Scheduled</Tag>
            <strong>{worker.nextAssignment}</strong>
          </div>
        ) : (
          <p className="ac-sidebar-empty">No upcoming assignment.</p>
        )}
      </section>

      {footer ? <footer className="ac-detail-sidebar-footer">{footer}</footer> : null}
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}
