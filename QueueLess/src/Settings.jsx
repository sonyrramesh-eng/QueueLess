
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


