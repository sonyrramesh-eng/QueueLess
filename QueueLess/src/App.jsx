import FullQueue from "./FullQueue";

import { useEffect, useState } from "react";
import "./App.css";

import BookToken from "./BookToken";
import MyQueue from "./MyQueue";
import History from "./History";
import AppointmentDetails from "./AppointmentDetails";
import Settings from "./Settings";
import HelpSupport from "./HelpSupport";
import Notifications from "./Notifications";

import { useAuth } from "./AuthContext";
import api from "./api";

function App() {
  const { user } = useAuth();

  const [page, setPage] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(true);
  const [generalOpen, setGeneralOpen] = useState(true);

  const [booking, setBooking] = useState(null);
  const [peopleAhead, setPeopleAhead] = useState(0);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // LOAD ACTUAL DASHBOARD DATA
  useEffect(() => {
    if (page !== "dashboard") return;

    let active = true;
    let busy = false;

    async function loadDashboard() {
      if (busy) return;
      busy = true;

      try {
        const data = await api("/tokens/my");

        const today = new Date().toLocaleDateString(
          "en-CA",
          { timeZone: "Asia/Kolkata" }
        );

        const currentBooking = data.tokens.find(
          (token) =>
            ["Waiting", "Serving"].includes(token.status) &&
            new Date(token.bookingDate).toLocaleDateString(
              "en-CA",
              { timeZone: "Asia/Kolkata" }
            ) === today
        );

        if (!active) return;

        if (!currentBooking) {
          setBooking(null);
          setPeopleAhead(0);
          setProgress(0);
          setError("");
          return;
        }

        const queueData = await api(
          `/tokens/queue?department=${encodeURIComponent(
            currentBooking.department
          )}`
        );

        if (!active) return;

        const queue = queueData.queue;

        const ahead =
          currentBooking.status === "Serving"
            ? 0
            : queue.filter(
                (token) =>
                  token.tokenNumber <
                    currentBooking.tokenNumber &&
                  ["Waiting", "Serving"].includes(
                    token.status
                  )
              ).length;

        const completedBefore = queue.filter(
          (token) =>
            token.tokenNumber <
              currentBooking.tokenNumber &&
            token.status === "Completed"
        ).length;

        const queueProgress =
          currentBooking.status === "Serving"
            ? 100
            : Math.round(
                (completedBefore /
                  (completedBefore + ahead + 1)) *
                  100
              );

        setBooking(currentBooking);
        setPeopleAhead(ahead);
        setProgress(queueProgress);
        setError("");
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        busy = false;
        if (active) setLoading(false);
      }
    }

    setLoading(true);
    loadDashboard();

    const timer = setInterval(loadDashboard, 5000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [page, user?.id]);

  // PAGE NAVIGATION
  function navigateTo(nextPage) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  const mainMenu = [
    {
      id: "dashboard",
      icon: "⌂",
      label: "Dashboard",
    },
    {
      id: "book",
      icon: "▣",
      label: "Book a Token",
    },
    {
      id: "queue",
      icon: "◷",
      label: "My Queue",
    },
    {
      id: "fullqueue",
      icon: "☷",
      label: "Full Queue",
    },
    {
      id: "appointment",
      icon: "▦",
      label: "Appointment Details",
    },
    {
      id: "history",
      icon: "▤",
      label: "History",
    },
  ];

  const generalMenu = [
    {
      id: "settings",
      icon: "⚙",
      label: "Settings",
    },
    {
      id: "notifications",
      icon: "♧",
      label: "Notifications",
    },
    {
      id: "support",
      icon: "?",
      label: "Help & Support",
    },
  ];

  function renderNavigation(items) {
    return items.map((item) => (
      <button
        type="button"
        key={item.id}
        className={
          "ql-nav-button " +
          (page === item.id ? "active" : "")
        }
        onClick={() => navigateTo(item.id)}
      >
        <span className="ql-nav-icon">
          {item.icon}
        </span>

        <span>{item.label}</span>
      </button>
    ));
  }

  return (
    <div className="app ql-patient-app">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">Q</div>
          <h2>QueueLess</h2>
        </div>

        {/* EXPANDABLE MENU */}

        <button
          type="button"
          className="menu-label sidebar-toggle"
          aria-expanded={menuOpen}
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
        >
          <span>MENU</span>
          <span>{menuOpen ? "▾" : "▸"}</span>
        </button>

        {menuOpen && (
          <nav className="ql-sidebar-nav">
            {renderNavigation(mainMenu)}
          </nav>
        )}

        {/* EXPANDABLE GENERAL */}

        <button
          type="button"
          className="menu-label sidebar-toggle"
          aria-expanded={generalOpen}
          onClick={() =>
            setGeneralOpen((previous) => !previous)
          }
        >
          <span>GENERAL</span>
          <span>{generalOpen ? "▾" : "▸"}</span>
        </button>

        {generalOpen && (
          <nav className="ql-sidebar-nav">
            {renderNavigation(generalMenu)}
          </nav>
        )}

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content ql-main-content">

        {/* DASHBOARD */}

        {page === "dashboard" && (
          <>

            <header className="ql-dashboard-header">

              <div>
                <p className="small-text">
                  PATIENT PORTAL
                </p>

                <h1>Dashboard</h1>
              </div>

              <div className="ql-header-actions">

                <button
                  type="button"
                  className="ql-notification-button"
                  aria-label="Notifications"
                  onClick={() =>
                    navigateTo("notifications")
                  }
                >
                  🔔
                </button>

                <button
                  type="button"
                  className="ql-profile-button"
                  onClick={() =>
                    navigateTo("settings")
                  }
                >
                  <div className="avatar">
                    {user?.name
                      ?.charAt(0)
                      .toUpperCase() || "U"}
                  </div>

                  <strong>
                    {user?.name || "Patient"}
                  </strong>
                </button>

              </div>
            </header>

            {/* WELCOME BANNER */}

            <section className="ql-welcome-banner">

              <div>
                <p>SMART QUEUE MANAGEMENT</p>

                <h1>Welcome to QueueLess 👋</h1>

                <span>
                  Skip the long waiting lines.
                  Book your token and track your
                  turn in real time.
                </span>

                <button
                  type="button"
                  onClick={() => navigateTo("book")}
                >
                  + Book New Token
                </button>
              </div>

              <div className="ql-hospital-icon">
                🏥
              </div>

            </section>

            {error && (
              <div className="ql-dashboard-error">
                Unable to refresh dashboard: {error}
              </div>
            )}

            {loading ? (
              <div className="panel">
                Loading dashboard...
              </div>
            ) : (
              <>

                {/* STATISTICS CARDS */}

                <section className="ql-stat-grid">

                  <div className="ql-stat-card">
                    <div className="ql-stat-top">
                      <span>My Active Token</span>
                      <span className="ql-stat-icon purple">
                        ▣
                      </span>
                    </div>

                    <h2>
                      {booking?.tokenLabel || "—"}
                    </h2>

                    <p>
                      {booking?.department ||
                        "No active booking"}
                    </p>
                  </div>

                  <div className="ql-stat-card">
                    <div className="ql-stat-top">
                      <span>People Ahead</span>
                      <span className="ql-stat-icon orange">
                        ♙
                      </span>
                    </div>

                    <h2>
                      {booking ? peopleAhead : "—"}
                    </h2>

                    <p>Patients in your queue</p>
                  </div>

                  <div className="ql-stat-card">
                    <div className="ql-stat-top">
                      <span>Estimated Wait</span>
                      <span className="ql-stat-icon green">
                        ◷
                      </span>
                    </div>

                    <h2>
                      {booking
                        ? `${peopleAhead * 4} min`
                        : "—"}
                    </h2>

                    <p>Estimated waiting time</p>
                  </div>

                  <div className="ql-stat-card">
                    <div className="ql-stat-top">
                      <span>Queue Status</span>
                      <span className="ql-stat-icon blue">
                        ✓
                      </span>
                    </div>

                    <h2 className="ql-status-text">
                      {booking?.status || "Not booked"}
                    </h2>

                    <p>
                      {booking
                        ? "Your token is confirmed"
                        : "Book a token to get started"}
                    </p>
                  </div>

                </section>

                {/* QUEUE AND APPOINTMENT */}

                <section className="ql-dashboard-grid">

                  {/* LIVE QUEUE TRACKER */}

                  <div className="ql-dashboard-panel">

                    <div className="ql-panel-heading">
                      <div>
                        <h2>Live Queue Tracker</h2>
                        <p>
                          Track your current token progress
                        </p>
                      </div>

                      <span className="ql-live-badge">
                        {error
                          ? "OFFLINE"
                          : "● LIVE"}
                      </span>
                    </div>

                    <div className="ql-token-box">
                      <p>YOUR TOKEN NUMBER</p>

                      <h1>
                        {booking?.tokenLabel || "—"}
                      </h1>

                      <span>
                        {booking?.status ||
                          "No active token"}
                      </span>
                    </div>

                    <div className="ql-queue-details">

                      <div>
                        <p>Department</p>
                        <strong>
                          {booking?.department || "—"}
                        </strong>
                      </div>

                      <div>
                        <p>People Ahead</p>
                        <strong>
                          {booking
                            ? `${peopleAhead} patients`
                            : "—"}
                        </strong>
                      </div>

                    </div>

                    <div className="ql-progress-heading">
                      <span>Queue Progress</span>
                      <strong>{progress}%</strong>
                    </div>

                    <div className="ql-progress-bar">
                      <div
                        style={{
                          width: `${progress}%`,
                        }}
                      />
                    </div>

                    <button
                      type="button"
                      className="ql-secondary-button"
                      onClick={() =>
                        navigateTo("fullqueue")
                      }
                    >
                      View Full Queue →
                    </button>

                  </div>

                  {/* APPOINTMENT DETAILS */}

                  <div className="ql-dashboard-panel">

                    <div className="ql-panel-heading">
                      <div>
                        <h2>My Appointment</h2>
                        <p>Current booking details</p>
                      </div>

                      <span>▦</span>
                    </div>

                    {booking ? (
                      <>

                        <div className="ql-appointment-box">
                          <span>✚</span>

                          <div>
                            <h3>
                              {booking.department}
                            </h3>
                            <p>
                              {booking.visitType}
                            </p>
                          </div>
                        </div>

                        <div className="ql-appointment-info">

                          <div>
                            <p>Patient</p>
                            <strong>
                              {booking.patientName}
                            </strong>
                          </div>

                          <div>
                            <p>Date</p>
                            <strong>
                              {new Date(
                                booking.bookingDate
                              ).toLocaleDateString(
                                "en-IN"
                              )}
                            </strong>
                          </div>

                          <div>
                            <p>Booking Time</p>
                            <strong>
                              {new Date(
                                booking.bookingDate
                              ).toLocaleTimeString(
                                "en-IN",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </strong>
                          </div>

                          <div>
                            <p>Status</p>
                            <strong>
                              {booking.status}
                            </strong>
                          </div>

                        </div>

                        <div className="ql-info-note">
                          Please be ready when your
                          token is approaching.
                        </div>

                      </>
                    ) : (
                      <div className="ql-empty-appointment">
                        <span>📅</span>
                        <h3>No active appointment</h3>
                        <p>
                          Book a token to view your
                          appointment information.
                        </p>

                        <button
                          type="button"
                          className="ql-primary-button"
                          onClick={() =>
                            navigateTo("book")
                          }
                        >
                          Book a Token
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      className="ql-secondary-button"
                      onClick={() =>
                        navigateTo("appointment")
                      }
                    >
                      Appointment Details →
                    </button>

                  </div>

                </section>

                {/* QUICK ACTIONS */}

                <section className="ql-dashboard-panel">

                  <h2>Quick Actions</h2>

                  <div className="ql-quick-actions">

                    <button
                      onClick={() => navigateTo("book")}
                    >
                      ▣ Book New Token
                    </button>

                    <button
                      onClick={() =>
                        navigateTo("fullqueue")
                      }
                    >
                      ☷ View Full Queue
                    </button>

                    <button
                      onClick={() =>
                        navigateTo("history")
                      }
                    >
                      ▤ Booking History
                    </button>

                    <button
                      onClick={() =>
                        navigateTo("support")
                      }
                    >
                      ? Help & Support
                    </button>

                  </div>

                </section>

                <p className="ql-dashboard-footer">
                  QueueLess — Smart Hospital Management
                  System
                </p>

              </>
            )}

          </>
        )}

        {/* BOOK TOKEN PAGE */}

        {page === "book" && <BookToken />}

        {/* MY QUEUE PAGE */}

        {page === "queue" && <MyQueue />}

        {/* FULL QUEUE PAGE */}

        {page === "fullqueue" && <FullQueue />}

        {/* APPOINTMENT PAGE */}

        {page === "appointment" && (
          <AppointmentDetails />
        )}

        {/* HISTORY PAGE */}

        {page === "history" && <History />}

        {/* SETTINGS PAGE */}

        {page === "settings" && <Settings />}

        {/* NOTIFICATIONS PAGE */}

        {page === "notifications" && (
          <Notifications />
        )}

        {/* HELP AND SUPPORT PAGE */}

        {page === "support" && <HelpSupport />}

      </main>

    </div>
  );
}

export default App;

