Copy-Item src\Home.jsx src\Home_backup.jsx

@'
import React from "react";
import "./Home.css";

export default function Home({
  onLogin,
  onRegister,
  onAdminLogin
}) {
  return (
    <div className="qh-home">
      <header className="qh-nav">
        <div className="qh-brand">
          <span className="qh-logo">Q</span>
          QueueLess
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About Us</a>
        </nav>

        <button onClick={onLogin}>Sign In</button>
      </header>

      <section className="qh-hero" id="home">
        <div className="qh-content">
          <span className="qh-tag">
            SMART HOSPITAL MANAGEMENT
          </span>

          <h1>
            Less Waiting.<br />
            <span>More Caring.</span>
          </h1>

          <p>
            Book your hospital token, track your queue
            in real time and manage your appointments
            from one convenient platform.
          </p>

          <div className="qh-actions">
            <button onClick={onRegister}>
              Get Started
            </button>

            <button
              className="qh-outline"
              onClick={onAdminLogin}
            >
              Hospital Admin
            </button>
          </div>

          <p className="qh-benefits">
            Digital Booking | Real-Time Tracking
          </p>
        </div>

        <div className="qh-card">
          <div className="qh-card-header">
            <h2>Queue Overview</h2>
            <span>DEMO</span>
          </div>

          <div className="qh-token">
            <p>YOUR TOKEN NUMBER</p>
            <h2>A-024</h2>
            <p>General Medicine</p>
          </div>

          <div className="qh-stats">
            <div>
              <p>People Ahead</p>
              <h2>03</h2>
            </div>
            <div>
              <p>Estimated Wait</p>
              <h2>12 min</h2>
            </div>
          </div>

          <p>Queue Progress - 75%</p>

          <div className="qh-progress">
            <div />
          </div>

          <div className="qh-success">
            Illustrative appointment preview
          </div>
        </div>
      </section>

      <section className="qh-features" id="features">
        <h2>Smarter Healthcare Starts Here</h2>
        <p>Everything you need for a seamless hospital visit.</p>

        <div className="qh-grid">
          {[
            ["01", "Smart Token Booking",
             "Book hospital tokens digitally."],
            ["02", "Live Queue Tracking",
             "Monitor your queue position in real time."],
            ["03", "Appointment Management",
             "Manage appointments and booking history."],
            ["04", "Doctor Management",
             "Access hospital departments."],
            ["05", "Notifications",
             "Stay informed about your hospital visit."],
            ["06", "Admin Portal",
             "Manage hospital operations efficiently."]
          ].map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="qh-about" id="about">
        <h2>Healthcare Made Simpler.</h2>
        <p>
          QueueLess connects patients and hospital
          administrators through a centralized digital
          queue management system.
        </p>
        <button onClick={onRegister}>
          Create Your Account
        </button>
      </section>

      <footer className="qh-footer">
        <strong>QueueLess</strong>
        <p>Smart Hospital Management System</p>
        <p>Copyright {new Date().getFullYear()} QueueLess.</p>
      </footer>
    </div>
  );
}
'@ | Set-Content src\Home.jsx -Encoding UTF8