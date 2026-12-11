
import { useEffect, useState } from "react";
import api from "./api";

export default function History() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/tokens/my")
      .then((data) => {
        setBookings(
          data.tokens.filter((token) =>
            ["Completed", "Cancelled"].includes(
              token.status
            )
          )
        );
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const completed = bookings.filter(
    (t) => t.status === "Completed"
  ).length;

  const cancelled = bookings.filter(
    (t) => t.status === "Cancelled"
  ).length;

  const filteredBookings =
    filter === "All"
      ? bookings
      : bookings.filter(
          (t) => t.status === filter
        );

  return (
    <div className="booking-page">
      <div className="booking-heading">
        <p className="small-text">
          PATIENT PORTAL / HISTORY
        </p>

        <h1>Appointment History</h1>

        <p>
          View your completed and cancelled hospital visits.
        </p>
      </div>

      {error && (
        <div className="ql-dashboard-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="panel">
          Loading appointment history...
        </div>
      ) : (
        <>
          <div className="ql-history-stats">
            <div className="ql-stat-card">
              <p>Total Previous Appointments</p>
              <h2>{bookings.length}</h2>
            </div>

            <div className="ql-stat-card">
              <p>Completed Visits</p>
              <h2 style={{ color: "#16a34a" }}>
                {completed}
              </h2>
            </div>

            <div className="ql-stat-card">
              <p>Cancelled Visits</p>
              <h2 style={{ color: "#dc2626" }}>
                {cancelled}
              </h2>
            </div>
          </div>

          <div className="panel">
            <h2>Previous Appointments</h2>

            <div className="ql-filter-buttons">
              {["All", "Completed", "Cancelled"].map(
                (item) => (
                  <button
                    type="button"
                    key={item}
                    className={
                      filter === item ? "active" : ""
                    }
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            {filteredBookings.length === 0 ? (
              <div className="ql-empty-state">
                <div className="ql-empty-icon">▤</div>

                <h3>No Previous Appointments</h3>

                <p>
                  Completed or cancelled appointments
                  will appear here.
                </p>
              </div>
            ) : (
              filteredBookings.map((booking) => (
                <div
                  className="ql-history-record"
                  key={booking._id}
                >
                  <div className="ql-panel-heading">
                    <div>
                      <h2>{booking.department}</h2>

                      <p>
                        Token: {booking.tokenLabel}
                      </p>
                    </div>

                    <span
                      className={`ql-status-pill ${booking.status.toLowerCase()}`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="ql-detail-list">
                    <div>
                      <span>Visit Type</span>
                      <strong>
                        {booking.visitType}
                      </strong>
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
                      <span>Patient</span>
                      <strong>
                        {booking.patientName}
                      </strong>
                    </div>

                    <div>
                      <span>Last Updated</span>
                      <strong>
                        {new Date(
                          booking.updatedAt ||
                          booking.bookingDate
                        ).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>
                </div>
              ))
            )}

            <p className="ql-page-note">
              Records are retrieved securely from MongoDB.
              Active appointments are available under
              Appointment Details.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
