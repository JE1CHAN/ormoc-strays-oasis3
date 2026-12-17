import { useState } from "react";
import LogoPlaceholder from "./components/logoPlaceholder.jsx";
import LoginView from "./components/LoginView";

const INITIAL_EVENTS = [
  {
    id: 1,
    title: "Ormoc Stray Feeding & Deworming",
    activityType: "Feeding & Care",
    location: "Brgy. Cogon, Ormoc City",
    status: "Published",
    slots: "Dec 21, 2026 • 08:00–11:00 AM • 6 of 10 spots open",
  },
  {
    id: 2,
    title: "Shelter Cleanup & Bathing Day",
    activityType: "Shelter Ops",
    location: "OSO Sanctuary, Ormoc City",
    status: "Published",
    slots: "Dec 23, 2026 • 01:00–04:00 PM • 6 of 8 spots open",
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: "n1",
    category: "approved",
    title: "Sign-Up Approved",
    message:
      "Your slot for Ormoc Stray Feeding & Deworming (Dec 21, 2026 • 08:00–11:00 AM) has been approved.",
    timeLabel: "10 mins ago",
    isRead: false,
  },
  {
    id: "n2",
    category: "rejected",
    title: "Sign-Up Rejected",
    message:
      "Your request for Shelter Cleanup & Bathing Day (Dec 23, 2026) was rejected. Reason: Requested time slot reached maximum volunteer capacity.",
    timeLabel: "1 hour ago",
    isRead: false,
  },
  {
    id: "n3",
    category: "upcoming_event",
    title: "Upcoming Event Published",
    message:
      "New activity open: Community Stray Drive #3 at Ormoc City Plaza on Dec 27, 2026 (08:00–11:00 AM).",
    timeLabel: "Today",
    isRead: false,
  },
];

function NavIcon({ name, active = false }) {
  const stroke = active ? "stroke-white" : "stroke-oso-primary";

  switch (name) {
    case "dashboard":
      return (
        <svg viewBox="0 0 24 24" className={`w-4 h-4 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="5" rx="1" />
          <rect x="13" y="10" width="8" height="11" rx="1" />
          <rect x="3" y="13" width="8" height="8" rx="1" />
        </svg>
      );
    case "volunteers":
      return (
        <svg viewBox="0 0 24 24" className={`w-4 h-4 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "schedule":
      return (
        <svg viewBox="0 0 24 24" className={`w-4 h-4 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="1" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "events":
      return (
        <svg viewBox="0 0 24 24" className={`w-4 h-4 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case "bell":
      return (
        <svg viewBox="0 0 24 24" className={`w-4 h-4 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case "logout":
    default:
      return (
        <svg viewBox="0 0 24 24" className={`w-4 h-4 shrink-0 ${stroke}`} fill="none" strokeWidth="2" aria-hidden="true">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      );
  }
}

function StatusIcon({ category }) {
  if (category === "approved") {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 stroke-oso-primary" fill="none" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polyline points="8.5 12.5 11 15 15.5 9.5" />
      </svg>
    );
  }
  if (category === "rejected") {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 stroke-red-700" fill="none" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <line x1="9" y1="9" x2="15" y2="15" />
        <line x1="15" y1="9" x2="9" y2="15" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 stroke-oso-accent-dark" fill="none" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="1" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export default function App() {
  const [view, setView] = useState("login"); // "login" | "register" | "volunteer" | "admin"
  const [adminTab, setAdminTab] = useState("dashboard");
  const [volunteerTab, setVolunteerTab] = useState("dashboard");

  // Register state
  const [regForm, setRegForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contactNumber: "",
    password: "",
  });
  const [regStatus, setRegStatus] = useState({ type: "", text: "" });
  const [currentUserName, setCurrentUserName] = useState("Volunteer");

  // Notifications state
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [notifPopoverOpen, setNotifPopoverOpen] = useState(false);

  // Shared preview state
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [searchVolunteer, setSearchVolunteer] = useState("");
  const [scheduleDate, setScheduleDate] = useState("");

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isRead: true } : item))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, contactNumber, password } = regForm;
    const trimmedPhone = contactNumber.trim();
    const digitCount = trimmedPhone.replace(/\D/g, "").length;

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !trimmedPhone ||
      !password.trim()
    ) {
      setRegStatus({ type: "error", text: "Fill up all fields!" });
      return;
    }

    if (/[a-zA-Z]/.test(trimmedPhone) || digitCount < 7) {
      setRegStatus({
        type: "error",
        text: "Contact number cannot contain letters.",
      });
      return;
    }

    setCurrentUserName(firstName.trim());
    setRegStatus({ type: "success", text: "Signed up! Go to Log-in" });
    setRegForm({
      firstName: "",
      lastName: "",
      email: "",
      contactNumber: "",
      password: "",
    });
  };

  const handleLoginSuccess = (role, email) => {
    if (role === "admin") {
      setView("admin");
      setAdminTab("dashboard");
    } else {
      const nameFromEmail = email.split("@")[0];
      if (nameFromEmail && currentUserName === "Volunteer") {
        setCurrentUserName(nameFromEmail);
      }
      setView("volunteer");
      setVolunteerTab("dashboard");
    }
  };

  const handleAddSampleEvent = () => {
    const nextId = events.length + 1;
    const newTitle = `Community Stray Drive #${nextId}`;
    setEvents((prev) => [
      ...prev,
      {
        id: nextId,
        title: newTitle,
        activityType: "Outreach",
        location: "Ormoc City Plaza",
        status: "Published",
        slots: "Dec 27, 2026 • 08:00–11:00 AM • 12 of 12 spots open",
      },
    ]);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        category: "upcoming_event",
        title: "Upcoming Event Published",
        message: `${newTitle} at Ormoc City Plaza is now open for slot sign-ups.`,
        timeLabel: "Just now",
        isRead: false,
      },
      ...prev,
    ]);
  };

  const handleDeleteEvent = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
  };

  if (view === "login") {
    return (
      <LoginView
        onLoginSuccess={handleLoginSuccess}
        onSwitchToRegister={() => {
          setRegStatus({ type: "", text: "" });
          setView("register");
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* REGISTER SPLIT SCREEN */}
      {view === "register" && (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white">
          <div className="p-8 md:p-12 flex flex-col justify-between border-b md:border-b-0 md:border-r border-oso-primary/20">
            <div className="my-auto max-w-md mx-auto">
              <LogoPlaceholder size="md" />
              <h1 className="mt-6 text-3xl font-bold tracking-tight uppercase text-oso-primary">
                Volunteer for Ormoc&apos;s Strays
              </h1>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                OSO coordinates shift sign-ups, schedule slots, and care updates
                for Ormoc Strays Oasis volunteers and coordinators.
              </p>
            </div>
            <p className="text-xs text-slate-600">
              Ormoc Strays Oasis • All Rights Reserved
            </p>
          </div>

          <div className="p-8 md:p-12 flex items-center justify-center">
            <div className="w-full max-w-md">
              <form
                onSubmit={handleRegisterSubmit}
                className="rounded border border-oso-primary/30 p-6 md:p-8 bg-white"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-oso-primary mb-1">
                      First Name
                    </label>
                    <input
                      type="text"
                      placeholder="Juan"
                      value={regForm.firstName}
                      onChange={(e) =>
                        setRegForm({ ...regForm, firstName: e.target.value })
                      }
                      className="w-full rounded border border-oso-primary/40 px-3 py-2 text-sm focus:outline-none focus:border-oso-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-oso-primary mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="Luna"
                      value={regForm.lastName}
                      onChange={(e) =>
                        setRegForm({ ...regForm, lastName: e.target.value })
                      }
                      className="w-full rounded border border-oso-primary/40 px-3 py-2 text-sm focus:outline-none focus:border-oso-accent"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-oso-primary mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="juanluna123@mail.com"
                    value={regForm.email}
                    onChange={(e) =>
                      setRegForm({ ...regForm, email: e.target.value })
                    }
                    className="w-full rounded border border-oso-primary/40 px-3 py-2 text-sm focus:outline-none focus:border-oso-accent"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-oso-primary mb-1">
                    Contact Number
                  </label>
                  <input
                    type="text"
                    inputMode="tel"
                    placeholder="099412923487"
                    value={regForm.contactNumber}
                    onChange={(e) =>
                      setRegForm({
                        ...regForm,
                        contactNumber: e.target.value,
                      })
                    }
                    className="w-full rounded border border-oso-primary/40 px-3 py-2 text-sm focus:outline-none focus:border-oso-accent"
                  />
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-medium text-oso-primary mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••••••"
                    value={regForm.password}
                    onChange={(e) =>
                      setRegForm({ ...regForm, password: e.target.value })
                    }
                    className="w-full rounded border border-oso-primary/40 px-3 py-2 text-sm focus:outline-none focus:border-oso-accent"
                  />
                </div>

                {regStatus.text && (
                  <p
                    className={`text-sm font-medium mb-4 ${
                      regStatus.type === "error"
                        ? "text-red-700"
                        : "text-oso-primary"
                    }`}
                  >
                    {regStatus.type === "success" ? (
                      <>
                        Signed up! Go to{" "}
                        <button
                          type="button"
                          onClick={() => {
                            setRegStatus({ type: "", text: "" });
                            setView("login");
                          }}
                          className="underline font-semibold text-oso-accent-dark cursor-pointer"
                        >
                          Log-in
                        </button>
                      </>
                    ) : (
                      regStatus.text
                    )}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded bg-oso-accent px-6 py-2 text-sm font-semibold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
                >
                  Submit
                </button>
              </form>

              <p className="mt-4 text-xs text-slate-700">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setRegStatus({ type: "", text: "" });
                    setView("login");
                  }}
                  className="underline font-medium text-oso-primary cursor-pointer"
                >
                  Log in here.
                </button>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* VOLUNTEER PORTAL WITH SIDEBAR & NOTIFICATION BELL */}
      {view === "volunteer" && (
        <div className="min-h-screen flex bg-white">
          <aside className="w-60 shrink-0 border-r border-oso-primary/20 p-4 flex flex-col justify-between bg-white">
            <div>
              <div className="flex justify-center pb-4 mb-4 border-b border-oso-primary/15">
                <LogoPlaceholder size="sm" showLabel={false} />
              </div>

              <nav aria-label="Volunteer navigation" className="space-y-1">
                {[
                  ["dashboard", "Dashboard", "dashboard"],
                  ["events", "Events", "events"],
                  ["schedule", "My Schedule", "schedule"],
                  ["notifications", "Notifications", "bell"],
                ].map(([key, label, icon]) => {
                  const active = volunteerTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setVolunteerTab(key);
                        setNotifPopoverOpen(false);
                      }}
                      className={`w-full flex items-center justify-between rounded px-3 py-2 text-sm font-medium transition duration-150 cursor-pointer ${
                        active
                          ? "bg-oso-accent text-white"
                          : "text-oso-primary hover:bg-oso-primary/10"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <NavIcon name={icon} active={active} />
                        <span>{label}</span>
                      </span>
                      {key === "notifications" && unreadCount > 0 && (
                        <span
                          className={`text-xs font-semibold ${
                            active ? "text-white" : "text-oso-primary"
                          }`}
                        >
                          ({unreadCount})
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-oso-primary/15">
              <button
                type="button"
                onClick={() => {
                  setNotifPopoverOpen(false);
                  setView("login");
                }}
                className="w-full flex items-center gap-3 rounded px-3 py-2 text-sm font-medium text-oso-primary hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
              >
                <NavIcon name="logout" active={false} />
                <span>Log out</span>
              </button>
            </div>
          </aside>

          <main className="flex-1 p-8 bg-white">
            <div className="relative flex items-center justify-between">
              <h1 className="text-2xl font-bold uppercase tracking-tight text-oso-primary">
                {volunteerTab === "dashboard"
                  ? "Dashboard"
                  : volunteerTab === "events"
                  ? "Events"
                  : volunteerTab === "schedule"
                  ? "My Schedule"
                  : "Notifications"}
              </h1>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifPopoverOpen((prev) => !prev)}
                  aria-label={`Notifications (${unreadCount} unread)`}
                  aria-expanded={notifPopoverOpen}
                  className="h-9 rounded border border-oso-primary/30 px-3 flex items-center gap-2 text-xs font-semibold text-oso-primary hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
                >
                  <NavIcon name="bell" active={false} />
                  <span>{unreadCount} Unread</span>
                </button>

                {notifPopoverOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded border border-oso-primary/30 bg-white shadow-lg p-4 z-20">
                    <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-oso-primary/15">
                      <span className="text-sm font-bold text-oso-primary">
                        Notifications
                      </span>
                      <div className="flex items-center gap-3">
                        {unreadCount > 0 && (
                          <button
                            type="button"
                            onClick={markAllAsRead}
                            className="text-xs font-medium text-oso-accent-dark underline cursor-pointer"
                          >
                            Mark all read
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setNotifPopoverOpen(false);
                            setVolunteerTab("notifications");
                          }}
                          className="text-xs font-semibold text-oso-primary underline cursor-pointer"
                        >
                          View all
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2.5 max-h-80 overflow-y-auto">
                      {notifications.map((item) => (
                        <div
                          key={item.id}
                          className={`rounded border p-3 text-left transition duration-150 ${
                            item.isRead
                              ? "border-oso-primary/15 bg-white"
                              : "border-oso-primary/40 bg-oso-primary/5"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <StatusIcon category={item.category} />
                              <span className="text-xs font-bold text-oso-primary">
                                {item.title}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-600 shrink-0">
                              {item.timeLabel}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                            {item.message}
                          </p>
                          {!item.isRead && (
                            <button
                              type="button"
                              onClick={() => markAsRead(item.id)}
                              className="mt-2 text-xs font-semibold text-oso-accent-dark underline cursor-pointer"
                            >
                              Mark as read
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {volunteerTab === "dashboard" && (
              <div>
                <h2 className="mt-6 text-xl font-bold text-oso-primary">
                  Hello, {currentUserName}!
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Here&apos;s your volunteer overview today
                </p>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    ["000", "My Sign-Ups"],
                    ["000", "Upcoming Events"],
                    [String(unreadCount).padStart(3, "0"), "Unread Notifications"],
                  ].map(([count, label]) => (
                    <div
                      key={label}
                      className="rounded border border-oso-primary/30 p-6 bg-white"
                    >
                      <div className="text-4xl font-bold text-oso-primary">
                        {count}
                      </div>
                      <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-700">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {volunteerTab === "events" && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded border border-oso-primary/30 p-5 bg-white flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-oso-accent-dark">
                        {ev.activityType}
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-oso-primary">
                        {ev.title}
                      </h2>
                      <p className="text-sm text-slate-700 mt-1">{ev.location}</p>
                      <p className="text-xs text-slate-600 mt-2">{ev.slots}</p>
                    </div>
                    <button
                      type="button"
                      className="mt-4 w-fit rounded bg-oso-accent px-4 py-1.5 text-xs font-semibold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
                    >
                      Select Slot
                    </button>
                  </div>
                ))}
              </div>
            )}

            {volunteerTab === "schedule" && (
              <p className="mt-6 text-sm text-slate-600">
                Your signed-up shifts and statuses (Pending, Approved, Rejected,
                Cancelled) will load here once connected to MongoDB Atlas.
              </p>
            )}

            {volunteerTab === "notifications" && (
              <div className="mt-6 max-w-3xl">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-slate-600">
                    Sign-up approvals, rejections with reasons, and upcoming event
                    updates ({unreadCount} unread)
                  </p>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllAsRead}
                      className="rounded bg-oso-accent px-4 py-1.5 text-xs font-semibold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
                    >
                      Mark All as Read
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded border p-4 bg-white flex items-start justify-between gap-4 transition duration-150 ${
                        item.isRead
                          ? "border-oso-primary/20"
                          : "border-oso-primary/50 bg-oso-primary/5"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">
                          <StatusIcon category={item.category} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h2 className="text-sm font-bold text-oso-primary">
                              {item.title}
                            </h2>
                            <span className="text-xs text-slate-600">
                              • {item.isRead ? "Read" : "Unread"}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-slate-700">
                            {item.message}
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            {item.timeLabel}
                          </p>
                        </div>
                      </div>

                      {!item.isRead && (
                        <button
                          type="button"
                          onClick={() => markAsRead(item.id)}
                          className="shrink-0 rounded border border-oso-primary px-3 py-1 text-xs font-medium text-oso-primary hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      )}

      {/* ADMIN PORTAL WITH SIDEBAR */}
      {view === "admin" && (
        <div className="min-h-screen flex bg-white">
          <aside className="w-60 shrink-0 border-r border-oso-primary/20 p-4 flex flex-col justify-between bg-white">
            <div>
              <div className="flex justify-center pb-4 mb-4 border-b border-oso-primary/15">
                <LogoPlaceholder size="sm" showLabel={false} />
              </div>

              <nav aria-label="Admin navigation" className="space-y-1">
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
                      className={`w-full flex items-center gap-3 rounded px-3 py-2 text-sm font-medium transition duration-150 cursor-pointer ${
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
                onClick={() => setView("login")}
                className="w-full flex items-center gap-3 rounded px-3 py-2 text-sm font-medium text-oso-primary hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
              >
                <NavIcon name="logout" active={false} />
                <span>Log out</span>
              </button>
            </div>
          </aside>

          <main className="flex-1 p-8 bg-white">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold uppercase tracking-tight text-oso-primary">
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
                className="w-9 h-9 rounded border border-oso-primary/30 flex items-center justify-center hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
              >
                <NavIcon name="schedule" active={false} />
              </button>
            </div>

            {adminTab === "dashboard" && (
              <div>
                <h2 className="mt-6 text-xl font-bold text-oso-primary">
                  Hello, Admin!
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Here&apos;s today&apos;s system overview
                </p>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    ["000", "Total Volunteers"],
                    ["000", "Pending Applications"],
                    ["000", "Upcoming Events"],
                  ].map(([count, label]) => (
                    <div
                      key={label}
                      className="rounded border border-oso-primary/30 p-6 bg-white"
                    >
                      <div className="text-4xl font-bold text-oso-primary">
                        {count}
                      </div>
                      <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-700">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === "volunteers" && (
              <div className="mt-6 flex flex-wrap gap-3 max-w-2xl">
                <input
                  type="text"
                  value={searchVolunteer}
                  onChange={(e) => setSearchVolunteer(e.target.value)}
                  placeholder="Search volunteer..."
                  className="flex-1 min-w-56 rounded border border-oso-primary/40 px-3.5 py-2 text-sm focus:outline-none focus:border-oso-accent"
                />
                <button
                  type="button"
                  className="rounded bg-oso-accent px-6 py-2 text-sm font-semibold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
                >
                  Search
                </button>
              </div>
            )}

            {adminTab === "schedule" && (
              <div className="mt-4">
                <p className="text-sm text-slate-600 mb-4">
                  Check volunteer availability
                </p>
                <div className="flex flex-wrap gap-3 max-w-3xl">
                  <input
                    type="text"
                    value={searchVolunteer}
                    onChange={(e) => setSearchVolunteer(e.target.value)}
                    placeholder="Search volunteer..."
                    className="flex-1 min-w-52 rounded border border-oso-primary/40 px-3.5 py-2 text-sm focus:outline-none focus:border-oso-accent"
                  />
                  <button
                    type="button"
                    className="rounded bg-oso-accent px-6 py-2 text-sm font-semibold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
                  >
                    Search
                  </button>
                  <input
                    type="date"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    aria-label="Filter schedule by date"
                    className="rounded border border-oso-primary/40 px-3.5 py-2 text-sm text-oso-primary focus:outline-none focus:border-oso-accent"
                  />
                </div>
              </div>
            )}

            {adminTab === "events" && (
              <div className="mt-6">
                <div className="flex justify-end mb-6">
                  <button
                    type="button"
                    onClick={handleAddSampleEvent}
                    className="rounded bg-oso-accent px-5 py-2 text-sm font-semibold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
                  >
                    + Create Event
                  </button>
                </div>

                <div className="space-y-4">
                  {events.map((ev) => (
                    <div
                      key={ev.id}
                      className="rounded border border-oso-primary/30 p-5 flex flex-wrap items-center justify-between gap-4 bg-white"
                    >
                      <div>
                        <h2 className="font-bold text-oso-primary">
                          {ev.title}
                        </h2>
                        <p className="text-sm text-slate-700">{ev.location}</p>
                        <p className="text-xs text-slate-600 mt-1">{ev.slots}</p>
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          className="rounded border border-oso-primary px-4 py-1.5 text-sm font-medium text-oso-primary hover:bg-oso-primary/10 transition duration-150 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(ev.id)}
                          className="rounded border border-red-700 px-4 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 transition duration-150 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      )}
    </div>
  );
}