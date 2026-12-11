
import { useState } from "react";
import { useAuth } from "./AuthContext";
import api from "./api";

export default function BookToken() {
  const { user } = useAuth();

  const [department, setDepartment] = useState("");
  const [visitType, setVisitType] = useState("");
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleBooking(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await api("/tokens/book", {
        method: "POST",
        body: JSON.stringify({
          department,
          visitType,
        }),
      });

      setBooking(data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="booking-page">
      <div className="booking-heading">
        <p className="small-text">
          PATIENT PORTAL / BOOKING
        </p>
        <h1>Book Your Token</h1>
        <p>Choose your department and join the hospital queue.</p>
      </div>

      {booking ? (
        <div className="booking-card success-card">
          <div className="success-icon">✓</div>
          <h2>Booking Successful!</h2>

          <div className="generated-token">
            <p>YOUR TOKEN NUMBER</p>
            <h1>{booking.tokenLabel}</h1>
            <span>Booking Confirmed</span>
          </div>

          <div className="confirmation-details">
            <p><strong>Patient:</strong> {booking.patientName}</p>
            <p><strong>Department:</strong> {booking.department}</p>
            <p><strong>Visit Type:</strong> {booking.visitType}</p>
            <p><strong>Status:</strong> {booking.status}</p>
          </div>

          <p>Open My Queue to track your live position.</p>

          <button
            className="confirm-booking"
            onClick={() => {
              setBooking(null);
              setDepartment("");
              setVisitType("");
            }}
          >
            Book Another Token
          </button>
        </div>
      ) : (
        <div className="booking-card">
          <h2>Appointment Information</h2>

          <form
            className="booking-form"
            onSubmit={handleBooking}
          >
            <label>Patient Name</label>
            <input value={user.name || ""} readOnly />

            <label>Phone Number</label>
            <input value={user.phone || ""} readOnly />

            <label>Select Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            >
              <option value="">Select department</option>
              <option>General Consultation</option>
              <option>Cardiology</option>
              <option>Dermatology</option>
              <option>Orthopaedics</option>
              <option>Neurology</option>
              <option>Pediatrics</option>
            </select>

            <label>Select Visit Type</label>
            <select
              value={visitType}
              onChange={(e) => setVisitType(e.target.value)}
              required
            >
              <option value="">Select visit type</option>
              <option>New Patient</option>
              <option>Follow-up</option>
            </select>

            <div className="booking-note">
              Your booking will be saved to your registered account.
            </div>

            {error && (
              <p role="alert" style={{ color: "red" }}>
                {error}
              </p>
            )}

            <button
              className="confirm-booking"
              disabled={loading}
            >
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
