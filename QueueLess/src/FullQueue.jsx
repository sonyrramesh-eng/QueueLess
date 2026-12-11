
import { useEffect, useState } from "react";
import api from "./api";

const departments = [
  "General Consultation",
  "Cardiology",
  "Dermatology",
  "Orthopaedics",
  "Neurology",
  "Pediatrics",
];

export default function FullQueue() {
  const [department, setDepartment] =
    useState("General Consultation");

  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let busy = false;

    async function loadQueue() {
      if (busy) return;
      busy = true;

      try {
        const data = await api(
          `/tokens/queue?department=${encodeURIComponent(department)}`
        );

        if (active) {
          setQueue(data.queue);
          setError("");
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        busy = false;
        if (active) setLoading(false);
      }
    }

    setLoading(true);
    setQueue([]);
    loadQueue();

    const timer = setInterval(loadQueue, 5000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [department]);

  const serving = queue.filter(
    (t) => t.status === "Serving"
  );

  const waiting = queue.filter(
    (t) => t.status === "Waiting"
  );

  const completed = queue.filter(
    (t) => t.status === "Completed"
  );

  const cancelled = queue.filter(
    (t) => t.status === "Cancelled"
  );

  return (
    <div className="booking-page">
      <div className="booking-heading">
        <p className="small-text">
          PATIENT PORTAL / FULL QUEUE
        </p>

        <h1>Full Department Queue</h1>

        <p>
          View all booked tokens and their current status.
        </p>
      </div>

      <div className="panel">
        <div className="booking-form">
          <label>Select Department</label>

          <select
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value)
            }
          >
            {departments.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="ql-dashboard-error">
          {error}
        </div>
      )}

      {loading ? (
        <p>Loading department queue...</p>
      ) : (
        <>
          <div
            className="ql-stat-grid"
            style={{ marginTop: 24 }}
          >
            <div className="ql-stat-card">
              <p>Now Serving</p>
              <h2 style={{ color: "#2563eb" }}>
                {serving.length}
              </h2>
            </div>

            <div className="ql-stat-card">
              <p>Waiting</p>
              <h2 style={{ color: "#6753ef" }}>
                {waiting.length}
              </h2>
            </div>

            <div className="ql-stat-card">
              <p>Completed</p>
              <h2 style={{ color: "#16a34a" }}>
                {completed.length}
              </h2>
            </div>

            <div className="ql-stat-card">
              <p>Cancelled</p>
              <h2 style={{ color: "#dc2626" }}>
                {cancelled.length}
              </h2>
            </div>
          </div>

          <div className="panel">
            <div className="ql-panel-heading">
              <div>
                <h2>Today's Token List</h2>
                <p>{department}</p>
              </div>

              <span className="ql-live-badge">
                {error ? "OFFLINE" : "LIVE QUEUE"}
              </span>
            </div>

            <div className="ql-table-wrapper">
              <table className="ql-data-table">
                <thead>
                  <tr>
                    <th>Sl. No.</th>
                    <th>Token Number</th>
                    <th>Patient</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {queue.length === 0 ? (
                    <tr>
                      <td colSpan={4}>
                        No tokens booked today.
                      </td>
                    </tr>
                  ) : (
                    queue.map((token, index) => (
                      <tr
                        key={token.tokenNumber}
                        className={
                          token.isMine
                            ? "ql-own-token"
                            : ""
                        }
                      >
                        <td>{index + 1}</td>

                        <td>
                          <strong>
                            {token.tokenLabel}
                          </strong>
                        </td>

                        <td>
                          {token.isMine
                            ? "You"
                            : "Patient"}
                        </td>

                        <td>
                          <span
                            className={`ql-status-pill ${token.status.toLowerCase()}`}
                          >
                            {token.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <p className="ql-page-note">
              Total booked tokens: {queue.length}
            </p>

            <p className="ql-page-note">
              Automatically refreshes every 5 seconds.
              Other patients' personal details are private.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
