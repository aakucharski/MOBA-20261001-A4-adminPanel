"use client";

import { useState } from "react";

import {
  Alert,
  Avatar,
  Button,
  Card,
  CardHeader,
  DataTable,
  Field,
  FormDrawer,
  FormGrid,
  Grid,
  Input,
  MetricStrip,
  Page,
  PageHeader,
  PanelShell,
  Progress,
  SectionHeading,
  Select,
  Stack,
  StatusPill,
  ScreenFooter,
  Tag,
  Textarea,
  TextLink,
  Toast,
  WorkerPreviewPanel,
  type WorkerPreviewData,
} from "@/components/ui";

type Job = {
  company: string;
  service: string;
  slot: string;
  status: "In progress" | "Scheduled";
  time: string;
  workers: string;
};

type Worker = {
  availability: string;
  lastOpened: string;
  name: string;
  role: string;
};

const jobs: Job[] = [
  {
    company: "12 Hay Hill",
    service: "Furniture Removal",
    slot: "1 of 2 · Unset",
    time: "18:00 to 19:30",
    workers: "2 porters",
    status: "In progress",
  },
  {
    company: "Maison Aster",
    service: "Front of House",
    slot: "Evening cover",
    time: "20:00 to 00:30",
    workers: "3 hosts",
    status: "Scheduled",
  },
  {
    company: "12 Hay Hill",
    service: "Furniture Removal",
    slot: "2 of 2 · Set",
    time: "23:00 to 00:30",
    workers: "2 porters",
    status: "Scheduled",
  },
];

const workers: Worker[] = [
  {
    availability: "Yes · 16:00 to 02:00",
    lastOpened: "12 minutes ago",
    name: "Maya Bennett",
    role: "Porter",
  },
  {
    availability: "Yes · all day",
    lastOpened: "Today, 09:40",
    name: "Theo Clarke",
    role: "Porter",
  },
  {
    availability: "No",
    lastOpened: "3 days ago",
    name: "Elena Rossi",
    role: "Door Supervisor",
  },
  {
    availability: "Yes · 18:00 to 01:00",
    lastOpened: "35 minutes ago",
    name: "James Okafor",
    role: "Hospitality Host",
  },
];

const workerProfiles: Record<string, WorkerPreviewData> = {
  "Maya Bennett": {
    availability: "Today · 16:00 to 02:00",
    documents: [
      { label: "Right to work", state: "Approved" },
      { label: "Photo ID", state: "Approved" },
      { label: "Food safety", state: "Under review" },
    ],
    email: "maya.bennett@example.com",
    lastOpened: "12 minutes ago",
    name: "Maya Bennett",
    nextAssignment: "Security cover · Berkeley House",
    phone: "+44 7700 900 141",
    profileComplete: 92,
    role: "Porter",
    status: "approved",
    statusLabel: "Approved",
  },
  "Theo Clarke": {
    availability: "Today · all day",
    documents: [
      { label: "Right to work", state: "Approved" },
      { label: "Photo ID", state: "Approved" },
      { label: "Manual handling", state: "Approved" },
    ],
    email: "theo.clarke@example.com",
    lastOpened: "Today, 09:40",
    name: "Theo Clarke",
    nextAssignment: "Furniture removal · The Lansdowne",
    phone: "+44 7700 900 223",
    profileComplete: 100,
    role: "Porter",
    status: "approved",
    statusLabel: "Approved",
  },
  "Elena Rossi": {
    availability: "Not available today",
    documents: [
      { label: "Right to work", state: "Approved" },
      { label: "Photo ID", state: "Approved" },
      { label: "SIA licence", state: "Expired" },
    ],
    email: "elena.rossi@example.com",
    lastOpened: "3 days ago",
    name: "Elena Rossi",
    phone: "+44 7700 900 318",
    profileComplete: 78,
    role: "Door Supervisor",
    status: "restricted",
    statusLabel: "Restricted",
  },
  "James Okafor": {
    availability: "Today · 18:00 to 01:00",
    documents: [
      { label: "Right to work", state: "Approved" },
      { label: "Photo ID", state: "Under review" },
      { label: "Hospitality training", state: "Approved" },
    ],
    email: "james.okafor@example.com",
    lastOpened: "35 minutes ago",
    name: "James Okafor",
    nextAssignment: "Front of house · Maison Aster",
    phone: "+44 7700 900 407",
    profileComplete: 86,
    role: "Hospitality Host",
    status: "review",
    statusLabel: "Under review",
  },
};

export default function AdminPage() {
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);
  const [workerFormOpen, setWorkerFormOpen] = useState(false);
  const [selectedWorkerName, setSelectedWorkerName] = useState("Maya Bennett");
  const [toastOpen, setToastOpen] = useState(false);
  const [toastTitle, setToastTitle] = useState("Worker profile saved");
  const selectedWorker = workerProfiles[selectedWorkerName] ?? workerProfiles["Maya Bennett"];

  return (
    <PanelShell
      aside={<WorkerPreviewPanel worker={selectedWorker} />}
      footer={
        <ScreenFooter
          context={
            <>
              <strong>3 booking requests</strong> are waiting for pricing and assignment.
            </>
          }
        >
          <Button onClick={() => setWorkerFormOpen(true)} variant="secondary">
            Edit worker profile
          </Button>
          <Button onClick={() => setBookingDrawerOpen(true)}>Review requests</Button>
        </ScreenFooter>
      }
    >
      <Page>
        <PageHeader
          eyebrow="Wednesday, 26 November"
          subtitle="Here is what needs your attention today."
          title="Good morning, Jon"
        />

        <Stack>
          <MetricStrip
            items={[
              { label: "Booking requests", value: "3 pending", detail: "Oldest received 2h ago" },
              { label: "Jobs today", value: "2 scheduled", detail: "1 currently in progress" },
              { label: "Worker applications", value: "4 to review", detail: "2 require documents" },
              { label: "Hours to approve", value: "2 jobs", detail: "From yesterday" },
            ]}
          />

          <Grid columns="two">
            <Card padding="roomy" variant="featured">
              <div className="ac-action-card">
                <div>
                  <h2>Review booking requests</h2>
                  <p>3 requests are waiting for pricing and worker assignment.</p>
                </div>
                <Tag tone="gold">Action available in footer</Tag>
              </div>
            </Card>
            <Card padding="roomy">
              <div className="ac-action-card">
                <div>
                  <h2>Approve worker applications</h2>
                  <p>4 professionals have submitted documents for review.</p>
                </div>
                <TextLink href="/components">Review applications</TextLink>
              </div>
            </Card>
          </Grid>

          <Stack>
              <Card>
                <CardHeader
                  action={<StatusPill tone="confirmed">3 jobs</StatusPill>}
                  description="Live schedule for Wednesday, 26 November."
                  title="Today’s jobs"
                />
                <DataTable<Job>
                  columns={[
                    {
                      key: "company",
                      header: "Company",
                      render: (job) => (
                        <>
                          <span className="ac-table-primary">{job.company}</span>
                          <span className="ac-table-secondary">{job.service}</span>
                        </>
                      ),
                    },
                    { key: "slot", header: "Slot", render: (job) => job.slot },
                    { key: "time", header: "Time", render: (job) => job.time },
                    { key: "workers", header: "Workers", render: (job) => job.workers },
                    {
                      key: "status",
                      header: "Status",
                      render: (job) => (
                        <StatusPill tone={job.status === "In progress" ? "confirmed" : "scheduled"}>
                          {job.status}
                        </StatusPill>
                      ),
                    },
                  ]}
                  rows={jobs}
                />
              </Card>

              <Card>
                <CardHeader
                  action={<TextLink href="/components">View all workers</TextLink>}
                  description="Availability for today and the last time each worker opened the app."
                  title="Workers"
                />
                <DataTable<Worker>
                  getRowKey={(worker) => worker.name}
                  onRowClick={(worker) => setSelectedWorkerName(worker.name)}
                  columns={[
                    {
                      key: "name",
                      header: "Name",
                      render: (worker) => (
                        <span className="ac-inline">
                          <Avatar initials={initials(worker.name)} size="small" />
                          <span className="ac-table-primary">{worker.name}</span>
                        </span>
                      ),
                    },
                    { key: "role", header: "Role", render: (worker) => worker.role },
                    {
                      key: "availability",
                      header: "Available today",
                      render: (worker) => (
                        <Tag tone={worker.availability.startsWith("Yes") ? "green" : "neutral"}>
                          {worker.availability}
                        </Tag>
                      ),
                    },
                    { key: "lastOpened", header: "Last opened app", render: (worker) => worker.lastOpened },
                  ]}
                  rows={workers}
                />
              </Card>
          </Stack>

          <Grid columns="two">
            <Card>
              <CardHeader title="Today’s attention" />
              <Stack>
                <Alert title="1 document awaiting review" tone="warning">
                  Maya Bennett uploaded a new right-to-work document.
                </Alert>
                <Alert title="2 timesheets ready" tone="success">
                  Hours from yesterday can now be approved.
                </Alert>
                <Progress label="Daily operations checked" value={72} />
              </Stack>
            </Card>

            <Card variant="muted">
              <CardHeader
                action={<Tag tone="gold">Admin</Tag>}
                description="Only the most important action is marked with gold."
                title="Design note"
              />
              <p className="ac-page-subtitle">
                Select a worker row to preview their profile in the right sidebar. Profile
                changes open in a full-height form drawer.
              </p>
            </Card>
          </Grid>
        </Stack>
      </Page>

      <FormDrawer
        footer={
          <>
            <Button onClick={() => setBookingDrawerOpen(false)} variant="secondary">Cancel</Button>
            <Button
              onClick={() => {
                setToastTitle("Booking review saved");
                setBookingDrawerOpen(false);
                setToastOpen(true);
              }}
            >
              Save review
            </Button>
          </>
        }
        onClose={() => setBookingDrawerOpen(false)}
        open={bookingDrawerOpen}
        subtitle="Set pricing and assign availability before confirming."
        title="Review booking request"
      >
        <div className="ac-selected-booking">
          <div className="ac-selected-booking-head">
            <div>
              <h2>Furniture Removal</h2>
              <p>12 Hay Hill · Thursday, 27 November</p>
            </div>
            <StatusPill tone="scheduled">Awaiting terms</StatusPill>
          </div>
          <dl className="ac-definition-grid">
            <div><dt>Requested time</dt><dd>18:00 to 19:30</dd></div>
            <div><dt>Workers needed</dt><dd>2 porters</dd></div>
            <div><dt>Client</dt><dd>12 Hay Hill</dd></div>
            <div><dt>Access notes</dt><dd>Service entrance on Hill Street</dd></div>
          </dl>
          <Field htmlFor="request-rate" label="Worker rate">
            <Input defaultValue="28.00" id="request-rate" leading="£" trailing="/ hour" type="number" />
          </Field>
          <Field hint="This amount is visible to the company." htmlFor="client-charge" label="Company charge">
            <Input defaultValue="42.00" id="client-charge" leading="£" trailing="/ hour" type="number" />
          </Field>
          <Field htmlFor="assigned-workers" label="Assign workers">
            <Select defaultValue="maya" id="assigned-workers" multiple size={3}>
              <option value="maya">Maya Bennett · Porter</option>
              <option value="theo">Theo Clarke · Porter</option>
              <option value="james">James Okafor · Hospitality Host</option>
            </Select>
          </Field>
          <Field htmlFor="internal-note" label="Internal note" optional>
            <Textarea id="internal-note" placeholder="Add information for the operations team" />
          </Field>
        </div>
      </FormDrawer>

      <FormDrawer
        footer={
          <>
            <Button onClick={() => setWorkerFormOpen(false)} variant="secondary">Cancel</Button>
            <Button
              onClick={() => {
                setToastTitle("Worker profile saved");
                setWorkerFormOpen(false);
                setToastOpen(true);
              }}
            >
              Save worker
            </Button>
          </>
        }
        key={selectedWorker.name}
        onClose={() => setWorkerFormOpen(false)}
        open={workerFormOpen}
        subtitle={`${selectedWorker.role} · ${selectedWorker.statusLabel}`}
        title="Worker details"
      >
        <FormGrid>
          <Field htmlFor="worker-first-name" label="First name" required>
            <Input defaultValue={selectedWorker.name.split(" ")[0]} id="worker-first-name" />
          </Field>
          <Field htmlFor="worker-last-name" label="Last name" required>
            <Input defaultValue={selectedWorker.name.split(" ").slice(1).join(" ")} id="worker-last-name" />
          </Field>
        </FormGrid>
        <Field htmlFor="worker-email" label="Email" required>
          <Input defaultValue={selectedWorker.email} id="worker-email" type="email" />
        </Field>
        <Field htmlFor="worker-phone" label="Phone">
          <Input defaultValue={selectedWorker.phone} id="worker-phone" type="tel" />
        </Field>
        <Field htmlFor="worker-role" label="Primary role">
          <Select defaultValue={selectedWorker.role} id="worker-role">
            <option>Porter</option>
            <option>Door Supervisor</option>
            <option>Hospitality Host</option>
          </Select>
        </Field>
        <Field htmlFor="worker-availability" label="Availability">
          <Input defaultValue={selectedWorker.availability} id="worker-availability" />
        </Field>
        <Field hint="Only visible to the All Concierge admin team." htmlFor="worker-note" label="Internal note" optional>
          <Textarea id="worker-note" placeholder="Add verification or operations notes" />
        </Field>
      </FormDrawer>

      <Toast
        onClose={() => setToastOpen(false)}
        open={toastOpen}
        title={toastTitle}
      >
        The changes have been saved.
      </Toast>
    </PanelShell>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}
