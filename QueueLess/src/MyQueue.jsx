
import { useEffect, useState } from "react";
import api from "./api";

export default function MyQueue() {
  const [bookings, setBookings] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let busy = false;

    async function loadMyQueue() {
      if (busy) return;
      busy = true;

      try {
        const data = await api("/tokens/my");

        const today = new Date().toLocaleDateString(
          "en-CA",
          { timeZone: "Asia/Kolkata" }
        );

        const activeBookings = data.tokens.filter(
          (token) =>
            ["Waiting", "Serving"].includes(token.status) &&
            new Date(token.bookingDate).toLocaleDateString(
              "en-CA",
              { timeZone: "Asia/Kolkata" }
            ) === today
        );

        const selected =
          activeBookings.find(
            (t) => t._id === selectedId
          ) || activeBookings[0];

        let currentQueue = [];

        if (selected) {
          const queueData = await api(
            `/tokens/queue?department=${encodeURIComponent(
              selected.department
            )}`
          );

          currentQueue = queueData.queue;
        }

        if (!active) return;

        setBookings(activeBookings);
        setQueue(currentQueue);
        setError("");
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        busy = false;
        if (active) setLoading(false);
      }
    }

    loadMyQueue();

    const timer = setInterval(loadMyQueue, 5000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [selectedId]);

  const booking =
    bookings.find((t) => t._id === selectedId) ||
    bookings[0];

  const myToken = booking
    ? queue.find(
        (t) =>
          t.isMine &&
          t.tokenNumber === booking.tokenNumber
      )
    : null;

  const peopleAhead =
    myToken && myToken.status !== "Serving"
      ? queue.filter(
          (t) =>
            t.tokenNumber < myToken.tokenNumber &&
            ["Waiting", "Serving"].includes(t.status)
        ).length
      : 0;

  const completedBefore = myToken
    ? queue.filter(
        (t) =>
          t.tokenNumber < myToken.tokenNumber &&
          t.status === "Completed"
      ).length
    : 0;

  const progress = myToken
    ? myToken.status === "Serving"
      ? 100
      : Math.round(
          (completedBefore /
            (completedBefore + peopleAhead + 1)) *
            100
        )
    : 0;

  const nowServing = queue
    .filter((t) => t.status === "Serving")
    .map((t) => t.tokenLabel)
    .join(", ");

  return (
    <div className="booking-page">
      <div className="booking-heading">
        <p className="small-text">
          PATIENT PORTAL / PERSONAL QUEUE
        </p>

        <h1>My Queue</h1>

        <p>
          Track your personal token and waiting time.
        </p>
      </div>

      {error && (
        <div className="ql-dashboard-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="panel">
          Loading your queue...
        </div>
      ) : !booking ? (
        <div className="panel ql-empty-state">
          <div className="ql-empty-icon">◷</div>
          <h2>No Active Token</h2>
          <p>
            Book a token to track your queue position.
          </p>
        </div>
      ) : (
        <>
          {bookings.length > 1 && (
            <div
              className="panel"
              style={{ marginBottom: 20 }}
            >
              <div className="booking-form">
                <label>Select Your Token</label>

                <select
                  value={booking._id}
                  onChange={(e) => {
                    setLoading(true);
                    setSelectedId(e.target.value);
                  }}
                >
                  {bookings.map((item) => (
                    <option
                      key={item._id}
                      value={item._id}
                    >
                      {item.tokenLabel} - {item.department}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="panel">
            <span className="ql-live-badge">
              {error ? "OFFLINE" : "LIVE QUEUE"}
            </span>

            <div
              className="ql-token-box"
              style={{ marginTop: 20 }}
            >
              <p>YOUR TOKEN NUMBER</p>

              <h1>{booking.tokenLabel}</h1>

              <h3>{booking.department}</h3>

              <span>
                {myToken?.status || booking.status}
              </span>
            </div>

            <div
              className="my-queue-stats"
              style={{ marginTop: 25 }}
            >
              <div>
                <span>People Ahead</span>
                <h2>
                  {myToken ? peopleAhead : "—"}
                </h2>
              </div>

              <div>
                <span>Estimated Wait</span>
                <h2>
                  {myToken
                    ? `${peopleAhead * 4} min`
                    : "—"}
                </h2>
              </div>

              <div>
                <span>Queue Status</span>
                <h2 className="queue-waiting">
                  {myToken?.status || booking.status}
                </h2>
              </div>
            </div>

            <div className="ql-progress-heading">
              <span>Queue Progress</span>
              <strong>{progress}%</strong>
            </div>

            <div className="ql-progress-bar">
              <div
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="ql-now-serving">
              <p>Currently Serving</p>
              <h2>
                {nowServing || "Not started"}
              </h2>
            </div>

            <div className="ql-info-note">
              {myToken?.status === "Serving"
                ? "It is your turn. Please proceed to the consultation room."
                : "Please be ready when your token is approaching."}
            </div>

            <p className="ql-page-note">
              Estimated waiting time assumes 4 minutes
              per patient.
            </p>

            <p className="ql-page-note">
              Your queue refreshes every 5 seconds.
              Open Full Queue to view other booked tokens.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
