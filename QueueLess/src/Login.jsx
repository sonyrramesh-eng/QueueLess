
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./Auth.css";

function Icon({ name, size = 22 }) {
  const icons = {
    heart: (
      <>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
        <path d="M3 12h5l2-4 3 8 2-4h6" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
      </>
    ),
    hospital: (
      <>
        <rect x="4" y="3" width="16" height="19" rx="2" />
        <path d="M12 6v6M9 9h6M8 22v-6h8v6" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="12" rx="3" />
        <path d="M8 10V6a4 4 0 0 1 8 0v4M12 15v3" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    eyeOff: (
      <>
        <path d="M3 3l18 18M10 5a10 10 0 0 1 12 7 15 15 0 0 1-3 4M6 6a15 15 0 0 0-4 6s4 7 10 7a10 10 0 0 0 4-1" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M8 3v4M16 3v4M3 10h18M8 15h3m3 0h3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    check: <path d="m5 12 4 4L19 6" />
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function HealthcareVisual() {
  return (
    <div className="qlp-visual">
      <svg
        viewBox="0 0 520 300"
        className="qlp-art"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="building" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#b9dedc" />
          </linearGradient>
        </defs>

        <circle cx="260" cy="150" r="142" fill="#ffffff08" />
        <circle
          cx="260"
          cy="150"
          r="135"
          fill="none"
          stroke="#ffffff18"
          strokeDasharray="5 8"
        />

        <ellipse
          cx="260"
          cy="270"
          rx="200"
          ry="15"
          fill="#061c2d"
          opacity=".45"
        />

        <rect
          x="95"
          y="122"
          width="330"
          height="145"
          rx="8"
          fill="#a4cfce"
        />

        <rect
          x="180"
          y="53"
          width="160"
          height="214"
          rx="10"
          fill="url(#building)"
        />

        <rect
          x="168"
          y="43"
          width="184"
          height="18"
          rx="5"
          fill="#5cbbb7"
        />

        <rect
          x="228"
          y="72"
          width="64"
          height="57"
          rx="12"
          fill="#087f8c"
        />

        <path
          d="M260 85v31m-15-15h30"
          stroke="#ffffff"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x={110 + i * 22}
              y="145"
              width="16"
              height="30"
              rx="3"
              fill="#367c8b"
            />
            <rect
              x={110 + i * 22}
              y="190"
              width="16"
              height="30"
              rx="3"
              fill="#367c8b"
            />
            <rect
              x={355 + i * 22}
              y="145"
              width="16"
              height="30"
              rx="3"
              fill="#367c8b"
            />
            <rect
              x={355 + i * 22}
              y="190"
              width="16"
              height="30"
              rx="3"
              fill="#367c8b"
            />
          </g>
        ))}

        <rect x="200" y="147" width="45" height="34" rx="4" fill="#367c8b" />
        <rect x="275" y="147" width="45" height="34" rx="4" fill="#367c8b" />

        <rect x="216" y="205" width="88" height="62" rx="5" fill="#184b60" />
        <path d="M260 205v62" stroke="#d2efec" strokeWidth="3" />

        <rect x="205" y="194" width="110" height="14" rx="5" fill="#5cbbb7" />

        <rect x="67" y="225" width="8" height="42" rx="3" fill="#a4c7b9" />
        <circle cx="71" cy="215" r="26" fill="#4d9f8d" />
        <circle cx="59" cy="229" r="17" fill="#6cbaa4" />

        <rect x="445" y="225" width="8" height="42" rx="3" fill="#a4c7b9" />
        <circle cx="449" cy="215" r="26" fill="#4d9f8d" />
        <circle cx="460" cy="229" r="17" fill="#6cbaa4" />
      </svg>

      <div className="qlp-float qlp-float-left">
        <span className="qlp-float-icon">
          <Icon name="calendar" />
        </span>
        <div>
          <strong>Digital booking</strong>
          <small>Plan your visit</small>
        </div>
      </div>

      <div className="qlp-float qlp-float-right">
        <span className="qlp-float-icon">
          <Icon name="clock" />
        </span>
        <div>
          <strong>Live queue</strong>
          <small>Track your turn</small>
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  function changeRole(nextRole) {
    setRole(nextRole);
    setError("");
    setPassword("");
    setShowPassword(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const user = await login(email.trim(), password, role);

      navigate(
        user.role === "doctor" ? "/doctor" : user.role === "admin" ? "/admin" : "/dashboard",
        { replace: true }
      );
    } catch (err) {
      setError(err.message || "Unable to sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="qlp-page">

      <header className="qlp-header">
        <div className="qlp-brand">
          <div className="qlp-logo">
            <Icon name="heart" size={28} />
          </div>

          <div>
            <strong>Queue<span>Less</span></strong>
            <small>SMART HOSPITAL MANAGEMENT</small>
          </div>
        </div>

        <div className="qlp-header-note">
          <Icon name="shield" size={18} />
          Patient & Hospital Portal
        </div>
      </header>

      <main className="qlp-main">

        <section className="qlp-hero">

          <div className="qlp-hero-content">

            <div className="qlp-badge">
              <span />
              SMARTER HEALTHCARE STARTS HERE
            </div>

            <h1>
              Better care.<br />
              Less waiting.<br />
              <span>More convenience.</span>
            </h1>

            <p className="qlp-description">
              Experience a simpler way to access healthcare.
              Book consultation tokens, track your queue and
              manage your hospital visits in one place.
            </p>

            <HealthcareVisual />

            <div className="qlp-features">

              <div className="qlp-feature">
                <span><Icon name="calendar" /></span>
                <div>
                  <strong>Online booking</strong>
                  <small>Book your hospital token</small>
                </div>
              </div>

              <div className="qlp-feature">
                <span><Icon name="clock" /></span>
                <div>
                  <strong>Real-time tracking</strong>
                  <small>Know your queue position</small>
                </div>
              </div>

              <div className="qlp-feature">
                <span><Icon name="hospital" /></span>
                <div>
                  <strong>Connected healthcare</strong>
                  <small>Patients and hospitals</small>
                </div>
              </div>

            </div>
          </div>
        </section>

        <section className="qlp-login-section">

          <div className="qlp-login-card">

            <div className="qlp-login-icon">
              <Icon
                name={role === "admin" ? "hospital" : "user"}
                size={30}
              />
            </div>

            <span className="qlp-login-kicker">
              YOUR HEALTHCARE PORTAL
            </span>

            <h2>
              {role === "admin"
                ? "Administrator login" : role === "doctor" ? "Doctor login"
                : "Welcome back"}
            </h2>

            <p className="qlp-login-subtitle">
              {role === "admin"
                ? "Sign in to manage your hospital operations." : role === "doctor" ? "Sign in to manage patient consultations."
                : "Sign in to manage your healthcare journey."}
            </p>

            <div className="qlp-role-tabs">
<button type="button"
disabled={busy}
aria-pressed={role === "doctor"}
className={role === "doctor" ? "active" : ""}
onClick={() => changeRole("doctor")}>
<Icon name="heart" size={19} />
Doctor
</button>

              <button
                type="button"
                disabled={busy}
                aria-pressed={role === "patient"}
                className={role === "patient" ? "active" : ""}
                onClick={() => changeRole("patient")}
              >
                <Icon name="user" size={19} />
                Patient
              </button>

              <button
                type="button"
                disabled={busy}
                aria-pressed={role === "admin"}
                className={role === "admin" ? "active" : ""}
                onClick={() => changeRole("admin")}
              >
                <Icon name="hospital" size={19} />
                Hospital Admin
              </button>

            </div>

            {error && (
              <div className="qlp-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <label htmlFor="qlp-email">
                Email address
              </label>

              <div className="qlp-input-wrap">
                <Icon name="mail" size={20} />

                <input
                  id="qlp-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  disabled={busy}
                  required
                />
              </div>

              <label htmlFor="qlp-password">
                Password
              </label>

              <div className="qlp-input-wrap">
                <Icon name="lock" size={20} />

                <input
                  id="qlp-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  disabled={busy}
                  required
                />

                <button
                  type="button"
                  className="qlp-password-toggle"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <Icon
                    name={showPassword ? "eyeOff" : "eye"}
                    size={20}
                  />
                </button>

              </div>

              <button
                type="submit"
                className="qlp-submit"
                disabled={busy}
              >
                {busy ? (
                  <>
                    <span className="qlp-spinner" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <Icon name="arrow" size={20} />
                  </>
                )}
              </button>

            </form>

            {role === "patient" && (
              <div className="qlp-register">
                <span>New to QueueLess?</span>
                <Link to="/register">
                  Create an account
                  <Icon name="arrow" size={15} />
                </Link>
              </div>
            )}

            {role === "admin" && (
              <div className="qlp-admin-info">
                <Icon name="shield" size={19} />
                Administrator access is restricted to
                authorized hospital personnel.
              </div>
            )}

            <div className="qlp-security">
              <Icon name="lock" size={15} />
              Authenticated account access
            </div>

          </div>
        </section>

      </main>

      <footer className="qlp-footer">
        <span>
          Â© {new Date().getFullYear()} QueueLess.
          All rights reserved.
        </span>

        <span>Smart Hospital Queue Management System</span>
      </footer>

    </div>
  );
}

