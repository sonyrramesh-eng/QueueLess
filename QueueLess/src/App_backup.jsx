
import { useState } from "react";
import "./App.css";
import BookToken from "./BookToken";
import MyQueue from "./MyQueue";
import History from "./History";
function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">Q</div>
          <h2>QueueLess</h2>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          <a
            href="#"
            className={page === "dashboard" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setPage("dashboard");
            }}
          >
            ⌂ &nbsp; Dashboard
          </a>

          <a
            href="#"
            className={page === "booking" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setPage("booking");
            }}
          >
            ▣ &nbsp; Book a Token
          </a>

          <a
         href="#"
         className={page === "queue" ? "active" : ""}
         onClick={(e) => {
         e.preventDefault();
           setPage("queue");
         }}
> 
  ◷ &nbsp; My Queue
</a>

         <a
  href="#"
  className={page === "history" ? "active" : ""}
  onClick={(e) => {
    e.preventDefault();
    setPage("history");
  }}
>
  ▤ &nbsp; History
</a>
        </nav>

        <p className="menu-label">GENERAL</p>

        <nav>
          <a href="#" onClick={(e) => e.preventDefault()}>
            ⚙ &nbsp; Settings
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            ? &nbsp; Help & Support
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="avatar">U</div>
          <div>
            <strong>User</strong>
            <p>Patient Account</p>
          </div>
        </div>
      </aside>

      <main className="main">
        
          {page === "dashboard" ? (
          <>
            <header className="topbar">
              <div>
                <p className="small-text">PATIENT PORTAL</p>
                <h1>Dashboard</h1>
              </div>

              <div className="profile">
                <span className="notification">♧</span>
                <div className="avatar">U</div>
                <span>User</span>
              </div>
            </header>

            <section className="welcome">
              <div>
                <p className="welcome-tag">SMART QUEUE MANAGEMENT</p>
                <h2>Welcome to QueueLess 👋</h2>
                <p>
                  Skip the long waiting lines. Book your token and track
                  your turn in real time.
                </p>

                <button
                  className="book-btn"
                  onClick={() => setPage("booking")}
                >
                  + Book New Token
                </button>
              </div>

              <div className="welcome-icon">🏥</div>
            </section>

            <section className="stats">
              <div className="stat-card">
                <div className="stat-top">
                  <span>My Active Token</span>
                  <span className="stat-icon purple">▣</span>
                </div>
                <h2>A-042</h2>
                <p className="stat-note">General Consultation</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>People Ahead</span>
                  <span className="stat-icon orange">♙</span>
                </div>
                <h2>5 <small>people</small></h2>
                <p className="stat-note">In your current queue</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Estimated Wait</span>
                  <span className="stat-icon green">◷</span>
                </div>
                <h2>20 <small>min</small></h2>
                <p className="stat-note">Estimated waiting time</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Queue Status</span>
                  <span className="stat-icon blue">✓</span>
                </div>
                <h2 className="status-text">Active</h2>
                <p className="stat-note">Your token is confirmed</p>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel queue-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Live Queue Tracker</h3>
                    <p>Track your current token progress</p>
                  </div>
                  <span className="live">
                    <span></span> LIVE
                  </span>
                </div>

                <div className="token-box">
                  <p>YOUR TOKEN NUMBER</p>
                  <h2>A-042</h2>
                  <span className="token-status">● Confirmed</span>
                </div>

                <div className="queue-details">
                  <div>
                    <span>Counter</span>
                    <strong>Counter 3</strong>
                  </div>
                  <div>
                    <span>Department</span>
                    <strong>General</strong>
                  </div>
                  <div>
                    <span>People ahead</span>
                    <strong>5 patients</strong>
                  </div>
                </div>

                <div className="progress-section">
                  <div className="progress-label">
                    <span>Queue Progress</span>
                    <strong>60%</strong>
                  </div>

                  <div className="progress-bar">
                    <div className="progress-fill"></div>
                  </div>
                </div>

                <button className="secondary-btn">
                  View Full Queue →
                </button>
              </div>

              <div className="panel appointment-panel">
                <div className="panel-heading">
                  <div>
                    <h3>My Appointment</h3>
                    <p>Current booking details</p>
                  </div>
                  <span className="calendar-icon">▦</span>
                </div>

                <div className="appointment-info">
                  <div className="doctor-icon">✚</div>
                  <div>
                    <strong>General Consultation</strong>
                    <p>City Care Hospital</p>
                  </div>
                </div>

                <div className="appointment-row">
                  <div>
                    <span>Date</span>
                    <strong>29 November 2026</strong>
                  </div>
                  <div>
                    <span>Time</span>
                    <strong>10:30 AM</strong>
                  </div>
                </div>

                <div className="appointment-row">
                  <div>
                    <span>Location</span>
                    <strong>Block A, Counter 3</strong>
                  </div>
                </div>

                <div className="notice">
                  <span>ℹ</span>
                  <p>Please be ready when your token is approaching.</p>
                </div>

                <button className="secondary-btn">
                  Appointment Details →
                </button>
              </div>
            </section>

            <section className="panel bottom-panel">
              <div className="panel-heading">
                <div>
                  <h3>Quick Actions</h3>
                  <p>Manage your hospital visit</p>
                </div>
              </div>

              <div className="quick-actions">
                <button
                  className="action-card"
                  onClick={() => setPage("booking")}
                >
                  <span className="action-icon purple">＋</span>
                  <strong>Book a Token</strong>
                  <span>Get a new queue number</span>
                </button>

                <button className="action-card" onClick={() => setPage("queue")}>
                  <span className="action-icon green">◷</span>
                  <strong>Track Queue</strong>
                  <span>Check your live position</span>
                </button>

                <button className="action-card" onClick={() => setPage("history")}>
                  <span className="action-icon orange">▤</span>
                  <strong>History</strong>
                  <span>View previous visits</span>
                </button>
              </div>
            </section>

            <footer>
              QueueLess © 2026 · Smart Queue Management
            </footer>
          </>
          ) : page === "booking" ? (
            <BookToken />
          ) : page === "queue" ? (
            <MyQueue />
          ) : (
            <History />
          )}
      </main>
    </div>
  );
}

export default App;
