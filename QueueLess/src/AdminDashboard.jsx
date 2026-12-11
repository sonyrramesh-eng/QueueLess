
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "./AuthContext";
import api from "./api";
import AdminSettings from "./AdminSettings";
import "./AdminDashboard.css";

const departments = [
  "General Consultation",
  "Cardiology",
  "Dermatology",
  "Orthopaedics",
  "Neurology",
  "Pediatrics",
];

const initialDoctor = {
  name: "",
  department: "General Consultation",
  qualification: "",
  experience: 0,
  phone: "",
  room: "",
  workingHours: "",
  consultationFee: 0,
  availability: "Available",
};

function formatDate(value) {
  return value
    ? new Date(value).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      })
    : "—";
}

function Status({ value }) {
  return (
    <span
      className={`ad-status ${String(value)
        .toLowerCase()
        .replaceAll(" ", "-")}`}
    >
      {value}
    </span>
  );
}

function Stat({ label, value, color }) {
  return (
    <div className="ad-stat">
      <p>{label}</p>
      <h2 style={{ color }}>{value}</h2>
    </div>
  );
}

function Empty({ message }) {
  return <div className="ad-empty">{message}</div>;
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  const [page, setPage] = useState("Dashboard");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [selectedPatient, setSelectedPatient] =
    useState(null);

  const [doctor, setDoctor] = useState(initialDoctor);
  const [editDoctor, setEditDoctor] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);

  // LOAD HOSPITAL DATA

  const loadData = useCallback(async () => {
    try {
      const result = await api("/admin/dashboard");
      setData(result);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    loadData();

    const timer = setInterval(loadData, 5000);

    return () => clearInterval(timer);
  }, [loadData]);

  // PAGE NAVIGATION

  function navigate(nextPage) {
    setPage(nextPage);
    setSearch("");
    setDepartment("All");
    setStatus("All");
    setSelectedPatient(null);
    setMessage("");
  }

  // UPDATE PATIENT QUEUE STATUS

  async function updateStatus(id, nextStatus) {
    if (
      nextStatus === "Cancelled" &&
      !window.confirm("Cancel this appointment?")
    ) {
      return;
    }

    setBusy(true);

    try {
      await api(`/tokens/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({
          status: nextStatus,
        }),
      });

      setMessage("Queue updated successfully");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  // ADD OR EDIT DOCTOR

  async function saveDoctor(e) {
    e.preventDefault();
    setBusy(true);

    try {
      await api(
        editDoctor
          ? `/admin/doctors/${editDoctor}`
          : "/admin/doctors",
        {
          method: editDoctor ? "PATCH" : "POST",
          body: JSON.stringify(doctor),
        }
      );

      setMessage(
        editDoctor
          ? "Doctor updated successfully"
          : "Doctor added successfully"
      );

      setDoctor(initialDoctor);
      setEditDoctor("");
      setShowForm(false);

      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  // LOGOUT

  async function handleLogout() {
    try {
      await logout();
    } catch (err) {
      setError(err.message);
    }
  }

  // HOSPITAL DATA

  const stats = data?.stats || {};
  const patients = data?.patients || [];
  const appointments = data?.appointments || [];
  const doctors = data?.doctors || [];
  const departmentStats = data?.departments || [];

  const query = search.toLowerCase();

  const filteredPatients = patients.filter((p) =>
    `${p.name} ${p.email} ${p.phone}`
      .toLowerCase()
      .includes(query)
  );

  const filteredAppointments = appointments.filter(
    (t) =>
      (department === "All" ||
        t.department === department) &&
      (status === "All" || t.status === status) &&
      `${t.patientName} ${t.tokenLabel} ${t.phoneNumber}`
        .toLowerCase()
        .includes(query) &&
      (page !== "Live Queue" || t.isToday)
  );

  const filteredDoctors = doctors.filter(
    (d) =>
      (department === "All" ||
        d.department === department) &&
      `${d.name} ${d.qualification || ""}`
        .toLowerCase()
        .includes(query)
  );

  const currentPatient = patients.find(
    (p) => p._id === selectedPatient
  );

  // APPOINTMENT TABLE

  function appointmentTable(records = [], controls = false) {
    if (!records.length) {
      return <Empty message="No appointments found." />;
    }

    return (
      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead>
            <tr>
              <th>Token</th>
              <th>Patient Name</th>
              <th>Phone</th>
              <th>Consultation</th>
              <th>Visit Type</th>
              <th>Booking Date</th>
              <th>People Ahead</th>
              <th>Estimated Wait</th>
              <th>Status</th>
              {controls && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {records.map((t) => (
              <tr key={t._id}>
                <td className="ad-token">
                  {t.tokenLabel}
                </td>

                <td>{t.patientName}</td>
                <td>{t.phoneNumber}</td>
                <td>{t.department}</td>
                <td>{t.visitType}</td>
                <td>{formatDate(t.bookingDate)}</td>
                <td>{t.peopleAhead ?? "—"}</td>

                <td>
                  {t.estimatedWait == null
                    ? "—"
                    : `${t.estimatedWait} min`}
                </td>

                <td>
                  <Status value={t.status} />
                </td>

                {controls && (
                  <td>
                    <div className="ad-actions">

                      {t.status === "Waiting" && (
                        <button
                          disabled={busy || !t.isToday}
                          onClick={() =>
                            updateStatus(t._id, "Serving")
                          }
                        >
                          Call
                        </button>
                      )}

                      {t.status === "Serving" && (
                        <button
                          className="ad-green"
                          disabled={busy}
                          onClick={() =>
                            updateStatus(t._id, "Completed")
                          }
                        >
                          Complete
                        </button>
                      )}

                      {["Waiting", "Serving"].includes(
                        t.status
                      ) && (
                        <button
                          className="ad-red"
                          disabled={busy}
                          onClick={() =>
                            updateStatus(t._id, "Cancelled")
                          }
                        >
                          Cancel
                        </button>
                      )}

                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // DEPARTMENT FILTER

  function departmentFilter() {
    return (
      <select
        value={department}
        onChange={(e) =>
          setDepartment(e.target.value)
        }
      >
        <option>All</option>

        {departments.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>
    );
  }

  return (
    <div className="ad-shell">

      {/* HEADER */}

      <header className="ad-header">
        <div>
          <strong>QueueLess</strong>
          <span> Hospital Administration</span>
        </div>

        <div className="ad-header-right">
          <span>{user?.name || "Administrator"}</span>

          <button
            className="ad-red"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      <div className="ad-layout">

        {/* SIDEBAR */}

        <aside className="ad-sidebar">
          <div className="ad-brand">
            <div className="ad-logo">Q</div>
            <h2>QueueLess</h2>
          </div>

          <p className="ad-menu-label">MANAGEMENT</p>

          {[
            ["⌂", "Dashboard"],
            ["♙", "Patients"],
            ["▦", "Appointments"],
            ["◷", "Live Queue"],
            ["✚", "Doctors"],
            ["▤", "Departments"],
            ["▥", "Consultations"],
            ["▧", "Reports"],
            ["⚙", "Settings"],
          ].map(([icon, name]) => (
            <button
              key={name}
              className={
                page === name ? "ad-active" : ""
              }
              onClick={() => navigate(name)}
            >
              <span>{icon}</span>
              {name}
            </button>
          ))}
        </aside>

        {/* MAIN CONTENT */}

        <main className="ad-main">

          <div className="ad-heading">
            <div>
              <p>HOSPITAL ADMIN PORTAL</p>
              <h1>{page}</h1>
            </div>

            <span className="ad-live">
              {error
                ? "Offline / Error"
                : "● Auto Refresh"}
            </span>
          </div>

          {error && (
            <div className="ad-error">{error}</div>
          )}

          {message && (
            <div className="ad-success">{message}</div>
          )}

          {!data ? (
            <div className="ad-panel">
              {error
                ? "Unable to load dashboard."
                : "Loading hospital data..."}

              <button onClick={loadData}>
                Retry
              </button>
            </div>
          ) : (
            <>

              {/* DASHBOARD PAGE */}

              {page === "Dashboard" && (
                <>
                  <div className="ad-banner">
                    <h2>
                      Welcome, {user?.name || "Admin"}
                    </h2>

                    <p>
                      Manage patients, appointments,
                      doctors and hospital queues.
                    </p>
                  </div>

                  <div className="ad-stat-grid">

                    <Stat
                      label="Registered Patients"
                      value={stats.totalPatients}
                      color="#6753ef"
                    />

                    <Stat
                      label="Today's Appointments"
                      value={stats.todayAppointments}
                      color="#2563eb"
                    />

                    <Stat
                      label="Waiting Patients"
                      value={stats.waitingPatients}
                      color="#d97706"
                    />

                    <Stat
                      label="Currently Serving"
                      value={stats.servingPatients}
                      color="#2563eb"
                    />

                    <Stat
                      label="Completed Visits Today"
                      value={stats.completedVisits}
                      color="#16a34a"
                    />

                    <Stat
                      label="Available Doctors"
                      value={stats.availableDoctors}
                      color="#16a34a"
                    />

                    <Stat
                      label="Total Doctors"
                      value={stats.totalDoctors}
                      color="#6753ef"
                    />

                    <Stat
                      label="Average Estimated Wait"
                      value={`${stats.averageWait ?? 0} min`}
                      color="#d97706"
                    />

                  </div>

                  <div className="ad-panel">
                    <h2>Department Queue Overview</h2>

                    {departmentStats.map((d) => (
                      <div
                        className="ad-chart-row"
                        key={d.name}
                      >
                        <div>
                          <span>{d.name}</span>
                          <strong>
                            {d.waiting} waiting
                          </strong>
                        </div>

                        <div className="ad-track">
                          <div
                            style={{
                              width: `${
                                (d.waiting /
                                  Math.max(
                                    1,
                                    ...departmentStats.map(
                                      (x) => x.waiting
                                    )
                                  )) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="ad-panel">
                    <h2>Recent Appointments</h2>

                    {appointmentTable(
                      appointments.slice(0, 5)
                    )}

                    <button
                      onClick={() =>
                        navigate("Appointments")
                      }
                    >
                      View All Appointments
                    </button>
                  </div>
                </>
              )}

              {/* PATIENTS PAGE */}

              {page === "Patients" && (
                <div className="ad-panel">
                  <h2>Registered Patient Details</h2>

                  <input
                    className="ad-search"
                    placeholder="Search name, email or phone..."
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                  />

                  <div className="ad-table-wrap">
                    <table className="ad-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Phone</th>
                          <th>Registered On</th>
                          <th>Bookings</th>
                          <th>Account</th>
                          <th>Details</th>
                        </tr>
                      </thead>

                      <tbody>
                        {filteredPatients.map((p) => (
                          <tr key={p._id}>
                            <td>{p.name}</td>
                            <td>{p.email}</td>
                            <td>{p.phone}</td>

                            <td>
                              {formatDate(p.createdAt)}
                            </td>

                            <td>{p.totalBookings}</td>

                            <td>
                              <Status
                                value={
                                  p.isActive
                                    ? "Active"
                                    : "Inactive"
                                }
                              />
                            </td>

                            <td>
                              <button
                                onClick={() =>
                                  setSelectedPatient(p._id)
                                }
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {!filteredPatients.length && (
                    <Empty message="No patients found." />
                  )}

                  {currentPatient && (
                    <div className="ad-patient-details">

                      <h2>{currentPatient.name}</h2>

                      <p>
                        Email: {currentPatient.email}
                      </p>

                      <p>
                        Phone: {currentPatient.phone}
                      </p>

                      <p>
                        Total appointments:{" "}
                        {currentPatient.totalBookings}
                      </p>

                      <h3>Appointment Records</h3>

                      {appointmentTable(
                        currentPatient.appointments || []
                      )}

                      <button
                        onClick={() =>
                          setSelectedPatient(null)
                        }
                      >
                        Close Details
                      </button>

                    </div>
                  )}
                </div>
              )}

              {/* APPOINTMENTS AND LIVE QUEUE */}

              {["Appointments", "Live Queue"].includes(
                page
              ) && (
                <div className="ad-panel">

                  <h2>
                    {page === "Live Queue"
                      ? "Today's Live Patient Queue"
                      : "All Hospital Appointments"}
                  </h2>

                  <div className="ad-filters">

                    <input
                      placeholder="Search patient or token..."
                      value={search}
                      onChange={(e) =>
                        setSearch(e.target.value)
                      }
                    />

                    {departmentFilter()}

                    <select
                      value={status}
                      onChange={(e) =>
                        setStatus(e.target.value)
                      }
                    >
                      {[
                        "All",
                        "Waiting",
                        "Serving",
                        "Completed",
                        "Cancelled",
                      ].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>

                  </div>

                  {appointmentTable(
                    page === "Live Queue"
                      ? [...filteredAppointments].sort(
                          (a, b) =>
                            a.department.localeCompare(
                              b.department
                            ) ||
                            a.tokenNumber - b.tokenNumber
                        )
                      : filteredAppointments,
                    true
                  )}

                  <p className="ad-note">
                    Estimated wait assumes four minutes
                    per patient ahead. Data refreshes
                    every five seconds.
                  </p>

                </div>
              )}

              {/* DOCTORS PAGE */}

              {page === "Doctors" && (
                <>
                  <div className="ad-panel">

                    <div className="ad-panel-title">
                      <h2>Doctor Management</h2>

                      <button
                        onClick={() => {
                          setDoctor(initialDoctor);
                          setEditDoctor("");
                          setShowForm(!showForm);
                        }}
                      >
                        + Add Doctor
                      </button>
                    </div>

                    {showForm && (
                      <form
                        className="ad-form"
                        onSubmit={saveDoctor}
                      >
                        {[
                          ["name", "Doctor Name", "text"],
                          ["qualification", "Qualification", "text"],
                          ["experience", "Experience (Years)", "number"],
                          ["phone", "Phone Number", "tel"],
                          ["room", "Consultation Room", "text"],
                          ["workingHours", "Working Hours", "text"],
                          ["consultationFee", "Consultation Fee (₹)", "number"],
                        ].map(([key, label, type]) => (
                          <label key={key}>

                            {label}

                            <input
                              type={type}
                              min={
                                type === "number"
                                  ? 0
                                  : undefined
                              }
                              required={key === "name"}
                              value={doctor[key]}
                              onChange={(e) =>
                                setDoctor({
                                  ...doctor,
                                  [key]: e.target.value,
                                })
                              }
                            />

                          </label>
                        ))}

                        <label>
                          Department

                          <select
                            value={doctor.department}
                            onChange={(e) =>
                              setDoctor({
                                ...doctor,
                                department: e.target.value,
                              })
                            }
                          >
                            {departments.map((d) => (
                              <option key={d}>{d}</option>
                            ))}
                          </select>
                        </label>

                        <label>
                          Availability

                          <select
                            value={doctor.availability}
                            onChange={(e) =>
                              setDoctor({
                                ...doctor,
                                availability: e.target.value,
                              })
                            }
                          >
                            <option>Available</option>
                            <option>Consulting</option>
                            <option>On Leave</option>
                          </select>
                        </label>

                        <button disabled={busy}>
                          {editDoctor
                            ? "Save Changes"
                            : "Save Doctor"}
                        </button>

                        <button
                          type="button"
                          className="ad-red"
                          onClick={() =>
                            setShowForm(false)
                          }
                        >
                          Cancel
                        </button>

                      </form>
                    )}

                    <div className="ad-filters">

                      <input
                        placeholder="Search doctor..."
                        value={search}
                        onChange={(e) =>
                          setSearch(e.target.value)
                        }
                      />

                      {departmentFilter()}

                    </div>

                    <div className="ad-doctor-grid">

                      {filteredDoctors.map((d) => (
                        <div
                          className="ad-doctor-card"
                          key={d._id}
                        >

                          <div className="ad-doctor-icon">
                            ✚
                          </div>

                          <h2>{d.name}</h2>
                          <p>{d.department}</p>

                          <Status
                            value={d.availability}
                          />

                          <div className="ad-details">

                            <p>
                              Qualification:{" "}
                              {d.qualification || "—"}
                            </p>

                            <p>
                              Experience: {d.experience} years
                            </p>

                            <p>
                              Phone: {d.phone || "—"}
                            </p>

                            <p>
                              Room: {d.room || "—"}
                            </p>

                            <p>
                              Hours: {d.workingHours || "—"}
                            </p>

                            <p>
                              Consultation fee: ₹
                              {d.consultationFee}
                            </p>

                          </div>

                          <button
                            onClick={() => {
                              setDoctor({
                                ...initialDoctor,
                                ...d,
                              });

                              setEditDoctor(d._id);
                              setShowForm(true);
                            }}
                          >
                            Edit Doctor
                          </button>

                        </div>
                      ))}

                    </div>

                    {!filteredDoctors.length && (
                      <Empty message="No doctors found. Add a doctor to get started." />
                    )}

                  </div>
                </>
              )}

              {/* DEPARTMENTS PAGE */}

              {page === "Departments" && (
                <div className="ad-department-grid">

                  {departmentStats.map((d) => (
                    <div
                      className="ad-panel"
                      key={d.name}
                    >

                      <h2>{d.name}</h2>

                      <div className="ad-details">
                        <p>
                          Today's bookings: {d.total}
                        </p>

                        <p>
                          Registered doctors: {d.doctors}
                        </p>

                        <p>Waiting: {d.waiting}</p>
                        <p>Serving: {d.serving}</p>
                        <p>Completed: {d.completed}</p>
                        <p>Cancelled: {d.cancelled}</p>
                      </div>

                      <button
                        onClick={() => {
                          navigate("Live Queue");
                          setDepartment(d.name);
                        }}
                      >
                        View Department Queue
                      </button>

                    </div>
                  ))}

                </div>
              )}

              {/* CONSULTATIONS PAGE */}

              {page === "Consultations" && (
                <div className="ad-panel">

                  <h2>Consultation Records</h2>

                  <div className="ad-filters">
                    {departmentFilter()}
                  </div>

                  {appointmentTable(
                    filteredAppointments.filter((t) =>
                      ["Serving", "Completed"].includes(
                        t.status
                      )
                    )
                  )}

                  <h2>
                    Doctors in Selected Department
                  </h2>

                  {filteredDoctors.map((d) => (
                    <div
                      className="ad-consultation-row"
                      key={d._id}
                    >

                      <div>
                        <strong>{d.name}</strong>
                        <p>{d.department}</p>
                      </div>

                      <Status
                        value={d.availability}
                      />

                    </div>
                  ))}

                  {!filteredDoctors.length && (
                    <Empty message="No doctors registered for this selection." />
                  )}

                </div>
              )}

              {/* REPORTS PAGE */}

              {page === "Reports" && (
                <>

                  <div className="ad-stat-grid">

                    <Stat
                      label="Total Historical Bookings"
                      value={appointments.length}
                      color="#6753ef"
                    />

                    <Stat
                      label="Completed Today"
                      value={stats.completedVisits}
                      color="#16a34a"
                    />

                    <Stat
                      label="Cancelled Today"
                      value={stats.cancelledVisits}
                      color="#dc2626"
                    />

                    <Stat
                      label="Average Estimated Wait"
                      value={`${stats.averageWait ?? 0} min`}
                      color="#d97706"
                    />

                  </div>

                  <div className="ad-panel">

                    <h2>Today's Department Report</h2>

                    <div className="ad-table-wrap">

                      <table className="ad-table">

                        <thead>
                          <tr>
                            <th>Department</th>
                            <th>Total</th>
                            <th>Waiting</th>
                            <th>Serving</th>
                            <th>Completed</th>
                            <th>Cancelled</th>
                          </tr>
                        </thead>

                        <tbody>
                          {departmentStats.map((d) => (
                            <tr key={d.name}>
                              <td>{d.name}</td>
                              <td>{d.total}</td>
                              <td>{d.waiting}</td>
                              <td>{d.serving}</td>
                              <td>{d.completed}</td>
                              <td>{d.cancelled}</td>
                            </tr>
                          ))}
                        </tbody>

                      </table>

                    </div>

                  </div>

                </>
              )}

              {/* NEW PROFESSIONAL SETTINGS PAGE */}

              {page === "Settings" && (
                <AdminSettings />
              )}

            </>
          )}

        </main>

      </div>

    </div>
  );
}
