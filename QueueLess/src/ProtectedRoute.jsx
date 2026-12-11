
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p>Loading QueueLess...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const dashboards = {
    patient: "/dashboard",
    admin: "/admin",
    doctor: "/doctor",
  };

  if (!dashboards[user.role]) {
    return <p>Unauthorized account.</p>;
  }

  if (role && user.role !== role) {
    return (
      <Navigate
        to={dashboards[user.role]}
        replace
      />
    );
  }

  return children;
}
