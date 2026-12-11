
import { useEffect, useState } from "react";
import api from "./api";

export default function AppointmentDetails() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [cancelling, setCancelling] = useState("");

  async function loadAppointments() {
    try {
      const data = await api("/tokens/my");

      setBookings(
        data.tokens.filter((token) =>
          ["Waiting", "Serving"].includes(token.status)
        )
      );

      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  async function cancelAppointment(id) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    setCancelling(id);
    setError("");
    setMessage("");

    try {
      await api(`/tokens/${id}/cancel`, {
        method: "PATCH",
      });

      setMessage("Appointment cancelled successfully.");
      await loadAppointments();
    } catch (err) {
      setError(err.message);
    } finally {
      setCancelling("");
    }
  }

  return (
    <div className="booking-page">
      <div className="booking-heading">
        <p className="small-text">
          PATIENT PORTAL / APPOINTMENTS
        </p>

        <h1>My Appointments</h1>

        <p>
          View and manage your current appointments.
        </p>
      </div>

      {message && (
        <div className="ql-success-message">
          {message}
        </div>
      )}

      {error && (
        <div className="ql-dashboard-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="panel">
          Loading appointments...
        </div>
      ) : bookings.length === 0 ? (
        <div className="panel ql-empty-state">
          <div className="ql-empty-icon">▦</div>
          <h2>No Active Appointments</h2>
          <p>
            Book a token to schedule your hospital visit.
          </p>
        </div>
      ) : (
        bookings.map((booking) => (
          <div
            className="panel"
            key={booking._id}
            style={{ marginBottom: 24 }}
          >
            <div className="ql-panel-heading">
              <div>
                <h2>{booking.department}</h2>
                <p>Current Appointment</p>
              </div>

              <span
                className={`ql-status-pill ${booking.status.toLowerCase()}`}
              >
                {booking.status}
              </span>
            </div>

            <div className="ql-token-box">
              <p>APPOINTMENT TOKEN</p>
              <h1>{booking.tokenLabel}</h1>
            </div>

            <div className="ql-detail-list">
              <div>
                <span>Patient Name</span>
                <strong>{booking.patientName}</strong>
              </div>

              <div>
                <span>Phone Number</span>
                <strong>{booking.phoneNumber}</strong>
              </div>

              <div>
                <span>Department</span>
                <strong>{booking.department}</strong>
              </div>

              <div>
                <span>Visit Type</span>
                <strong>{booking.visitType}</strong>
              </div>

              <div>
                <span>Booking Date</span>
                <strong>
                  {new Date(
                    booking.bookingDate
                  ).toLocaleDateString("en-IN")}
                </strong>
              </div>

              <div>
                <span>Booking Time</span>
                <strong>
                  {new Date(
                    booking.bookingDate
                  ).toLocaleTimeString("en-IN")}
                </strong>
              </div>

              <div>
                <span>Appointment Status</span>
                <strong>{booking.status}</strong>
              </div>
            </div>

            {booking.status === "Waiting" && (
              <button
                type="button"
                className="ql-cancel-button"
                disabled={cancelling === booking._id}
                onClick={() =>
                  cancelAppointment(booking._id)
                }
              >
                {cancelling === booking._id
                  ? "Cancelling..."
                  : "Cancel Appointment"}
              </button>
            )}

            {booking.status === "Serving" && (
              <div className="ql-info-note">
                Your consultation is in progress.
                This appointment cannot be cancelled here.
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
