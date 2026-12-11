
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./Auth.css";

export default function Login() {
  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const user = await login(email, password, role);

      navigate(
        user.role === "admin" ? "/admin" : "/dashboard",
        { replace: true }
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ql-auth-page">
      <div className="ql-auth-card">

        <div className="ql-auth-logo">Q</div>
        <h1>QueueLess</h1>
        <p>Smart Hospital Management System</p>

        <div className="ql-role-tabs">
          <button
            type="button"
            className={role === "patient" ? "selected" : ""}
            onClick={() => {
              setRole("patient");
              setError("");
            }}
          >
            Patient
          </button>

          <button
            type="button"
            className={role === "admin" ? "selected" : ""}
            onClick={() => {
              setRole("admin");
              setError("");
            }}
          >
            Hospital Admin
          </button>
        </div>

        <h2>
          {role === "admin"
            ? "Administrator Login"
            : "Welcome Back"}
        </h2>

        {error && (
          <div className="ql-auth-error">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button
            className="ql-auth-submit"
            disabled={busy}
          >
            {busy ? "Signing in..." : "Login"}
          </button>
        </form>

        {role === "patient" && (
          <p className="ql-auth-footer">
            New patient?{" "}
            <Link to="/register">Create Account</Link>
          </p>
        )}

        <div className="ql-auth-note">
          Secure Hospital Queue Management
        </div>

      </div>
    </div>
  );
}
