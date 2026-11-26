"use client";

import { useState } from "react";

import {
  Alert,
  Avatar,
  BottomNavigation,
  Breadcrumbs,
  Button,
  Card,
  CardHeader,
  Checkbox,
  ConfirmDialog,
  DataTable,
  EmptyState,
  Field,
  FileInput,
  FilterBar,
  FormDrawer,
  Grid,
  IconButton,
  Input,
  MetricStrip,
  Modal,
  Page,
  PageHeader,
  Pagination,
  PanelShell,
  Progress,
  Radio,
  Range,
  SearchInput,
  SectionHeading,
  SegmentedControl,
  Select,
  ScreenFooter,
  ShowcaseGrid,
  ShowcaseItem,
  Stack,
  StatusPill,
  Switch,
  Tabs,
  Tag,
  Textarea,
  TextLink,
  Toast,
  WorkerPreviewPanel,
} from "@/components/ui";
import { AssignmentRow, BookingCard, PlannerLegend } from "@/components/ui/planner";

type ExampleRow = {
  client: string;
  service: string;
  status: "Confirmed" | "Awaiting terms";
  time: string;
};

const sampleRows: ExampleRow[] = [
  {
    client: "12 Hay Hill",
    service: "Furniture Removal",
    status: "Confirmed",
    time: "18:00 - 19:30",
  },
  {
    client: "Maison Aster",
    service: "Front of House",
    status: "Awaiting terms",
    time: "20:00 - 00:30",
  },
  {
    client: "The Lansdowne",
    service: "Security Cover",
    status: "Confirmed",
    time: "16:00 - 00:00",
  },
];

const navigationSections = [
  ["foundations", "Foundations"],
  ["layout", "Sidebars and footers"],
  ["actions", "Actions"],
  ["forms", "Fields and controls"],
  ["feedback", "Feedback and status"],
  ["data", "Data display"],
  ["navigation", "Navigation"],
  ["overlays", "Overlays"],
  ["planner", "Planner"],
];

const previewWorker = {
  availability: "Today · 16:00 to 02:00",
  documents: [
    { label: "Right to work", state: "Approved" as const },
    { label: "Photo ID", state: "Approved" as const },
    { label: "Food safety", state: "Under review" as const },
  ],
  email: "maya.bennett@example.com",
  lastOpened: "12 minutes ago",
  name: "Maya Bennett",
  nextAssignment: "Security cover · Berkeley House",
  phone: "+44 7700 900 141",
  profileComplete: 92,
  role: "Porter",
  status: "approved" as const,
  statusLabel: "Approved",
};

export default function ComponentLibraryPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  return (
    <PanelShell>
      <Page>
        <PageHeader
          eyebrow="Design system"
          subtitle="Every reusable element is rendered directly from its template in components/ui. Views compose these templates without local visual overrides."
          title="All Concierge UI library"
        />

        <nav className="ac-library-nav" aria-label="Component library sections">
          {navigationSections.map(([href, label]) => (
            <a href={`#${href}`} key={href}>{label}</a>
          ))}
        </nav>

        <Stack>
          <Alert title="One source of visual truth">
            Colours, typography, spacing, states and responsive behaviour live in the shared design system.
            The examples below show the supported component API and the exact usage template.
          </Alert>

          <section className="ac-library-section" id="foundations">
            <SectionHeading
              description="Tokens follow the supplied All Concierge Phase 1 design guide."
              title="Foundations"
            />
            <Grid columns="balanced">
              <Card>
                <CardHeader
                  description="Gold is reserved for the wordmark, one featured card, the key action and selected-state rules."
                  title="Colour palette"
                />
                <div className="ac-swatch-grid">
                  {palette.map((color) => (
                    <div className="ac-swatch" key={color.hex}>
                      <div className="ac-swatch-color" data-swatch={color.token} />
                      <div className="ac-swatch-copy">
                        <strong>{color.name}</strong>
                        <code>{color.hex}</code>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <CardHeader
                  description="Cormorant Garamond 600 for display headings. Inter for interface text."
                  title="Type scale"
                />
                <div className="ac-type-sample">
                  <div><span>Page title · 40</span><div className="ac-type-display">Good morning, Jon</div></div>
                  <div><span>Section title · 18</span><div className="ac-type-section">Today’s jobs</div></div>
                  <div><span>Body · 15</span><div className="ac-type-body">Here is what needs your attention today.</div></div>
                  <div><span>Label · 13</span><div className="ac-type-label">Company charge</div></div>
                </div>
              </Card>
            </Grid>
            <ShowcaseGrid>
              <ShowcaseItem
                code={`<PageHeader
  eyebrow="Operations"
  title="Booking planner"
  subtitle="Review demand and assign workers."
/>`}
                description="Shared page header with serif display title and one supporting line."
                title="Page header"
              >
                <div>
                  <span className="ac-eyebrow">Operations</span>
                  <h2>Booking planner</h2>
                  <p className="ac-page-subtitle">Review demand and assign workers.</p>
                </div>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<div className="ac-grid" data-columns="two">
  <Card>...</Card>
  <Card variant="featured">...</Card>
</div>`}
                description="Use one 1.5px gold outline for the most important card on a screen."
                title="Standard and featured card"
              >
                <Card padding="compact"><strong>Standard card</strong></Card>
                <Card padding="compact" variant="featured"><strong>Featured card</strong></Card>
              </ShowcaseItem>
            </ShowcaseGrid>
          </section>

          <section className="ac-library-section" id="layout">
            <SectionHeading
              description="Navigation lives on the left, contextual details on the right, and screen actions in a persistent footer."
              title="Sidebars and footers"
            />
            <ShowcaseGrid>
              <ShowcaseItem
                code={`<PanelShell
  aside={<WorkerPreviewPanel worker={worker} />}
  footer={<ScreenFooter context="...">...</ScreenFooter>}
>
  <Page>...</Page>
</PanelShell>`}
                description="The application shell provides the fixed left navigation, optional right detail sidebar and screen-level footer."
                title="Application shell"
              >
                <div>
                  <Tag tone="gold">Left navigation</Tag>
                  <p className="ac-page-subtitle">Dashboard, planner and UI library remain available at every screen width.</p>
                </div>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<WorkerPreviewPanel worker={worker} />`}
                description="Right sidebar for worker status, contact details, documents, availability and next assignment."
                title="Worker detail sidebar"
              >
                <WorkerPreviewPanel worker={previewWorker} />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<ScreenFooter context="3 requests waiting">
  <Button variant="secondary">Edit worker</Button>
  <Button>Review requests</Button>
</ScreenFooter>`}
                description="Screen actions stay in the footer while the content remains observable above."
                title="Screen footer"
              >
                <div className="ac-showcase-footer-demo">
                  <ScreenFooter context="3 requests waiting">
                    <Button size="small" variant="secondary">Edit worker</Button>
                    <Button size="small">Review requests</Button>
                  </ScreenFooter>
                </div>
              </ShowcaseItem>
            </ShowcaseGrid>
          </section>

          <section className="ac-library-section" id="actions">
            <SectionHeading
              description="Buttons expose intent through variants rather than view-level colour overrides."
              title="Actions"
            />
            <ShowcaseGrid>
              <ShowcaseItem
                code={`<Button>Review request</Button>`}
                description="The default main action. Forest Green with white text."
                title="Primary button"
              >
                <Button>Review request</Button>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Button variant="secondary">Cancel</Button>`}
                description="A safe secondary action."
                title="Secondary button"
              >
                <Button variant="secondary">Cancel</Button>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Button variant="ghost" iconRight="arrow-right">Continue</Button>`}
                description="Low-emphasis action that sits inside dense areas."
                title="Ghost button"
              >
                <Button iconRight="arrow-right" variant="ghost">Continue</Button>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Button variant="danger">Reject application</Button>`}
                description="Destructive actions remain outlined and require confirmation."
                title="Danger button"
              >
                <Button variant="danger">Reject application</Button>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Button variant="key" size="large">Start job</Button>`}
                description="Gold is reserved for a single critical action."
                title="Key action button"
              >
                <Button size="large" variant="key">Start job</Button>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Button disabled>Save changes</Button>`}
                description="Disabled state uses readable contrast and never looks interactive."
                title="Disabled button"
              >
                <Button disabled>Save changes</Button>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<TextLink href="/admin">View all bookings</TextLink>`}
                description="Action Green text link with a forward arrow."
                title="Text link"
              >
                <TextLink href="/admin">View all bookings</TextLink>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<IconButton icon="more" label="More actions" />`}
                description="Standalone icon action with a required accessible label."
                title="Icon button"
              >
                <IconButton icon="more" label="More actions" />
                <IconButton icon="edit" label="Edit" variant="outlined" />
              </ShowcaseItem>
            </ShowcaseGrid>
          </section>

          <section className="ac-library-section" id="forms">
            <SectionHeading
              description="Field states, labels, placeholders, hints and errors are all part of the template."
              title="Fields and controls"
            />
            <ShowcaseGrid>
              <ShowcaseItem
                code={`<Field htmlFor="client-name" label="Client name" required>
  <Input id="client-name" placeholder="Enter company name" />
</Field>`}
                description="Standard text input with label, required marker and placeholder."
                title="Text field"
              >
                <Field htmlFor="showcase-client" label="Client name" required>
                  <Input id="showcase-client" placeholder="Enter company name" />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="search" label="Search">
  <SearchInput id="search" placeholder="Search bookings" />
</Field>`}
                description="Search field with leading icon."
                title="Search field"
              >
                <Field htmlFor="showcase-search" label="Search">
                  <SearchInput id="showcase-search" placeholder="Search bookings" />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="service" label="Service">
  <Select id="service">
    <option>Furniture Removal</option>
  </Select>
</Field>`}
                description="Native select with the shared custom chevron."
                title="Select field"
              >
                <Field htmlFor="showcase-service" label="Service">
                  <Select id="showcase-service">
                    <option>Furniture Removal</option>
                    <option>Housekeeping Turnover</option>
                    <option>Security Cover</option>
                  </Select>
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="notes" label="Notes" optional>
  <Textarea id="notes" placeholder="Add internal notes" />
</Field>`}
                description="Multiline text with an optional marker."
                title="Textarea"
              >
                <Field htmlFor="showcase-notes" label="Notes" optional>
                  <Textarea id="showcase-notes" placeholder="Add internal notes" />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="date" label="Booking date">
  <Input id="date" type="date" />
</Field>`}
                description="Native date, time and number fields share the same control shell."
                title="Date field"
              >
                <Field htmlFor="showcase-date" label="Booking date">
                  <Input defaultValue="2026-11-27" id="showcase-date" type="date" />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="time" label="Start time">
  <Input id="time" type="time" />
</Field>`}
                description="Time input using tabular numeric presentation."
                title="Time field"
              >
                <Field htmlFor="showcase-time" label="Start time">
                  <Input defaultValue="18:00" id="showcase-time" type="time" />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="rate" label="Worker rate">
  <Input id="rate" leading="£" trailing="/ hour" type="number" />
</Field>`}
                description="Prefix and suffix adornments for money and units."
                title="Number field with affixes"
              >
                <Field htmlFor="showcase-rate" label="Worker rate">
                  <Input defaultValue="28.00" id="showcase-rate" leading="£" trailing="/ hour" type="number" />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field
  htmlFor="postcode"
  label="Postcode"
  error="Enter a valid UK postcode."
>
  <Input id="postcode" value="W1" />
</Field>`}
                description="Accessible error state with a written message."
                title="Invalid field"
              >
                <Field error="Enter a valid UK postcode." htmlFor="showcase-postcode" label="Postcode">
                  <Input aria-invalid id="showcase-postcode" readOnly value="W1" />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="reference" label="Reference">
  <Input id="reference" readOnly value="BK-2404" />
</Field>`}
                description="Read-only values remain legible but visually secondary."
                title="Read-only field"
              >
                <Field htmlFor="showcase-reference" label="Reference">
                  <Input id="showcase-reference" readOnly value="BK-2404" />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="reference" label="Worker reference">
  <Input id="reference" disabled value="WC-1042" />
</Field>`}
                description="Disabled values remain visible but cannot be edited."
                title="Disabled field"
              >
                <Field htmlFor="showcase-disabled-field" label="Worker reference">
                  <Input disabled id="showcase-disabled-field" value="WC-1042" readOnly />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="documents" label="Documents">
  <FileInput id="documents" accept=".pdf,.jpg,.png" />
</Field>`}
                description="Upload control for documents and images."
                title="File field"
              >
                <Field htmlFor="showcase-file" hint="PDF, JPG or PNG up to 10 MB." label="Documents">
                  <FileInput accept=".pdf,.jpg,.png" id="showcase-file" />
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="roles" label="Worker roles">
  <Select id="roles" multiple size={3}>
    <option>Porter</option>
    <option>Door Supervisor</option>
  </Select>
</Field>`}
                description="Multi-select for assigning one or more roles."
                title="Multi-select field"
              >
                <Field htmlFor="showcase-roles" label="Worker roles">
                  <Select defaultValue={["porter"]} id="showcase-roles" multiple size={3}>
                    <option value="porter">Porter</option>
                    <option value="door">Door Supervisor</option>
                    <option value="host">Hospitality Host</option>
                  </Select>
                </Field>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Checkbox
  label="Send booking reminder"
  description="Notify the client 24 hours before."
/>`}
                description="Checkbox with optional explanatory text."
                title="Checkbox"
              >
                <Checkbox defaultChecked description="Notify the client 24 hours before." label="Send booking reminder" />
                <Checkbox label="Copy operations team" />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Radio name="terms" label="Accept terms" />
<Radio name="terms" label="Request changes" />`}
                description="Radio options for a mutually exclusive choice."
                title="Radio buttons"
              >
                <Stack>
                  <Radio defaultChecked label="Accept terms" name="showcase-terms" />
                  <Radio label="Request changes" name="showcase-terms" />
                </Stack>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Switch
  label="Client notifications"
  description="Send status changes to the client."
  defaultChecked
/>`}
                description="Switch for an immediate on/off preference."
                title="Toggle switch"
              >
                <Switch defaultChecked description="Send status changes to the client." label="Client notifications" />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<SegmentedControl
  label="View"
  defaultValue="week"
  options={[
    { label: "Week", value: "week" },
    { label: "List", value: "list" }
  ]}
/>`}
                description="Compact view selector with a written selected state."
                title="Segmented control"
              >
                <SegmentedControl
                  defaultValue="week"
                  label="View"
                  options={[
                    { icon: "grid", label: "Week", value: "week" },
                    { icon: "list", label: "List", value: "list" },
                  ]}
                />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Field htmlFor="radius" label="Search radius">
  <Range id="radius" min="1" max="20" defaultValue="5" />
</Field>`}
                description="Range control for a bounded numeric choice."
                title="Range input"
              >
                <Field htmlFor="showcase-range" label="Search radius">
                  <Range defaultValue="5" id="showcase-range" max="20" min="1" />
                </Field>
              </ShowcaseItem>
            </ShowcaseGrid>
          </section>

          <section className="ac-library-section" id="feedback">
            <SectionHeading
              description="Status always includes a readable word. Colour only reinforces meaning."
              title="Feedback and status"
            />
            <ShowcaseGrid>
              <ShowcaseItem
                code={`<StatusPill tone="confirmed">Confirmed</StatusPill>`}
                description="Approved, confirmed, in progress or completed."
                title="Confirmed status"
              >
                <StatusPill tone="confirmed">Confirmed</StatusPill>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<StatusPill tone="scheduled">Awaiting terms</StatusPill>`}
                description="Pending, scheduled, under review or awaiting action."
                title="Scheduled status"
              >
                <StatusPill tone="scheduled">Awaiting terms</StatusPill>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<StatusPill tone="declined">Declined</StatusPill>`}
                description="Rejected, declined or cancelled."
                title="Declined status"
              >
                <StatusPill tone="declined">Declined</StatusPill>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Tag>Porter</Tag>
<Tag tone="green">Available</Tag>`}
                description="Compact labels for roles and attributes."
                title="Tags"
              >
                <Tag>Porter</Tag>
                <Tag tone="green">Available</Tag>
                <Tag tone="gold">Admin</Tag>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Alert title="Document awaiting review" tone="warning">
  A new document was uploaded.
</Alert>`}
                description="Persistent contextual message with a clear title."
                title="Warning alert"
              >
                <Alert title="Document awaiting review" tone="warning">
                  A new right-to-work document was uploaded.
                </Alert>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Alert title="Assignment confirmed" tone="success">
  Both workers have been notified.
</Alert>`}
                description="Successful operation feedback."
                title="Success alert"
              >
                <Alert title="Assignment confirmed" tone="success">
                  Both workers have been notified.
                </Alert>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Progress label="Profile complete" value={72} />`}
                description="Linear progress with a written label and value."
                title="Progress"
              >
                <Progress label="Profile complete" value={72} />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<EmptyState
  title="No bookings found"
  description="No bookings match the current filters."
  action={<Button variant="secondary">Clear filters</Button>}
/>`}
                description="Calm, useful empty state with the next action."
                title="Empty state"
              >
                <EmptyState
                  action={<Button size="small" variant="secondary">Clear filters</Button>}
                  description="No bookings match the current filters."
                  title="No bookings found"
                />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Toast open={open} title="Booking saved" onClose={close}>
  The request is ready for confirmation.
</Toast>`}
                description="Transient confirmation after a completed action."
                title="Toast"
              >
                <Button onClick={() => setToastOpen(true)} variant="secondary">Show toast</Button>
              </ShowcaseItem>
            </ShowcaseGrid>
          </section>

          <section className="ac-library-section" id="data">
            <SectionHeading
              description="Dense admin information stays inside bordered surfaces with no elevation."
              title="Data display"
            />
            <Stack>
              <ShowcaseItem
                code={`<MetricStrip items={[
  { label: "Requests", value: "3 pending" },
  { label: "Jobs today", value: "2 scheduled" },
  { label: "Applications", value: "4 to review" },
  { label: "Hours", value: "2 jobs" }
]} />`}
                description="A row of key operational numbers."
                title="Summary strip"
              >
                <MetricStrip items={[
                  { label: "Requests", value: "3 pending" },
                  { label: "Jobs today", value: "2 scheduled" },
                  { label: "Applications", value: "4 to review" },
                  { label: "Hours", value: "2 jobs" },
                ]} />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<DataTable
  columns={columns}
  rows={rows}
/>`}
                description="Admin table with muted 13px headers, 15px rows, dividers and sideways scrolling on small screens."
                title="Data table"
              >
                <DataTable<ExampleRow>
                  columns={[
                    {
                      key: "client",
                      header: "Client",
                      render: (row) => (
                        <>
                          <span className="ac-table-primary">{row.client}</span>
                          <span className="ac-table-secondary">{row.service}</span>
                        </>
                      ),
                    },
                    { key: "time", header: "Time", render: (row) => row.time },
                    {
                      key: "status",
                      header: "Status",
                      render: (row) => (
                        <StatusPill tone={row.status === "Confirmed" ? "confirmed" : "scheduled"}>
                          {row.status}
                        </StatusPill>
                      ),
                    },
                  ]}
                  rows={sampleRows}
                />
              </ShowcaseItem>
              <ShowcaseGrid>
                <ShowcaseItem
                  code={`<Pagination current={2} pages={4} />`}
                  description="Pagination for long admin tables."
                  title="Pagination"
                >
                  <Pagination current={2} pages={4} />
                </ShowcaseItem>
                <ShowcaseItem
                  code={`<Avatar initials="MB" />
<Avatar initials="TC" size="small" />`}
                  description="Initial avatars for people and worker lists."
                  title="Avatar"
                >
                  <Avatar initials="MB" />
                  <Avatar initials="TC" size="small" />
                  <Avatar initials="JO" size="large" />
                </ShowcaseItem>
                <ShowcaseItem
                  code={`<FilterBar>
  <Field label="Search" htmlFor="search">...</Field>
  <Button variant="secondary">Clear filters</Button>
</FilterBar>`}
                  description="Filter controls stack on small screens."
                  title="Filter bar"
                >
                  <FilterBar>
                    <Field htmlFor="mini-filter" label="Search">
                      <SearchInput id="mini-filter" placeholder="Client or venue" />
                    </Field>
                    <Button variant="secondary">Clear</Button>
                  </FilterBar>
                </ShowcaseItem>
                <ShowcaseItem
                  code={`<Card variant="muted">
  <CardHeader title="Internal note" />
  <p>Visible to admin only.</p>
</Card>`}
                  description="Muted surface for notes and supporting content."
                  title="Muted card"
                >
                  <Card padding="compact" variant="muted">
                    <strong>Internal note</strong>
                    <p className="ac-page-subtitle">Visible to admin only.</p>
                  </Card>
                </ShowcaseItem>
              </ShowcaseGrid>
            </Stack>
          </section>

          <section className="ac-library-section" id="navigation">
            <SectionHeading
              description="Navigation remains textual and obvious at every breakpoint."
              title="Navigation"
            />
            <ShowcaseGrid>
              <ShowcaseItem
                code={`<Tabs items={[
  { label: "Today", value: "today", content: <Today /> },
  { label: "Upcoming", value: "upcoming", content: <Upcoming /> }
]} />`}
                description="Tabs for related views within one workspace."
                title="Tabs"
              >
                <Tabs
                  items={[
                    { label: "Today", value: "today", content: <p>3 jobs are scheduled today.</p> },
                    { label: "Upcoming", value: "upcoming", content: <p>12 jobs are scheduled this week.</p> },
                  ]}
                />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<Breadcrumbs items={[
  { label: "Bookings", href: "/admin" },
  { label: "BK-2404" }
]} />`}
                description="Path context for nested admin pages."
                title="Breadcrumbs"
              >
                <Breadcrumbs items={[{ label: "Bookings", href: "/admin" }, { label: "BK-2404" }]} />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<BottomNavigation
  active="home"
  items={[
    { icon: "dashboard", label: "Home", value: "home" },
    { icon: "calendar", label: "Jobs", value: "jobs" }
  ]}
/>`}
                description="Mobile bottom navigation. The active item has a gold top rule and semibold label."
                title="Bottom navigation"
              >
                <BottomNavigation
                  active="home"
                  items={[
                    { icon: "dashboard", label: "Home", value: "home" },
                    { icon: "briefcase", label: "Jobs", value: "jobs" },
                    { icon: "calendar", label: "Availability", value: "availability" },
                    { icon: "users", label: "Profile", value: "profile" },
                  ]}
                />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<IconButton icon="bell" label="Notifications" />`}
                description="Top bar action for global tools."
                title="Header action"
              >
                <IconButton icon="bell" label="Notifications" variant="outlined" />
                <IconButton icon="settings" label="Settings" variant="outlined" />
              </ShowcaseItem>
            </ShowcaseGrid>
          </section>

          <section className="ac-library-section" id="overlays">
            <SectionHeading
              description="Modal and drawer use the same heading, body and footer templates."
              title="Overlays"
            />
            <ShowcaseGrid>
              <ShowcaseItem
                code={`<Modal
  open={open}
  title="Confirm booking"
  onClose={close}
  footer={<Button>Confirm</Button>}
>
  Content
</Modal>`}
                description="Focused task that needs the user’s full attention."
                title="Modal"
              >
                <Button onClick={() => setModalOpen(true)} variant="secondary">Open modal</Button>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<ConfirmDialog
  open={open}
  title="Unsaved changes"
  description="Your changes have not been saved."
  cancelLabel="Keep editing"
  confirmLabel="Close without saving"
  onCancel={keepEditing}
  onConfirm={discardChanges}
/>`}
                description="Central confirmation for leaving an edited form or discarding a draft."
                title="Unsaved changes dialog"
              >
                <Button onClick={() => setConfirmOpen(true)} variant="secondary">Open confirmation</Button>
              </ShowcaseItem>
              <ShowcaseItem
                code={`<FormDrawer
  open={open}
  title="Review booking"
  onClose={close}
  footer={<Button>Save review</Button>}
>
  Form fields
</FormDrawer>`}
                description="Full-height right-hand form panel with fixed header and footer. Edit a field, then close it to preview the unsaved-changes dialog."
                title="Full-height form drawer"
              >
                <Button onClick={() => setDrawerOpen(true)} variant="secondary">Open form drawer</Button>
              </ShowcaseItem>
            </ShowcaseGrid>
          </section>

          <section className="ac-library-section" id="planner">
            <SectionHeading
              description="Planner compositions reuse status, card and form templates."
              title="Planner"
            />
            <ShowcaseGrid>
              <ShowcaseItem
                code={`<BookingCard
  booking={booking}
  onClick={selectBooking}
/>`}
                description="Booking summary inside the weekly calendar."
                title="Booking card"
              >
                <BookingCard
                  booking={{
                    client: "Berkeley House",
                    id: "BK-2404",
                    service: "Security Cover",
                    status: "confirmed",
                    statusLabel: "Confirmed",
                    time: "16:00 - 00:00",
                    venue: "Berkeley House, Mayfair",
                    workers: "2 assigned",
                  }}
                />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<AssignmentRow
  initials="MB"
  name="Maya Bennett"
  role="Porter · Available"
  state={<Tag>Available</Tag>}
/>`}
                description="Suggested or assigned worker row."
                title="Assignment row"
              >
                <AssignmentRow initials="MB" name="Maya Bennett" role="Porter · Available" state={<Tag>Available</Tag>} />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<PlannerLegend />`}
                description="Written legend keeps colour from carrying meaning alone."
                title="Planner legend"
              >
                <PlannerLegend />
              </ShowcaseItem>
              <ShowcaseItem
                code={`<StatusPill tone="confirmed">In progress</StatusPill>`}
                description="Planner status uses the same pill for every view."
                title="Planner status"
              >
                <StatusPill tone="confirmed">In progress</StatusPill>
                <StatusPill tone="scheduled">Up next</StatusPill>
              </ShowcaseItem>
            </ShowcaseGrid>
          </section>
        </Stack>
      </Page>

      <Modal
        footer={
          <>
            <Button onClick={() => setModalOpen(false)} variant="secondary">Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Confirm booking</Button>
          </>
        }
        onClose={() => setModalOpen(false)}
        open={modalOpen}
        subtitle="12 Hay Hill · Furniture Removal"
        title="Confirm booking"
      >
        <Alert title="This action confirms the worker allocation" tone="warning">
          The company and assigned workers will be notified immediately.
        </Alert>
        <Field htmlFor="modal-note" label="Confirmation note" optional>
          <Textarea id="modal-note" placeholder="Add a note for the operations team" />
        </Field>
      </Modal>

      <ConfirmDialog
        description="Your changes have not been saved. Keep editing to finish the form, or close it and discard this draft."
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => setConfirmOpen(false)}
        open={confirmOpen}
        title="Unsaved changes"
      />

      <FormDrawer
        footer={
          <>
            <Button onClick={() => setDrawerOpen(false)} variant="secondary">Cancel</Button>
            <Button onClick={() => setDrawerOpen(false)}>Save review</Button>
          </>
        }
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        subtitle="Set pricing and assign availability."
        title="Review booking"
      >
        <div className="ac-selected-booking-head">
          <div>
            <h2>Furniture Removal</h2>
            <p>12 Hay Hill · Thursday, 27 November</p>
          </div>
          <StatusPill tone="scheduled">Awaiting terms</StatusPill>
        </div>
        <Field htmlFor="drawer-rate" label="Worker rate">
          <Input defaultValue="28.00" id="drawer-rate" leading="£" trailing="/ hour" type="number" />
        </Field>
        <Field htmlFor="drawer-worker" label="Assign worker">
          <Select defaultValue="maya" id="drawer-worker">
            <option value="maya">Maya Bennett · Porter</option>
            <option value="theo">Theo Clarke · Porter</option>
          </Select>
        </Field>
      </FormDrawer>

      <Toast
        onClose={() => setToastOpen(false)}
        open={toastOpen}
        title="Booking saved"
      >
        The request is ready for confirmation.
      </Toast>
    </PanelShell>
  );
}

const palette = [
  { hex: "#081A0E", name: "Forest Green", token: "forest" },
  { hex: "#C9A84C", name: "Gold", token: "gold" },
  { hex: "#EDE5CC", name: "Cream", token: "cream" },
  { hex: "#F7F4EC", name: "Page ground", token: "ground" },
  { hex: "#FFFFFF", name: "Card", token: "card" },
  { hex: "#0B2414", name: "Ink", token: "ink" },
  { hex: "#4F5F55", name: "Muted text", token: "muted" },
  { hex: "#14532D", name: "Action Green", token: "action" },
];
