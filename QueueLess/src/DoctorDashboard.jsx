
import {
  useState,
  useEffect,
  useCallback,
} from "react";

import { useAuth } from "./AuthContext";

import {
  Stethoscope,
  Users,
  Clock,
  CheckCircle,
  Megaphone,
  LogOut,
  RefreshCw,
  LayoutDashboard,
  ClipboardList,
  UserRound,
  Volume2,
  VolumeX,
  CalendarDays,
  Search,
  Activity,
  Settings,
  AlertCircle,
  MapPin,
  ChevronRight,
} from "lucide-react";

import "./DoctorDashboard.css";

const API = "http://localhost:5000/api/doctor";

async function request(
  path,
  method = "GET",
  body
) {
  const response = await fetch(`${API}${path}`, {
    method,
    credentials: "include",

    headers: {
      "Content-Type": "application/json",
    },

    ...(body !== undefined
      ? { body: JSON.stringify(body) }
      : {}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Request failed"
    );
  }

  return data;
}

function formatDate(date) {
  if (!date) return "—";

  return new Date(date).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    }
  );
}

function formatTime(date) {
  if (!date) return "—";

  return new Date(date).toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    }
  );
}

export default function DoctorDashboard() {
  const { user, logout } = useAuth();

  const [data, setData] = useState(null);
  const [page, setPage] = useState("overview");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [sound, setSound] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All");

  const loadDashboard = useCallback(async () => {
    try {
      const result = await request("/dashboard");

      setData(result);
      setError("");

    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    loadDashboard();

    const timer = setInterval(
      loadDashboard,
      5000
    );

    return () => clearInterval(timer);
  }, [loadDashboard]);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(
      () => setMessage(""),
      5000
    );

    return () => clearTimeout(timer);
  }, [message]);

  function announce(token) {
    if (
      !sound ||
      !("speechSynthesis" in window)
    ) {
      return;
    }

    const room =
      token.consultationRoom ||
      "the consultation room";

    const announcement =
      new SpeechSynthesisUtterance(
        `Attention please. Token number ${token.tokenLabel}. Please proceed to ${room}. The doctor is ready for your consultation.`
      );

    announcement.lang = "en-IN";
    announcement.rate = 0.85;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(announcement);
  }

  async function performAction(
    path,
    method,
    body,
    speak = false
  ) {
    setBusy(true);
    setError("");
    setMessage("");

    try {
      const result = await request(
        path,
        method,
        body
      );

      setMessage(result.message);

      if (speak && result.token) {
        announce(result.token);
      }

      await loadDashboard();

    } catch (err) {
      setError(err.message);

    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    try {
      await logout();
    } catch (err) {
      setError(err.message);
    }
  }

  const doctor = data?.doctor;
  const current = data?.currentPatient;

  const waiting =
    data?.waitingPatients || [];

  const completed =
    data?.completedPatients || [];

  const allPatients =
    data?.allPatients || [];

  const previousWaiting =
    data?.previousWaiting || [];

  const availability = current
    ? "Consulting"
    : doctor?.availability || "Not Available";

  const canCall =
    availability === "Available" &&
    !data?.departmentBusy &&
    waiting.length > 0 &&
    !busy &&
    !error;

  const navigation = [
    {
      id: "overview",
      label: "Overview",
      icon: LayoutDashboard,
    },
    {
      id: "queue",
      label: "Patient Queue",
      icon: Users,
    },
    {
      id: "patients",
      label: "Patient Records",
      icon: ClipboardList,
    },
    {
      id: "history",
      label: "Consultation History",
      icon: CalendarDays,
    },
    {
      id: "profile",
      label: "My Profile",
      icon: UserRound,
    },
    {
      id: "settings",
      label: "Availability Settings",
      icon: Settings,
    },
  ];

  function changePage(nextPage) {
    setPage(nextPage);
    setSearch("");
    setStatusFilter("All");
  }

  function availabilityControl() {
    return (
      <section className="dd-panel dd-availability">

        <div className="dd-section-heading">
          <div>
            <h2>My Availability</h2>
            <p>Manage your consultation availability</p>
          </div>

          <span
            className={
              "dd-availability-badge " +
              availability
                .toLowerCase()
                .replaceAll(" ", "-")
            }
          >
            <span className="dd-dot" />
            {availability}
          </span>
        </div>

        <div className="dd-availability-options">

          {[
            {
              value: "Available",
              description: "Ready to attend patients",
              color: "green",
            },
            {
              value: "Not Available",
              description: "Temporarily unavailable",
              color: "orange",
            },
            {
              value: "On Leave",
              description: "Not attending consultations",
              color: "red",
            },
          ].map((option) => (
            <button
              key={option.value}
              className={
                `dd-availability-option ${option.color} ` +
                (availability === option.value
                  ? "selected"
                  : "")
              }
              disabled={busy || !!current}
              onClick={() =>
                performAction(
                  "/availability",
                  "PATCH",
                  {
                    availability: option.value,
                  }
                )
              }
            >
              <span className="dd-option-dot" />

              <div>
                <strong>{option.value}</strong>
                <small>
                  {option.description}
                </small>
              </div>

              {availability === option.value && (
                <CheckCircle size={19} />
              )}
            </button>
          ))}

        </div>

        {current && (
          <p className="dd-info-text">
            Complete your current consultation
            before changing availability.
          </p>
        )}

      </section>
    );
  }

  function patientTable(
    patients,
    title,
    enableFilters = false
  ) {
    const filtered = patients.filter((patient) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        !enableFilters ||
        [
          patient.patientName,
          patient.tokenLabel,
          patient.department,
          patient.visitType,
        ].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(keyword)
        );

      const matchesStatus =
        !enableFilters ||
        statusFilter === "All" ||
        patient.status === statusFilter;

      return matchesSearch && matchesStatus;
    });

    return (
      <section className="dd-panel">

        <div className="dd-section-heading">
          <div>
            <h2>{title}</h2>
            <p>{filtered.length} patient records</p>
          </div>

          <Users size={22} />
        </div>

        {enableFilters && (
          <div className="dd-filters">

            <div className="dd-search">
              <Search size={18} />

              <input
                placeholder="Search patient or token..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
            >
              <option value="All">All statuses</option>
              <option value="Waiting">Waiting</option>
              <option value="Serving">Serving</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>

          </div>
        )}

        <div className="dd-table-wrap">

          <table className="dd-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Patient Name</th>
                <th>Visit Type</th>
                <th>Booking Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((patient) => (
                <tr key={patient._id}>

                  <td>
                    <strong className="dd-token">
                      {patient.tokenLabel}
                    </strong>
                  </td>

                  <td>
                    <div className="dd-patient-name">
                      <div className="dd-avatar">
                        {patient.patientName
                          ?.charAt(0)
                          .toUpperCase() || "P"}
                      </div>

                      {patient.patientName}
                    </div>
                  </td>

                  <td>{patient.visitType}</td>

                  <td>
                    {formatDate(patient.bookingDate)}
                  </td>

                  <td>
                    <span
                      className={
                        "dd-status " +
                        patient.status.toLowerCase()
                      }
                    >
                      {patient.status}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

          {!filtered.length && (
            <div className="dd-empty">
              <Users size={38} />
              <h3>No patient records found</h3>
              <p>
                {enableFilters && search
                  ? "Try another search."
                  : "No matching appointments in this department."}
              </p>
            </div>
          )}

        </div>

      </section>
    );
  }

  function consultationPanel() {
    return (
      <div className="dd-consultation-grid">

        <section className="dd-current">

          <div className="dd-current-top">
            <span>CURRENT CONSULTATION</span>
            <Activity size={23} />
          </div>

          {current ? (
            <>
              <span className="dd-live-label">
                Consultation active
              </span>

              <h2>{current.tokenLabel}</h2>
              <h3>{current.patientName}</h3>

              <p>{current.visitType}</p>

              <p>
                Called at: {formatTime(current.calledAt)}
              </p>

              <button
                className="dd-complete"
                disabled={busy}
                onClick={() =>
                  performAction(
                    `/${current._id}/complete`,
                    "PATCH"
                  )
                }
              >
                <CheckCircle size={19} />
                Complete Consultation
              </button>

              <button
                className="dd-recall"
                disabled={busy}
                onClick={() =>
                  performAction(
                    `/${current._id}/recall`,
                    "POST",
                    undefined,
                    true
                  )
                }
              >
                <Megaphone size={19} />
                Recall Patient
              </button>
            </>
          ) : (
            <div className="dd-no-consultation">
              <Stethoscope size={45} />

              <h3>No active consultation</h3>

              <p>
                {data.departmentBusy
                  ? "Another consultation is active in your department."
                  : availability === "Available"
                    ? "You are ready to attend the next patient."
                    : "Set your availability to Available to attend patients."}
              </p>
            </div>
          )}

        </section>

        <section className="dd-panel dd-next">

          <div className="dd-section-heading">
            <div>
              <h2>Next Patient</h2>
              <p>Next eligible token for today</p>
            </div>

            <ChevronRight size={24} />
          </div>

          {waiting.length ? (
            <>
              <h2 className="dd-next-token">
                {waiting[0].tokenLabel}
              </h2>

              <h3>{waiting[0].patientName}</h3>

              <p>{waiting[0].visitType}</p>
            </>
          ) : (
            <div className="dd-empty-next">
              <Users size={36} />
              <h3>No waiting patients today</h3>
            </div>
          )}

          <button
            className="dd-primary"
            disabled={!canCall}
            onClick={() =>
              performAction(
                "/call-next",
                "POST",
                undefined,
                true
              )
            }
          >
            <Megaphone size={20} />
            Call Next Patient
          </button>

          <p className="dd-hint">
            {data.departmentBusy
              ? "Complete the active consultation first."
              : availability !== "Available"
                ? "You are currently unavailable."
                : !waiting.length
                  ? "New bookings will appear automatically."
                  : "Patients are called in token order."}
          </p>

        </section>

      </div>
    );
  }

  return (
    <div className="dd-layout">

      <aside className="dd-sidebar">

        <div className="dd-brand">
          <div className="dd-logo">
            <Stethoscope size={27} />
          </div>

          <div>
            <h2>QueueLess</h2>
            <small>DOCTOR PORTAL</small>
          </div>
        </div>

        <div className="dd-sidebar-profile">
          <div className="dd-sidebar-avatar">
            <UserRound size={25} />
          </div>

          <div>
            <strong>
              {doctor?.name || user?.name}
            </strong>

            <small>
              {doctor?.department || "Doctor"}
            </small>
          </div>
        </div>

        <div className="dd-nav-label">
          WORKSPACE
        </div>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={
                  page === item.id ? "active" : ""
                }
                onClick={() => changePage(item.id)}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          className="dd-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      <main className="dd-main">

        <header className="dd-header">

          <div>
            <p className="dd-eyebrow">
              DOCTOR WORKSPACE
            </p>

            <h1>
              {
                navigation.find(
                  (item) => item.id === page
                )?.label
              }
            </h1>

            <p>
              Welcome, {doctor?.name || user?.name}
            </p>
          </div>

          <div className="dd-header-actions">

            <button
              className="dd-outline"
              onClick={() => setSound(!sound)}
            >
              {sound
                ? <Volume2 size={18} />
                : <VolumeX size={18} />
              }

              Sound {sound ? "On" : "Off"}
            </button>

            <button
              className="dd-outline"
              onClick={loadDashboard}
            >
              <RefreshCw size={18} />
              Refresh
            </button>

          </div>

        </header>

        {error && (
          <div className="dd-error">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {message && (
          <div className="dd-success">
            <CheckCircle size={20} />
            {message}
          </div>
        )}

        {!data && !error && (
          <section className="dd-panel">
            Loading doctor dashboard...
          </section>
        )}

        {!data && error && (
          <button
            className="dd-outline"
            onClick={loadDashboard}
          >
            Retry Connection
          </button>
        )}

        {data && (
          <>

            <div className="dd-department">

              <Stethoscope size={21} />

              <strong>{doctor.department}</strong>

              <span>
                <MapPin size={16} />
                Room {doctor.room || "Not assigned"}
              </span>

              <span>
                <CalendarDays size={16} />
                {data.date}
              </span>

              <span className="dd-live">
                <span className="dd-dot" />
                {error ? "Connection error" : "Live Queue"}
              </span>

            </div>

            {page === "overview" && (
              <>

                {availabilityControl()}

                <div className="dd-stats">

                  {[
                    {
                      label: "Total Bookings",
                      value: data.stats.total,
                      icon: ClipboardList,
                      color: "purple",
                    },
                    {
                      label: "Waiting Today",
                      value: data.stats.waiting,
                      icon: Users,
                      color: "orange",
                    },
                    {
                      label: "Currently Serving",
                      value: data.stats.serving,
                      icon: Clock,
                      color: "blue",
                    },
                    {
                      label: "Completed Today",
                      value: data.stats.completed,
                      icon: CheckCircle,
                      color: "green",
                    },
                  ].map((stat) => {
                    const Icon = stat.icon;

                    return (
                      <div
                        className="dd-stat"
                        key={stat.label}
                      >
                        <div
                          className={
                            `dd-stat-icon ${stat.color}`
                          }
                        >
                          <Icon size={23} />
                        </div>

                        <p>{stat.label}</p>
                        <h2>{stat.value}</h2>
                      </div>
                    );
                  })}

                </div>

                {consultationPanel()}

                {previousWaiting.length > 0 && (
                  <div className="dd-notice">
                    <AlertCircle size={20} />

                    <div>
                      <strong>
                        {previousWaiting.length} previous
                        waiting appointments
                      </strong>

                      <p>
                        These bookings belong to earlier
                        dates. View them in Patient Records.
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        changePage("patients")
                      }
                    >
                      View Records
                    </button>
                  </div>
                )}

                {patientTable(
                  waiting,
                  "Today's Waiting Queue"
                )}

              </>
            )}

            {page === "queue" && (
              <>
                {availabilityControl()}

                {consultationPanel()}

                {patientTable(
                  waiting,
                  "Live Waiting Queue",
                  true
                )}
              </>
            )}

            {page === "patients" &&
              patientTable(
                allPatients,
                "Department Patient Records",
                true
              )
            }

            {page === "history" &&
              patientTable(
                completed,
                "Completed Consultations",
                true
              )
            }

            {page === "settings" && (
              <>
                {availabilityControl()}

                <section className="dd-panel">
                  <div className="dd-section-heading">
                    <div>
                      <h2>Voice Announcements</h2>
                      <p>
                        Announce patient token numbers
                        when calling patients.
                      </p>
                    </div>

                    <button
                      className="dd-outline"
                      onClick={() => setSound(!sound)}
                    >
                      {sound ? "Enabled" : "Disabled"}
                    </button>
                  </div>
                </section>
              </>
            )}

            {page === "profile" && (
              <section className="dd-panel dd-profile">

                <div className="dd-profile-icon">
                  <UserRound size={40} />
                </div>

                <h2>{doctor.name}</h2>

                <div className="dd-profile-grid">

                  {[
                    ["Email", user?.email],
                    ["Department", doctor.department],
                    ["Qualification", doctor.qualification],
                    ["Experience", `${doctor.experience || 0} years`],
                    ["Room", doctor.room],
                    ["Working Hours", doctor.workingHours],
                    ["Availability", availability],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <small>{label}</small>
                      <strong>
                        {value || "Not specified"}
                      </strong>
                    </div>
                  ))}

                </div>

              </section>
            )}

          </>
        )}

        <footer className="dd-footer">
          QueueLess · Smart Hospital Management System
        </footer>

      </main>

    </div>
  );
}
