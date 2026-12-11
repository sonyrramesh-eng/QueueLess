import DoctorDashboard from "./DoctorDashboard.jsx";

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

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#f5f8fa",
          color: "#087f8c",
          fontFamily: "Segoe UI, sans-serif",
          fontWeight: 600,
        }}
      >
        Loading QueueLess...
      </div>
    );
  }

  if (user) {
    return (
      <Navigate
        to={
          user.role === "doctor" ? "/doctor" : user.role === "admin"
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
path="/doctor"
element={
  <ProtectedRoute role="doctor">
    <DoctorDashboard />
  </ProtectedRoute>
}
/>

          <Route
            path="/"
            element={
              <PublicPage>
                <Login />
              </PublicPage>
            }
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

