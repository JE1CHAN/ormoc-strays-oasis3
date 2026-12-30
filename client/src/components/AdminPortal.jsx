import { useState } from "react";
import LogoPlaceholder from "./LogoPlaceholder.jsx";

function NavIcon({ name, active = false }) {
  const stroke = active ? "stroke-white" : "stroke-oso-primary";

  switch (name) {
    case "dashboard":
      return (
        <svg viewBox="0 0 24 24" className={`w-5 h-5 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="5" rx="1" />
          <rect x="13" y="10" width="8" height="11" rx="1" />
          <rect x="3" y="13" width="8" height="8" rx="1" />
        </svg>
      );
    case "volunteers":
      return (
        <svg viewBox="0 0 24 24" className={`w-5 h-5 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "schedule":
      return (
        <svg viewBox="0 0 24 24" className={`w-5 h-5 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="1" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "events":
      return (
        <svg viewBox="0 0 24 24" className={`w-5 h-5 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case "logout":
    default:
      return (
        <svg viewBox="0 0 24 24" className={`w-5 h-5 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      );
  }
}

function StatCardIcon({ type }) {
  switch (type) {
    case "volunteers":
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 fill-oso-primary" aria-hidden="true">
          <path d="M9 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm8 1a3 3 0 1 0-3-3 3 3 0 0 0 3 3ZM9 13c-3.33 0-6 1.67-6 3.75V19h12v-2.25C15 14.67 12.33 13 9 13Zm8 1c-.62 0-1.2.1-1.74.26A4.78 4.78 0 0 1 17 17.25V19h5v-1.5c0-2.07-2.24-3.5-5-3.5Z" />
        </svg>
      );
    case "pending":
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 fill-oso-accent" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 11h-2V7h2Zm0 4h-2v-2h2Z" />
        </svg>
      );
    case "events":
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0 fill-oso-primary" aria-hidden="true">
          <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 15H5V9h14v10Z" />
        </svg>
      );
  }
}

// FIX 2 (edit event): builds the same text style as the starting events, like
// "Dec 21, 2026 • 08:00–11:00 AM • 6 of 10 spots open"
function formatSlots({ date, startTime, endTime, capacity, spotsTaken }) {
  const day = new Date(`${date}T00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const [start, end] = [startTime, endTime].map((time) =>
    new Date(`${date}T${time}`)
      .toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
      .split(/\s/)
  );
  const from = start[1] === end[1] ? start[0] : start.join(" ");
  const open = Math.max(0, capacity - spotsTaken);
  return `${day} • ${from}–${end.join(" ")} • ${open} of ${capacity} spots open`;
}

export default function AdminPortal({
  events,
  onCreateEvent,
  onUpdateEvent,
  onDeleteEvent,
  onLogout,
  onDecisionNotify,
}) {
  const [adminTab, setAdminTab] = useState("dashboard"); // "dashboard" | "volunteers" | "schedule" | "events"

  // Sample volunteers & sign-ups for frontend preview
  const [volunteers] = useState([
    {
      id: "v1",
      name: "Juan Luna",
      email: "juanluna123@mail.com",
      contactNumber: "099412923487",
      status: "Active",
    },
    {
      id: "v2",
      name: "Maria Clara",
      email: "mariaclara@mail.com",
      contactNumber: "09178884321",
      status: "Active",
    },
    {
      id: "v3",
      name: "Diego Silang",
      email: "diegosilang@mail.com",
      contactNumber: "09285551920",
      status: "Active",
    },
  ]);

  const [signUps, setSignUps] = useState([
    {
      id: "s1",
      volunteerName: "Maria Clara",
      eventTitle: "Ormoc Stray Feeding & Deworming",
      slotLabel: "2026-12-21 • 08:00–11:00 AM",
      status: "pending",
      rejectionReason: "",
    },
    {
      id: "s2",
      volunteerName: "Diego Silang",
      eventTitle: "Shelter Cleanup & Bathing Day",
      slotLabel: "2026-12-23 • 01:00–04:00 PM",
      status: "pending",
      rejectionReason: "",
    },
  ]);

  const [rejectingId, setRejectingId] = useState(null);
  const [rejectReason, setRejectReason] = useState("");

  // Search & schedule filters
  const [volunteerSearch, setVolunteerSearch] = useState("");
  const [scheduleVolunteerFilter, setScheduleVolunteerFilter] = useState("");
  const [scheduleDateFilter, setScheduleDateFilter] = useState("");

  // Create / Edit Event modal-like panel state
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);
  // FIX 3 (safer event actions): form error text, and the event waiting for delete confirmation
  const [eventError, setEventError] = useState("");
  const [deletingEventId, setDeletingEventId] = useState(null);
  const [eventForm, setEventForm] = useState({
    title: "",
    activityType: "Feeding & Care",
    location: "",
    date: "2026-12-28",
    startTime: "08:00",
    endTime: "11:00",
    capacity: 10,
    status: "published",
  });

  const pendingCount = signUps.filter((s) => s.status === "pending").length;
  const upcomingCount = events.filter((e) => e.status !== "cancelled").length;

  const handleApproveSignUp = (signup) => {
    setSignUps((prev) =>
      prev.map((item) =>
        item.id === signup.id
          ? { ...item, status: "approved", rejectionReason: "" }
          : item
      )
    );
    onDecisionNotify?.({
      id: `n-${Date.now()}`,
      category: "approved",
      title: "Sign-Up Approved",
      message: `Your slot for ${signup.eventTitle} (${signup.slotLabel}) has been approved by Admin.`,
      timeLabel: "Just now",
      isRead: false,
    });
  };

  const handleRejectSignUp = (signup) => {
    const reason = rejectReason.trim() || "Slot is full or schedule conflict.";
    setSignUps((prev) =>
      prev.map((item) =>
        item.id === signup.id
          ? { ...item, status: "rejected", rejectionReason: reason }
          : item
      )
    );
    onDecisionNotify?.({
      id: `n-${Date.now()}`,
      category: "rejected",
      title: "Sign-Up Rejected",
      message: `Your request for ${signup.eventTitle} (${signup.slotLabel}) was rejected. Reason: ${reason}`,
      timeLabel: "Just now",
      isRead: false,
    });
    setRejectingId(null);
    setRejectReason("");
  };

  const openCreateEvent = () => {
  setEditingEventId(null);
  setEventError("");
  setEventForm({
    title: "",
    activityType: "",
    location: "",
    date: "",
    startTime: "",
    endTime: "",
    capacity: "",
    status: "published",
  });
  setShowEventForm(true);
};

  const openEditEvent = (ev) => {
    setEditingEventId(ev.id);
    setEventError("");
    setEventForm({
      title: ev.title,
      activityType: ev.activityType,
      location: ev.location,
      // FIX 2 (edit event): use the event's own values, not a made-up Dec 28 date
      date: ev.date,
      startTime: ev.startTime,
      endTime: ev.endTime,
      capacity: ev.capacity,
      status: ev.status || "published",
    });
    setShowEventForm(true);
  };

  const handleSaveEvent = (e) => {
  e.preventDefault();
  if (
    !eventForm.title.trim() ||
    !eventForm.activityType.trim() ||
    !eventForm.location.trim() ||
    !eventForm.date ||
    !eventForm.startTime ||
    !eventForm.endTime
  ) {
    return;
  }

  // FIX 3 (safer event actions): stop events that end before they start
  if (eventForm.endTime <= eventForm.startTime) {
    setEventError("End time must be later than the start time.");
    return;
  }

  // FIX 3 (safer event actions): stop past dates, but an old event can still
  // be edited if its date stays the same
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
  const oldDate = events.find((ev) => ev.id === editingEventId)?.date;
  if (eventForm.date < today && eventForm.date !== oldDate) {
    setEventError("Event date can't be in the past.");
    return;
  }

  const cap = Math.max(1, Number(eventForm.capacity) || 1);
  // FIX 2 (edit event): keep the spots already taken when an event is edited
  const spotsTaken =
    events.find((ev) => ev.id === editingEventId)?.spotsTaken ?? 0;
  const payload = {
    title: eventForm.title.trim(),
    activityType: eventForm.activityType.trim(),
    location: eventForm.location.trim(),
    date: eventForm.date,
    startTime: eventForm.startTime,
    endTime: eventForm.endTime,
    capacity: cap,
    status: eventForm.status,
    spotsTaken,
    slots: formatSlots({ ...eventForm, capacity: cap, spotsTaken }),
  };

  if (editingEventId !== null) {
    onUpdateEvent(editingEventId, payload);
  } else {
    onCreateEvent(payload);
  }
  setShowEventForm(false);
  setEditingEventId(null);
};

  const filteredVolunteers = volunteers.filter((v) => {
    const q = volunteerSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      v.name.toLowerCase().includes(q) ||
      v.email.toLowerCase().includes(q) ||
      v.contactNumber.toLowerCase().includes(q)
    );
  });

  const filteredScheduleSignUps = signUps.filter((s) => {
    const q = scheduleVolunteerFilter.trim().toLowerCase();
    const matchesName =
      !q ||
      s.volunteerName.toLowerCase().includes(q) ||
      s.eventTitle.toLowerCase().includes(q);
    const matchesDate =
      !scheduleDateFilter || s.slotLabel.includes(scheduleDateFilter);
    return matchesName && matchesDate;
  });

  return (
    <div className="min-h-screen flex bg-white text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-oso-primary/20 p-5 flex flex-col justify-between bg-white">
        <div>
          <div className="flex flex-col items-start gap-2.5 pb-5 mb-5 border-b border-oso-primary/15">
            <div className="text-left leading-tight">
              <p className="text-sm font-bold tracking-tight text-oso-primary">
                Ormoc Strays Oasis
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Volunteer Management System
              </p>
            </div>
            <LogoPlaceholder size="sm" showLabel={false} />
          </div>

          <nav aria-label="Admin navigation" className="space-y-1.5">
            {[
              ["dashboard", "Dashboard", "dashboard"],
              ["volunteers", "Volunteers", "volunteers"],
              ["schedule", "Schedule", "schedule"],
              ["events", "Events", "events"],
            ].map(([key, label, icon]) => {
              const active = adminTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAdminTab(key)}
                  className={`w-full flex items-center gap-3 rounded px-3.5 py-2.5 text-base font-semibold transition duration-150 cursor-pointer ${
                    active
                      ? "bg-oso-accent text-white"
                      : "text-oso-primary hover:bg-oso-primary/10"
                  }`}
                >
                  <NavIcon name={icon} active={active} />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-oso-primary/15">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 rounded px-3.5 py-2.5 text-base font-semibold text-oso-primary hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
          >
            <NavIcon name="logout" active={false} />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Canvas */}
      <main className="flex-1 p-8 md:p-10 bg-white">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-oso-primary">
            {adminTab === "dashboard"
              ? "Dashboard"
              : adminTab === "volunteers"
              ? "Volunteers"
              : adminTab === "schedule"
              ? "Schedule"
              : "Events"}
          </h1>
          <button
            type="button"
            onClick={() => setAdminTab("schedule")}
            aria-label="View schedule"
            className="w-11 h-11 rounded border border-oso-primary/30 flex items-center justify-center hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
          >
            <NavIcon name="schedule" active={false} />
          </button>
        </div>

        {/* DASHBOARD + APPROVAL QUEUE */}
        {adminTab === "dashboard" && (
          <div>
            <h2 className="mt-8 text-2xl md:text-3xl font-bold text-oso-primary">
              Hello, Admin!
            </h2>
            <p className="text-lg text-slate-600 mt-1 font-medium">
              Here&apos;s today&apos;s system overview
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                [String(volunteers.length), "TOTAL VOLUNTEERS", "volunteers"],
                [String(pendingCount), "PENDING APPLICATIONS", "pending"],
                [String(upcomingCount), "UPCOMING EVENTS", "events"],
              ].map(([count, label, iconType]) => (
                <div
                  key={label}
                  className="rounded-xl border border-oso-primary/25 bg-white px-6 py-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {label}
                    </div>
                    <div className="mt-2 text-4xl font-bold text-oso-primary leading-none">
                      {count}
                    </div>
                  </div>
                  <StatCardIcon type={iconType} />
                </div>
              ))}
            </div>

            <div className="mt-10 max-w-4xl">
              <h3 className="text-2xl font-bold text-oso-primary mb-4">
                Sign-Up Approval Queue
              </h3>
              <div className="space-y-4">
                {signUps.map((req) => (
                  <div
                    key={req.id}
                    className="rounded border border-oso-primary/30 p-5 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-lg font-bold text-oso-primary">
                        {req.volunteerName} •{" "}
                        <span className="text-sm font-semibold uppercase text-oso-accent-dark">
                          {req.status}
                        </span>
                      </p>
                      <p className="text-base text-slate-800 font-medium mt-0.5">
                        {req.eventTitle}
                      </p>
                      <p className="text-sm text-slate-600 mt-0.5">
                        {req.slotLabel}
                      </p>
                      {req.rejectionReason && (
                        <p className="text-sm text-red-700 mt-1">
                          Reason: {req.rejectionReason}
                        </p>
                      )}
                    </div>

                    {req.status === "pending" && (
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                        {rejectingId === req.id ? (
                          <div className="flex flex-wrap gap-2">
                            <input
                              type="text"
                              value={rejectReason}
                              onChange={(e) => setRejectReason(e.target.value)}
                              placeholder="Rejection reason..."
                              className="rounded border border-oso-primary/40 px-3 py-1.5 text-sm"
                            />
                            <button
                              type="button"
                              onClick={() => handleRejectSignUp(req)}
                              className="rounded bg-red-700 px-4 py-1.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer"
                            >
                              Confirm Reject
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRejectingId(null);
                                setRejectReason("");
                              }}
                              className="rounded border border-slate-400 px-3 py-1.5 text-sm font-semibold text-slate-700 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApproveSignUp(req)}
                              className="rounded bg-oso-accent px-4 py-2 text-sm font-bold text-white hover:bg-oso-accent-dark transition cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRejectingId(req.id);
                                setRejectReason("");
                              }}
                              className="rounded border border-red-700 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-50 transition cursor-pointer"
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VOLUNTEERS DIRECTORY */}
        {adminTab === "volunteers" && (
          <div className="mt-8 max-w-4xl">
            <div className="flex flex-wrap gap-3 max-w-2xl mb-6">
              <input
                type="text"
                value={volunteerSearch}
                onChange={(e) => setVolunteerSearch(e.target.value)}
                placeholder="Search volunteer by name, email, or phone..."
                className="flex-1 min-w-56 rounded border border-oso-primary/40 px-4 py-2.5 text-base focus:outline-none focus:border-oso-accent"
              />
              <button
                type="button"
                className="rounded bg-oso-accent px-6 py-2.5 text-base font-bold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
              >
                Search
              </button>
            </div>

            <div className="space-y-3">
              {filteredVolunteers.map((v) => (
                <div
                  key={v.id}
                  className="rounded border border-oso-primary/30 p-5 bg-white flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <h2 className="text-lg font-bold text-oso-primary">
                      {v.name}
                    </h2>
                    <p className="text-base text-slate-700">{v.email}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-semibold text-oso-primary">
                      {v.contactNumber}
                    </p>
                    <p className="text-sm font-medium text-slate-600">
                      Status: {v.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCHEDULE & AVAILABILITY */}
        {adminTab === "schedule" && (
          <div className="mt-4 max-w-4xl">
            <p className="text-lg text-slate-600 mb-5 font-medium">
              Check volunteer availability
            </p>
            <div className="flex flex-wrap gap-3 max-w-3xl mb-6">
              <input
                type="text"
                value={scheduleVolunteerFilter}
                onChange={(e) => setScheduleVolunteerFilter(e.target.value)}
                placeholder="Search volunteer..."
                className="flex-1 min-w-52 rounded border border-oso-primary/40 px-4 py-2.5 text-base focus:outline-none focus:border-oso-accent"
              />
              <button
                type="button"
                className="rounded bg-oso-accent px-6 py-2.5 text-base font-bold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
              >
                Search
              </button>
              <input
                type="date"
                value={scheduleDateFilter}
                onChange={(e) => setScheduleDateFilter(e.target.value)}
                aria-label="Filter schedule by date"
                className="rounded border border-oso-primary/40 px-4 py-2.5 text-base text-oso-primary focus:outline-none focus:border-oso-accent"
              />
            </div>

            <div className="space-y-3">
              {filteredScheduleSignUps.map((item) => (
                <div
                  key={item.id}
                  className="rounded border border-oso-primary/30 p-5 bg-white flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <h2 className="text-lg font-bold text-oso-primary">
                      {item.volunteerName} — {item.eventTitle}
                    </h2>
                    <p className="text-base text-slate-700 mt-0.5">
                      {item.slotLabel}
                    </p>
                  </div>
                  <span className="text-sm font-bold uppercase text-oso-accent-dark">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EVENTS MANAGEMENT */}
        {adminTab === "events" && (
          <div className="mt-8 max-w-4xl">
            <div className="flex justify-end mb-6">
              <button
                type="button"
                onClick={openCreateEvent}
                className="rounded bg-oso-accent px-6 py-2.5 text-base font-bold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
              >
                + Create Event
              </button>
            </div>

            {showEventForm && (
              <div
                className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-labelledby="create-event-modal-title"
              >
                <div className="w-full max-w-xl rounded border border-oso-primary/30 bg-white shadow-xl p-6 md:p-8 max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-oso-primary/15">
                    <h2
                      id="create-event-modal-title"
                      className="text-2xl font-bold text-oso-primary"
                    >
                      {editingEventId !== null ? "Edit Event" : "Create Event"}
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setShowEventForm(false);
                        setEditingEventId(null);
                      }}
                      aria-label="Close modal"
                      className="rounded border border-oso-primary/30 px-3 py-1 text-sm font-bold text-oso-primary hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
                    >
                      Close
                    </button>
                  </div>

                  <form onSubmit={handleSaveEvent} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-oso-primary mb-1.5">
                          Event Title
                        </label>
                        <input
                          type="text"
                          required
                          value={eventForm.title}
                          onChange={(e) =>
                            setEventForm({ ...eventForm, title: e.target.value })
                          }
                          placeholder="Enter custom event title"
                          className="w-full rounded border border-oso-primary/40 px-3.5 py-2 text-base focus:outline-none focus:border-oso-accent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-oso-primary mb-1.5">
                          Activity Type
                        </label>
                        <input
                          type="text"
                          required
                          value={eventForm.activityType}
                          onChange={(e) =>
                            setEventForm({
                              ...eventForm,
                              activityType: e.target.value,
                            })
                          }
                          placeholder="e.g. Feeding & Care, Shelter Ops"
                          className="w-full rounded border border-oso-primary/40 px-3.5 py-2 text-base focus:outline-none focus:border-oso-accent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-oso-primary mb-1.5">
                          Location
                        </label>
                        <input
                          type="text"
                          required
                          value={eventForm.location}
                          onChange={(e) =>
                            setEventForm({
                              ...eventForm,
                              location: e.target.value,
                            })
                          }
                          placeholder="Enter event location"
                          className="w-full rounded border border-oso-primary/40 px-3.5 py-2 text-base focus:outline-none focus:border-oso-accent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-oso-primary mb-1.5">
                          Date
                        </label>
                        <input
                          type="date"
                          required
                          value={eventForm.date}
                          onChange={(e) =>
                            setEventForm({ ...eventForm, date: e.target.value })
                          }
                          className="w-full rounded border border-oso-primary/40 px-3.5 py-2 text-base text-oso-primary focus:outline-none focus:border-oso-accent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-oso-primary mb-1.5">
                          Start Time
                        </label>
                        <input
                          type="time"
                          required
                          value={eventForm.startTime}
                          onChange={(e) =>
                            setEventForm({
                              ...eventForm,
                              startTime: e.target.value,
                            })
                          }
                          className="w-full rounded border border-oso-primary/40 px-3.5 py-2 text-base focus:outline-none focus:border-oso-accent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-oso-primary mb-1.5">
                          End Time
                        </label>
                        <input
                          type="time"
                          required
                          value={eventForm.endTime}
                          onChange={(e) =>
                            setEventForm({
                              ...eventForm,
                              endTime: e.target.value,
                            })
                          }
                          className="w-full rounded border border-oso-primary/40 px-3.5 py-2 text-base focus:outline-none focus:border-oso-accent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-oso-primary mb-1.5">
                          Slot Capacity
                        </label>
                        <input
                          type="number"
                          min="1"
                          required
                          value={eventForm.capacity}
                          onChange={(e) =>
                            setEventForm({
                              ...eventForm,
                              capacity: e.target.value,
                            })
                          }
                          className="w-full rounded border border-oso-primary/40 px-3.5 py-2 text-base focus:outline-none focus:border-oso-accent"
                        />
                      </div>
                    </div>

                    {/* FIX 3 (safer event actions): shows why the event was not saved */}
                    {eventError && (
                      <p role="alert" className="text-sm font-medium text-red-700">
                        {eventError}
                      </p>
                    )}

                    <div className="flex justify-end gap-3 pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          setShowEventForm(false);
                          setEditingEventId(null);
                        }}
                        className="rounded border border-oso-primary px-5 py-2 text-sm font-bold text-oso-primary hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="rounded bg-oso-accent px-6 py-2 text-sm font-bold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
                      >
                        Save Event
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded border border-oso-primary/30 p-6 flex flex-wrap items-center justify-between gap-4 bg-white"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-oso-primary">
                      {ev.title}
                    </h2>
                    <p className="text-base text-slate-700 font-medium mt-1">
                      {ev.location}
                    </p>
                    <p className="text-sm text-slate-600 mt-1">{ev.slots}</p>
                  </div>
                  <div className="flex gap-3">
                    {/* FIX 3 (safer event actions): Delete now asks for confirmation first */}
                    {deletingEventId === ev.id ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteEvent(ev.id);
                            setDeletingEventId(null);
                          }}
                          className="rounded bg-red-700 px-5 py-2 text-base font-semibold text-white hover:bg-red-800 transition duration-150 cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingEventId(null)}
                          className="rounded border border-slate-400 px-5 py-2 text-base font-semibold text-slate-700 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => openEditEvent(ev)}
                          className="rounded border border-oso-primary px-5 py-2 text-base font-semibold text-oso-primary hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingEventId(ev.id)}
                          className="rounded border border-red-700 px-5 py-2 text-base font-semibold text-red-700 hover:bg-red-50 transition duration-150 cursor-pointer"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}