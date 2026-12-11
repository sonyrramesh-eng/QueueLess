
import { useEffect, useState } from "react";

import {
  UserRound,
  Building2,
  ListOrdered,
  Bell,
  ShieldCheck,
  Database,
  Save,
  CheckCircle2,
  AlertCircle,
  LockKeyhole,
} from "lucide-react";

import api from "./api";
import "./AdminSettings.css";

const tabs = [
  { name: "My Profile", icon: UserRound },
  { name: "Hospital", icon: Building2 },
  { name: "Queue Settings", icon: ListOrdered },
  { name: "Notifications", icon: Bell },
  { name: "Security", icon: ShieldCheck },
  { name: "System Information", icon: Database },
];

const emptyPassword = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
}) {
  return (
    <label className="as-field">
      <span>{label}</span>

      <input
        type={type}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </label>
  );
}

export default function AdminSettings() {
  const [tab, setTab] = useState("My Profile");

  const [profile, setProfile] = useState({});
  const [settings, setSettings] = useState(null);
  const [password, setPassword] = useState(emptyPassword);

  const [original, setOriginal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadSettings() {
    setLoading(true);
    setError("");

    try {
      const data = await api("/settings");

      setProfile(data.profile);
      setSettings(data.settings);
      setOriginal(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSettings();
  }, []);

  function updateProfile(key, value) {
    setProfile((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function updateSettings(key, value) {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function updatePassword(key, value) {
    setPassword((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function resetChanges() {
    if (original) {
      setProfile(original.profile);
      setSettings(original.settings);
    }

    setPassword(emptyPassword);
    setMessage("");
    setError("");
  }

  async function handleSave(e) {
    e.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    try {
      let endpoint;
      let body;

      switch (tab) {
        case "My Profile":
          endpoint = "/profile";
          body = {
            name: profile.name,
            email: profile.email,
            phone: profile.phone,
          };
          break;

        case "Hospital":
          endpoint = "/hospital";
          body = {
            hospitalName: settings.hospitalName,
            address: settings.address,
            phone: settings.phone,
            email: settings.email,
            openingTime: settings.openingTime,
            closingTime: settings.closingTime,
          };
          break;

        case "Queue Settings":
          endpoint = "/queue";
          body = {
            consultationDuration:
              settings.consultationDuration,
            refreshInterval: settings.refreshInterval,
          };
          break;

        case "Notifications":
          endpoint = "/notifications";
          body = settings.notifications;
          break;

        case "Security":
          endpoint = "/password";
          body = password;
          break;

        default:
          return;
      }

      const result = await api(
        `/settings${endpoint}`,
        {
          method: "PATCH",
          body: JSON.stringify(body),
        }
      );

      if (result.user) {
        setProfile(result.user);

        setOriginal((prev) => ({
          ...prev,
          profile: result.user,
        }));
      }

      if (result.settings) {
        setSettings(result.settings);

        setOriginal((prev) => ({
          ...prev,
          settings: result.settings,
        }));
      }

      setPassword(emptyPassword);
      setMessage(result.message);

      if (tab === "My Profile") {
        setMessage(
          result.message +
          ". Refresh the page to update your header."
        );
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="as-panel">
        Loading settings...
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="as-panel">
        <p>{error}</p>
        <button onClick={loadSettings}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="as-root">
      <div className="as-intro">
        <h2>Account & Hospital Settings</h2>

        <p>
          Manage your profile, hospital operations
          and application preferences.
        </p>
      </div>

      <div className="as-layout">
        <aside className="as-navigation">
          <p className="as-nav-label">
            PREFERENCES
          </p>

          {tabs.map(({ name, icon: Icon }) => (
            <button
              key={name}
              type="button"
              disabled={saving}
              className={
                tab === name
                  ? "as-tab selected"
                  : "as-tab"
              }
              onClick={() => {
                resetChanges();
                setTab(name);
              }}
            >
              <Icon size={19} />
              <span>{name}</span>
            </button>
          ))}
        </aside>

        <form
          className="as-panel"
          onSubmit={handleSave}
        >
          {message && (
            <div className="as-success" role="status">
              <CheckCircle2 size={19} />
              {message}
            </div>
          )}

          {error && (
            <div className="as-error" role="alert">
              <AlertCircle size={19} />
              {error}
            </div>
          )}

          {tab === "My Profile" && (
            <>
              <h2>Personal Information</h2>

              <p className="as-description">
                Update your administrator account details.
              </p>

              <div className="as-profile">
                <div className="as-avatar">
                  {(profile.name || "HA")
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </div>

                <div>
                  <h3>{profile.name}</h3>
                  <p>{profile.email}</p>
                  <span className="as-role">
                    Hospital Administrator
                  </span>
                </div>
              </div>

              <div className="as-form-grid">
                <Field
                  label="Full Name"
                  value={profile.name}
                  onChange={(v) =>
                    updateProfile("name", v)
                  }
                />

                <Field
                  label="Email Address"
                  type="email"
                  value={profile.email}
                  onChange={(v) =>
                    updateProfile("email", v)
                  }
                />

                <Field
                  label="Phone Number"
                  type="tel"
                  value={profile.phone}
                  onChange={(v) =>
                    updateProfile("phone", v)
                  }
                />

                <label className="as-field">
                  <span>Account Role</span>
                  <input
                    value="Hospital Administrator"
                    disabled
                  />
                </label>
              </div>
            </>
          )}

          {tab === "Hospital" && (
            <>
              <h2>Hospital Information</h2>

              <p className="as-description">
                Configure your hospital's contact
                information and operating hours.
              </p>

              <div className="as-form-grid">
                <Field
                  label="Hospital Name"
                  value={settings.hospitalName}
                  onChange={(v) =>
                    updateSettings("hospitalName", v)
                  }
                />

                <Field
                  label="Hospital Email"
                  type="email"
                  value={settings.email}
                  onChange={(v) =>
                    updateSettings("email", v)
                  }
                />

                <Field
                  label="Contact Number"
                  type="tel"
                  value={settings.phone}
                  onChange={(v) =>
                    updateSettings("phone", v)
                  }
                />

                <Field
                  label="Hospital Address"
                  value={settings.address}
                  onChange={(v) =>
                    updateSettings("address", v)
                  }
                />

                <Field
                  label="Opening Time"
                  type="time"
                  value={settings.openingTime}
                  onChange={(v) =>
                    updateSettings("openingTime", v)
                  }
                />

                <Field
                  label="Closing Time"
                  type="time"
                  value={settings.closingTime}
                  onChange={(v) =>
                    updateSettings("closingTime", v)
                  }
                />
              </div>
            </>
          )}

          {tab === "Queue Settings" && (
            <>
              <h2>Queue Preferences</h2>

              <p className="as-description">
                Configure consultation estimates
                and dashboard refresh preferences.
              </p>

              <div className="as-form-grid">
                <label className="as-field">
                  <span>
                    Consultation Duration (minutes)
                  </span>

                  <input
                    type="number"
                    min="1"
                    max="120"
                    required
                    value={settings.consultationDuration}
                    onChange={(e) =>
                      updateSettings(
                        "consultationDuration",
                        e.target.value
                      )
                    }
                  />
                </label>

                <label className="as-field">
                  <span>Auto Refresh Interval</span>

                  <select
                    value={settings.refreshInterval}
                    onChange={(e) =>
                      updateSettings(
                        "refreshInterval",
                        Number(e.target.value)
                      )
                    }
                  >
                    {[5, 10, 15, 30, 60].map((n) => (
                      <option key={n} value={n}>
                        {n} seconds
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="as-estimate">
                <ListOrdered size={28} />

                <div>
                  <p>
                    Example wait for 5 patients ahead
                  </p>

                  <h2>
                    {5 * Number(
                      settings.consultationDuration
                    )} minutes
                  </h2>
                </div>
              </div>

              <p className="as-description">
                Waiting times are estimates, not
                guaranteed consultation times.
              </p>
            </>
          )}

          {tab === "Notifications" && (
            <>
              <h2>Notification Preferences</h2>

              <p className="as-description">
                Choose which types of alerts you
                would like to receive.
              </p>

              {[
                [
                  "newBooking",
                  "New Patient Bookings",
                  "Alerts for newly booked appointments.",
                ],
                [
                  "queueUpdates",
                  "Queue Status Updates",
                  "Alerts when consultation status changes.",
                ],
                [
                  "cancellations",
                  "Appointment Cancellations",
                  "Alerts when appointments are cancelled.",
                ],
                [
                  "dailyReport",
                  "Daily Hospital Summary",
                  "Preferences for daily activity reports.",
                ],
              ].map(([key, title, description]) => (
                <label
                  className="as-notification"
                  key={key}
                >
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>

                  <span className="as-switch">
                    <input
                      type="checkbox"
                      checked={
                        !!settings.notifications?.[key]
                      }
                      onChange={(e) =>
                        updateSettings(
                          "notifications",
                          {
                            ...settings.notifications,
                            [key]: e.target.checked,
                          }
                        )
                      }
                    />

                    <span className="as-slider" />
                  </span>
                </label>
              ))}

              <p className="as-description">
                Preferences are saved. Notification
                delivery is not yet enabled.
              </p>
            </>
          )}

          {tab === "Security" && (
            <>
              <h2>Password & Security</h2>

              <p className="as-description">
                Keep your administrator account secure.
              </p>

              <div className="as-security-note">
                <LockKeyhole size={22} />

                <div>
                  <strong>Change your password</strong>

                  <p>
                    Your current password is required
                    to authorize this change.
                  </p>
                </div>
              </div>

              <div className="as-password-fields">
                {[
                  ["currentPassword", "Current Password"],
                  ["newPassword", "New Password"],
                  ["confirmPassword", "Confirm New Password"],
                ].map(([key, label]) => (
                  <Field
                    key={key}
                    label={label}
                    type="password"
                    value={password[key]}
                    onChange={(v) =>
                      updatePassword(key, v)
                    }
                  />
                ))}
              </div>

              <p className="as-description">
                Use at least 8 characters and choose
                a strong, unique password.
              </p>
            </>
          )}

          {tab === "System Information" && (
            <>
              <h2>About QueueLess</h2>

              <p className="as-description">
                Application and technical information.
              </p>

              {[
                ["Application", "QueueLess"],
                ["System", "Hospital Queue Management"],
                ["Frontend", "React.js"],
                ["Backend", "Node.js / Express"],
                ["Database", "MongoDB"],
                ["Authentication", "JWT / HTTP-only Cookie"],
                ["Time Zone", "Asia/Kolkata"],
              ].map(([label, value]) => (
                <div
                  className="as-system-row"
                  key={label}
                >
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </>
          )}

          {tab !== "System Information" && (
            <div className="as-footer">
              <button
                type="button"
                className="as-cancel"
                onClick={resetChanges}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="as-save"
                disabled={saving}
              >
                <Save size={17} />

                {saving
                  ? "Saving..."
                  : tab === "Security"
                  ? "Update Password"
                  : "Save Changes"}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
