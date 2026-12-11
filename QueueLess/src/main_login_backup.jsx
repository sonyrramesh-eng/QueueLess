import Home from "./Home.jsx";

import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import "./index.css";

import App from "./App.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import AdminDashboard from "./AdminDashboard.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

import {
  AuthProvider,
  useAuth,
} from "./AuthContext.jsx";

function PatientDashboard() {
  const { user, logout } = useAuth();
  const [error, setError] = useState("");

  async function handleLogout() {
    try {
      await logout();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <div
        style={{
          background: "#17233c",
          color: "white",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <span>Welcome, {user.name}</span>

        <button
          onClick={handleLogout}
          style={{
            background: "#be123c",
            color: "white",
            padding: "9px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {error && <p role="alert">{error}</p>}

      <App />
    </>
  );
}

function PublicPage({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading QueueLess...</p>;

  if (user) {
    return (
      <Navigate
        to={
          user.role === "admin"
            ? "/admin"
            : "/dashboard"
        }
        replace
      />
    );
  }

  return children;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          <Route
            path="/"
            element={<Home onLogin={() => window.location.assign("/login")} onRegister={() => window.location.assign("/register")} onAdminLogin={() => window.location.assign("/login?role=admin")} />}
          />

          <Route
            path="/login"
            element={
              <PublicPage>
                <Login />
              </PublicPage>
            }
          />

          <Route
            path="/register"
            element={
              <PublicPage>
                <Register />
              </PublicPage>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="patient">
                <PatientDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);

