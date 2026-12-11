
import { useAuth } from "./AuthContext";

export default function Settings() {
  const { user } = useAuth();

  return (
    <div className="booking-page">
      <div className="booking-heading">
        <p className="small-text">PATIENT PORTAL / SETTINGS</p>
        <h1>Account Settings</h1>
        <p>View your registered account information.</p>
      </div>

      <div className="panel">
        <h2>My Profile</h2>

        <div className="confirmation-details">
          <p><strong>Full Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Account Type:</strong> Patient</p>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 20 }}>
        <h2>Account Security</h2>
        <p>Your account is protected by password authentication.</p>
        <p>Profile editing and password changes will be enabled after the corresponding APIs are implemented.</p>
      </div>
    </div>
  );
}

import React from "react";
import "./Home.css";

export default function Home({ onLogin }) {
  const features = [
    {
      icon: "▣",
      title: "Smart Token Booking",
      description:
        "Book your hospital token digitally without standing in long queues.",
    },
    {
      icon: "◷",
      title: "Real-Time Queue Tracking",
      description:
        "Track your queue position and estimated waiting time.",
    },
    {
      icon: "✚",
      title: "Doctor Management",
      description:
        "Access hospital departments and manage your consultations.",
    },
    {
      icon: "▦",
      title: "Appointment Management",
      description:
        "View your appointments and booking history in one place.",
    },
    {
      icon: "♧",
      title: "Smart Notifications",
      description:
        "Stay informed about your hospital visit and queue updates.",
    },
    {
      icon: "✓",
      title: "Hospital Administration",
      description:
        "Manage patient queues, doctors and hospital operations.",
    },
  ];

  return (
    <div className="ql-home">
      <header className="qh-navbar">
        <a className="qh-brand" href="#home">
          <span className="qh-logo">Q</span>
          <span>QueueLess</span>
        </a>

        <nav className="qh-nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About Us</a>
        </nav>

        <button
          className="qh-btn qh-primary"
          onClick={onLogin}
        >
          Sign In →
        </button>
      </header>

      <main>
        <section className="qh-hero" id="home">
          <div className="qh-hero-content">
            <span className="qh-tag">
              ✦ SMART HOSPITAL MANAGEMENT
            </span>

            <h1>
              Less Waiting.
              <br />
              <span>More Caring.</span>
            </h1>

            <p>
              Experience a smarter way to access healthcare.
              Book your hospital token, track your queue
              and manage appointments from one convenient
              platform.
            </p>

            <div className="qh-actions">
              <button
                className="qh-btn qh-primary"
                onClick={onLogin}
              >
                Get Started →
              </button>

              <button
                className="qh-btn qh-outline"
                onClick={onLogin}
              >
                Hospital Admin
              </button>
            </div>

            <div className="qh-benefits">
              <span>✓ Digital booking</span>
              <span>✓ Real-time updates</span>
              <span>✓ Easy access</span>
            </div>
          </div>

          <div className="qh-hero-visual">
            <div className="qh-decoration qh-circle-one" />
            <div className="qh-decoration qh-circle-two" />

            <div className="qh-preview-card">
              <div className="qh-preview-header">
                <div>
                  <small>SMART PATIENT PORTAL</small>
                  <h3>Queue Overview</h3>
                </div>

                <span className="qh-live">
                  ● DEMO
                </span>
              </div>

              <div className="qh-token">
                <small>YOUR TOKEN NUMBER</small>
                <h2>A-024</h2>
                <span>General Medicine</span>
              </div>

              <div className="qh-queue-stats">
                <div>
                  <small>People Ahead</small>
                  <strong>03</strong>
                </div>

                <div>
                  <small>Estimated Wait</small>
                  <strong>12 min</strong>
                </div>
              </div>

              <div className="qh-progress-label">
                <span>Queue Progress</span>
                <strong>75%</strong>
              </div>

              <div className="qh-progress">
                <div />
              </div>

              <div className="qh-confirmation">
                ✓ Your appointment is confirmed
              </div>

              <small className="qh-demo-note">
                Illustrative queue preview
              </small>
            </div>
          </div>
        </section>

        <section className="qh-highlight-strip">
          <div>
            <strong>Real-Time</strong>
            <span>Queue Monitoring</span>
          </div>

          <div>
            <strong>Digital</strong>
            <span>Token Booking</span>
          </div>

          <div>
            <strong>Convenient</strong>
            <span>Patient Experience</span>
          </div>

          <div>
            <strong>Centralized</strong>
            <span>Hospital Management</span>
          </div>
        </section>

        <section className="qh-section" id="features">
          <div className="qh-section-heading">
            <span className="qh-tag">OUR FEATURES</span>

            <h2>
              Everything you need for
              <br />
              <span>smarter healthcare.</span>
            </h2>

            <p>
              Designed to simplify hospital visits for
              patients and healthcare professionals.
            </p>
          </div>

          <div className="qh-feature-grid">
            {features.map((feature, index) => (
              <article
                className="qh-feature-card"
                key={feature.title}
              >
                <div
                  className={`qh-feature-icon qh-icon-${index}`}
                >
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="qh-section qh-how"
          id="how-it-works"
        >
          <div className="qh-section-heading">
            <span className="qh-tag">HOW IT WORKS</span>
            <h2>Your visit in three simple steps.</h2>
            <p>No complicated procedures. Just better care.</p>
          </div>

          <div className="qh-step-grid">
            <article className="qh-step">
              <div className="qh-step-number">01</div>
              <h3>Create an Account</h3>
              <p>
                Register or sign in to access your
                patient dashboard.
              </p>
            </article>

            <article className="qh-step">
              <div className="qh-step-number">02</div>
              <h3>Book Your Token</h3>
              <p>
                Choose your hospital department and
                book a consultation token.
              </p>
            </article>

            <article className="qh-step">
              <div className="qh-step-number">03</div>
              <h3>Track Your Turn</h3>
              <p>
                Monitor your queue position and prepare
                for your consultation.
              </p>
            </article>
          </div>
        </section>

        <section className="qh-section" id="about">
          <div className="qh-about">
            <div className="qh-about-visual">
              <div className="qh-medical-symbol">✚</div>
              <h2>Healthcare made simpler.</h2>
              <span>Patient-focused. Technology-driven.</span>
            </div>

            <div className="qh-about-content">
              <span className="qh-tag">ABOUT QUEUELESS</span>

              <h2>
                Transforming the hospital experience.
              </h2>

              <p>
                QueueLess is a smart hospital queue
                management system designed to reduce
                unnecessary waiting and simplify patient
                appointments.
              </p>

              <p>
                Our platform connects patients and
                hospital administrators through a
                centralized digital system.
              </p>

              <button
                className="qh-btn qh-primary"
                onClick={onLogin}
              >
                Explore QueueLess →
              </button>
            </div>
          </div>
        </section>

        <section className="qh-cta">
          <span>YOUR TIME MATTERS</span>
          <h2>Better healthcare starts here.</h2>

          <p>
            Spend less time waiting and more time
            focusing on your health.
          </p>

          <button
            className="qh-btn qh-white"
            onClick={onLogin}
          >
            Get Started Today →
          </button>
        </section>
      </main>

      <footer className="qh-footer">
        <div className="qh-footer-top">
          <div>
            <a className="qh-brand" href="#home">
              <span className="qh-logo">Q</span>
              QueueLess
            </a>

            <p>
              Smart Hospital Management System.
              <br />
              Simplifying healthcare, one visit at a time.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
          </div>

          <div>
            <h4>Access Portal</h4>
            <button onClick={onLogin}>Patient Login</button>
            <button onClick={onLogin}>Hospital Admin</button>
            <button onClick={onLogin}>Create Account</button>
          </div>
        </div>

        <div className="qh-footer-bottom">
          © {new Date().getFullYear()} QueueLess.
          All rights reserved.
        </div>
      </footer>
    </div>
  );
}
