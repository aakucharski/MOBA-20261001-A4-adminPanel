"use client";

import { useMemo, useState } from "react";

import {
  AssignmentRow,
  Button,
  Card,
  CardHeader,
  EmptyState,
  Field,
  FilterBar,
  FormDrawer,
  FormGrid,
  Input,
  Page,
  PageHeader,
  PanelShell,
  PlannerBooking,
  PlannerLegend,
  PlannerWeek,
  SearchInput,
  SectionHeading,
  SegmentedControl,
  Select,
  ScreenFooter,
  Stack,
  StatusPill,
  Tag,
  Textarea,
  Toast,
} from "@/components/ui";
import { BookingCard } from "@/components/ui/planner";

type PlannerEntry = PlannerBooking & {
  day: number;
  notes: string;
};

type WeekDefinition = {
  label: string;
  dates: [string, string][];
  subtitle: string;
};

const weekDefinitions: Record<number, WeekDefinition> = {
  [-1]: {
    label: "16 - 22 November 2026",
    subtitle: "Previous week",
    dates: [
      ["Monday", "16"],
      ["Tuesday", "17"],
      ["Wednesday", "18"],
      ["Thursday", "19"],
      ["Friday", "20"],
      ["Saturday", "21"],
      ["Sunday", "22"],
    ],
  },
  0: {
    label: "23 - 29 November 2026",
    subtitle: "This week",
    dates: [
      ["Monday", "23"],
      ["Tuesday", "24"],
      ["Wednesday", "25"],
      ["Thursday", "26"],
      ["Friday", "27"],
      ["Saturday", "28"],
      ["Sunday", "29"],
    ],
  },
  1: {
    label: "30 November - 6 December 2026",
    subtitle: "Next week",
    dates: [
      ["Monday", "30"],
      ["Tuesday", "1"],
      ["Wednesday", "2"],
      ["Thursday", "3"],
      ["Friday", "4"],
      ["Saturday", "5"],
      ["Sunday", "6"],
    ],
  },
};

const upcomingEntries: PlannerEntry[] = [
  {
    client: "12 Hay Hill",
    day: 0,
    id: "bk-2401",
    notes: "Two porters required. Service entrance access from 08:30.",
    service: "Housekeeping Turnover",
    status: "confirmed",
    statusLabel: "Confirmed",
    time: "09:00 - 12:00",
    venue: "12 Hay Hill, Mayfair",
    workers: "2 assigned",
  },
  {
    client: "Maison Aster",
    day: 1,
    id: "bk-2402",
    notes: "Silver service dinner for twelve guests. Black tie.",
    service: "Private Dinner",
    status: "scheduled",
    statusLabel: "Awaiting terms",
    time: "17:30 - 23:30",
    venue: "Maison Aster, Mayfair",
    workers: "3 requested",
  },
  {
    client: "The Lansdowne",
    day: 2,
    id: "bk-2403",
    notes: "Furniture removal has two visits: unset and set.",
    service: "Furniture Removal",
    status: "confirmed",
    statusLabel: "Confirmed",
    time: "18:00 - 19:30",
    venue: "The Lansdowne, Mayfair",
    workers: "2 assigned",
  },
  {
    client: "Berkeley House",
    day: 3,
    id: "bk-2404",
    notes: "Overnight security cover. Check in with the building manager.",
    service: "Security Cover",
    status: "confirmed",
    statusLabel: "Confirmed",
    time: "16:00 - 00:00",
    venue: "Berkeley House, Mayfair",
    workers: "2 assigned",
  },
  {
    client: "Maison Aster",
    day: 3,
    id: "bk-2405",
    notes: "Evening front of house cover for a private event.",
    service: "Front of House",
    status: "scheduled",
    statusLabel: "Awaiting terms",
    time: "20:00 - 00:30",
    venue: "Maison Aster, Mayfair",
    workers: "3 requested",
  },
  {
    client: "The Conduit",
    day: 4,
    id: "bk-2406",
    notes: "Final clean before member breakfast.",
    service: "Housekeeping Turnover",
    status: "confirmed",
    statusLabel: "Confirmed",
    time: "11:00 - 14:00",
    venue: "The Conduit, Covent Garden",
    workers: "2 assigned",
  },
  {
    client: "12 Hay Hill",
    day: 5,
    id: "bk-2407",
    notes: "Four hosts and one door supervisor requested.",
    service: "Event Staffing",
    status: "scheduled",
    statusLabel: "Awaiting terms",
    time: "18:00 - 01:00",
    venue: "12 Hay Hill, Mayfair",
    workers: "5 requested",
  },
  {
    client: "Brown Hart Gardens",
    day: 6,
    id: "bk-2408",
    notes: "Porterage support for a private delivery.",
    service: "Porterage",
    status: "confirmed",
    statusLabel: "Confirmed",
    time: "08:30 - 10:30",
    venue: "Brown Hart Gardens, Mayfair",
    workers: "1 assigned",
  },
];

const nextWeekEntries: PlannerEntry[] = [
  {
    client: "The Lansdowne",
    day: 1,
    id: "bk-2501",
    notes: "Furniture removal set visit.",
    service: "Furniture Removal",
    status: "scheduled",
    statusLabel: "Awaiting terms",
    time: "08:00 - 10:30",
    venue: "The Lansdowne, Mayfair",
    workers: "2 requested",
  },
  {
    client: "Maison Aster",
    day: 4,
    id: "bk-2502",
    notes: "Private dining service for eight.",
    service: "Private Dinner",
    status: "confirmed",
    statusLabel: "Confirmed",
    time: "18:00 - 23:00",
    venue: "Maison Aster, Mayfair",
    workers: "2 assigned",
  },
];

export default function PlannerPage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [view, setView] = useState("week");
  const [query, setQuery] = useState("");
  const [service, setService] = useState("all");
  const [status, setStatus] = useState("all");
  const [selectedId, setSelectedId] = useState("bk-2404");
  const [drawerMode, setDrawerMode] = useState<"new" | "review" | null>(null);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastTitle, setToastTitle] = useState("Worker assignment confirmed");

  const sourceEntries = weekOffset === 1 ? nextWeekEntries : weekOffset === 0 ? upcomingEntries : [];
  const week = weekDefinitions[weekOffset];
  const filteredEntries = useMemo(() => {
    return sourceEntries.filter((entry) => {
      const matchesQuery = `${entry.client} ${entry.service} ${entry.venue}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesService = service === "all" || entry.service === service;
      const matchesStatus = status === "all" || entry.status === status;
      return matchesQuery && matchesService && matchesStatus;
    });
  }, [query, service, sourceEntries, status]);

  const selectedEntry =
    filteredEntries.find((entry) => entry.id === selectedId) ??
    sourceEntries.find((entry) => entry.id === selectedId) ??
    filteredEntries[0] ??
    null;

  return (
    <PanelShell
      aside={
        selectedEntry ? (
          <div className="ac-selected-booking">
            <SectionHeading
              action={<StatusPill tone={selectedEntry.status}>{selectedEntry.statusLabel}</StatusPill>}
              title="Selected booking"
            />
            <div className="ac-selected-booking-head">
              <div>
                <h2>{selectedEntry.service}</h2>
                <p>{selectedEntry.client}</p>
              </div>
            </div>
            <dl className="ac-sidebar-definition">
              <div><dt>Date</dt><dd>{week.dates[selectedEntry.day][0]} {week.dates[selectedEntry.day][1]}</dd></div>
              <div><dt>Time</dt><dd>{selectedEntry.time}</dd></div>
              <div><dt>Venue</dt><dd>{selectedEntry.venue}</dd></div>
              <div><dt>Workforce</dt><dd>{selectedEntry.workers}</dd></div>
            </dl>
            <div>
              <h3>Suggested workers</h3>
              <AssignmentRow initials="MB" name="Maya Bennett" role="Porter · Available" state={<StatusPill tone="confirmed">Best fit</StatusPill>} />
              <AssignmentRow initials="TC" name="Theo Clarke" role="Porter · Available" state={<Tag>Available</Tag>} />
              <AssignmentRow initials="JO" name="James Okafor" role="Door Supervisor · Unavailable" state={<Tag>Unavailable</Tag>} />
            </div>
          </div>
        ) : (
          <EmptyState
            description="Select a booking in the calendar to see its brief and suggested workers."
            icon="briefcase"
            title="No booking selected"
          />
        )
      }
      footer={
        <ScreenFooter
          context={
            <>
              <strong>{filteredEntries.length} bookings shown</strong> · 3 requests awaiting terms
            </>
          }
        >
          <Button disabled={!selectedEntry} onClick={() => setDrawerMode("review")} variant="secondary">
            Review selected
          </Button>
          <Button iconLeft="plus" onClick={() => setDrawerMode("new")}>New booking</Button>
        </ScreenFooter>
      }
    >
      <Page>
        <PageHeader
          eyebrow="Operations"
          subtitle="Review demand, assign workers and keep every Mayfair booking moving."
          title="Booking planner"
        />

        <Stack>
          <Card padding="compact">
            <FilterBar>
              <Field htmlFor="planner-search" label="Search">
                <SearchInput
                  id="planner-search"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Client, service or venue"
                  value={query}
                />
              </Field>
              <Field htmlFor="planner-service" label="Service">
                <Select
                  id="planner-service"
                  onChange={(event) => setService(event.target.value)}
                  value={service}
                >
                  <option value="all">All services</option>
                  <option value="Furniture Removal">Furniture Removal</option>
                  <option value="Housekeeping Turnover">Housekeeping Turnover</option>
                  <option value="Security Cover">Security Cover</option>
                  <option value="Front of House">Front of House</option>
                  <option value="Private Dinner">Private Dinner</option>
                  <option value="Event Staffing">Event Staffing</option>
                  <option value="Porterage">Porterage</option>
                </Select>
              </Field>
              <Field htmlFor="planner-status" label="Status">
                <Select
                  id="planner-status"
                  onChange={(event) => setStatus(event.target.value)}
                  value={status}
                >
                  <option value="all">All statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="scheduled">Awaiting terms</option>
                </Select>
              </Field>
              <Button iconLeft="filter" onClick={() => {
                setQuery("");
                setService("all");
                setStatus("all");
              }} variant="secondary">
                Clear filters
              </Button>
            </FilterBar>
          </Card>

          <div className="ac-calendar-summary">
            <span><strong>{filteredEntries.length}</strong> bookings shown</span>
            <span><strong>{filteredEntries.filter((entry) => entry.status === "scheduled").length}</strong> awaiting terms</span>
            <span><strong>16</strong> worker hours requested</span>
            <PlannerLegend />
          </div>

          <Stack>
              <Card>
                <div className="ac-week-heading">
                  <div>
                    <strong>{week.label}</strong>
                    <span>{week.subtitle}</span>
                  </div>
                  <div className="ac-week-controls">
                    <Button
                      aria-label="Previous week"
                      iconLeft="chevron-left"
                      onClick={() => setWeekOffset((offset) => Math.max(-1, offset - 1))}
                      size="small"
                      variant="secondary"
                    >
                      Previous
                    </Button>
                    <SegmentedControl
                      label="Planner view"
                      onChange={setView}
                      options={[
                        { icon: "grid", label: "Week", value: "week" },
                        { icon: "list", label: "List", value: "list" },
                      ]}
                      value={view}
                    />
                    <Button
                      aria-label="Next week"
                      iconRight="chevron-right"
                      onClick={() => setWeekOffset((offset) => Math.min(1, offset + 1))}
                      size="small"
                      variant="secondary"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </Card>

              {view === "week" ? (
                <PlannerWeek
                  days={week.dates.map(([label, date], dayIndex) => ({
                    date,
                    id: `${weekOffset}-${dayIndex}`,
                    items: filteredEntries.filter((entry) => entry.day === dayIndex).length ? (
                      filteredEntries
                        .filter((entry) => entry.day === dayIndex)
                        .map((entry) => (
                          <BookingCard
                            booking={entry}
                            compact
                            key={entry.id}
                            onClick={() => setSelectedId(entry.id)}
                          />
                        ))
                    ) : (
                      <span className="ac-table-secondary">No bookings</span>
                    ),
                    label,
                    today: dayIndex === 3 && weekOffset === 0,
                  }))}
                />
              ) : (
                <Card>
                  <CardHeader
                    action={<Tag>{filteredEntries.length} total</Tag>}
                    description="A compact list view for quick scanning."
                    title="All bookings this week"
                  />
                  {filteredEntries.length ? (
                    <div className="ac-booking-list">
                      {filteredEntries.map((entry) => (
                        <BookingCard booking={entry} key={entry.id} onClick={() => setSelectedId(entry.id)} />
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      action={<Button onClick={() => { setQuery(""); setService("all"); setStatus("all"); }} variant="secondary">Clear filters</Button>}
                      description="No bookings match the current filters. Clear them to see the full week."
                      title="No bookings found"
                    />
                  )}
                </Card>
              )}
          </Stack>
        </Stack>
      </Page>

      <FormDrawer
        footer={
          <>
            <Button onClick={() => setDrawerMode(null)} variant="secondary">Cancel</Button>
            <Button
              onClick={() => {
                setToastTitle(drawerMode === "new" ? "Booking created" : "Worker assignment confirmed");
                setDrawerMode(null);
                setToastOpen(true);
              }}
              variant="key"
            >
              Confirm assignment
            </Button>
          </>
        }
        onClose={() => setDrawerMode(null)}
        open={drawerMode !== null}
        subtitle={
          drawerMode === "new"
            ? "Create a booking and request workers."
            : selectedEntry
              ? `${selectedEntry.client} · ${selectedEntry.time}`
              : undefined
        }
        title={drawerMode === "new" ? "New booking" : selectedEntry?.service ?? "Booking"}
      >
        {drawerMode === "new" ? (
          <FormGrid>
            <Field htmlFor="booking-client" label="Client" required>
              <Select id="booking-client">
                <option>12 Hay Hill</option>
                <option>Maison Aster</option>
                <option>The Lansdowne</option>
              </Select>
            </Field>
            <Field htmlFor="booking-service-new" label="Service" required>
              <Select id="booking-service-new">
                <option>Furniture Removal</option>
                <option>Housekeeping Turnover</option>
                <option>Security Cover</option>
              </Select>
            </Field>
            <Field htmlFor="booking-date-new" label="Date" required>
              <Input defaultValue="2026-11-27" id="booking-date-new" type="date" />
            </Field>
            <Field htmlFor="booking-time-new" label="Start time" required>
              <Input defaultValue="18:00" id="booking-time-new" type="time" />
            </Field>
          </FormGrid>
        ) : null}
        <Field htmlFor="lead-worker" label="Lead worker">
          <Select defaultValue="maya" id="lead-worker">
            <option value="maya">Maya Bennett · Porter</option>
            <option value="theo">Theo Clarke · Porter</option>
          </Select>
        </Field>
        <Field htmlFor="support-worker" label="Support worker">
          <Select defaultValue="theo" id="support-worker">
            <option value="theo">Theo Clarke · Porter</option>
            <option value="james">James Okafor · Door Supervisor</option>
          </Select>
        </Field>
        <Field htmlFor="client-charge" label="Company charge">
          <Input defaultValue="42.00" id="client-charge" leading="£" trailing="/ hour" type="number" />
        </Field>
        <Field htmlFor="ops-note" label="Operations note" optional>
          <Textarea id="ops-note" placeholder="Add access, dress code or on-site instructions" />
        </Field>
      </FormDrawer>

      <Toast
        onClose={() => setToastOpen(false)}
        open={toastOpen}
        title={toastTitle}
      >
        The assigned workers will be notified.
      </Toast>
    </PanelShell>
  );
}
