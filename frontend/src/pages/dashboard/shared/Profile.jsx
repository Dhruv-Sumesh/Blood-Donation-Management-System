import { useState, useEffect } from "react";
import "../../auth/Login.css";
import API from "../../../api/axios";
import { useAuth } from "../../../context/AuthContext";

const roleLabels = {
  donor: "Donor",
  hospital: "Hospital",
  blood_bank: "Blood Bank",
  admin: "Admin",
};

function Profile() {
  const { refreshUserProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone_no: "",
    user_type: "",
    current_password: "",
    new_password: "",
  });
  const [initialSnapshot, setInitialSnapshot] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await API.get("/user/account");
        if (cancelled || !res.data?.profile) return;
        const p = res.data.profile;
        const next = {
          name: p.name || "",
          email: p.email || "",
          phone_no: p.phone_no || "",
          user_type: p.user_type || "",
          current_password: "",
          new_password: "",
        };
        setForm(next);
        setInitialSnapshot(next);
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Could not load profile");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    if (!initialSnapshot) return;
    setForm({
      ...initialSnapshot,
      current_password: "",
      new_password: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone_no: form.phone_no.trim(),
      };
      if (form.new_password.trim()) {
        payload.current_password = form.current_password;
        payload.new_password = form.new_password.trim();
      }
      const res = await API.put("/user/account", payload);
      const p = res.data.profile;
      const next = {
        name: p.name || "",
        email: p.email || "",
        phone_no: p.phone_no || "",
        user_type: p.user_type || "",
        current_password: "",
        new_password: "",
      };
      setForm(next);
      setInitialSnapshot(next);
      await refreshUserProfile();
      alert(res.data?.message || "Profile saved");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Could not save profile");
    } finally {
      setSaving(false);
    }
  };

  const initials =
    form.name
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?";

  if (loading) {
    return (
      <div className="request-blood-container" style={{ alignItems: "flex-start" }}>
        <p style={{ padding: "24px" }}>Loading profile…</p>
      </div>
    );
  }

  return (
    <div className="request-blood-container" style={{ alignItems: "flex-start" }}>
      <div
        className="login-card"
        style={{ padding: "32px 48px", width: "100%", maxWidth: "800px", marginTop: "0" }}
      >
        <h1 className="login-title" style={{ fontSize: "24px" }}>
          Account Profile
        </h1>
        <p className="login-subtitle">Manage your BloodBridge settings and personal details</p>

        <form style={{ marginTop: "32px" }} onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: "24px" }}>
            <label className="form-label">AVATAR</label>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "var(--brand-red)",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  fontWeight: "bold",
                }}
              >
                {initials}
              </div>
              <button
                type="button"
                className="action-btn"
                style={{ padding: "8px 16px", fontSize: "13px" }}
                disabled
                title="Avatar upload is not available yet"
              >
                Upload New
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
            <div className="form-group" style={{ marginBottom: "16px" }}>
              <label className="form-label">FULL NAME</label>
              <input
                type="text"
                name="name"
                className="form-input"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: "16px" }}>
              <label className="form-label">EMAIL ADDRESS</label>
              <input
                type="email"
                name="email"
                className="form-input"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: "16px" }}>
              <label className="form-label">PHONE NUMBER</label>
              <input
                type="text"
                name="phone_no"
                className="form-input"
                value={form.phone_no}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: "16px" }}>
              <label className="form-label">ROLE</label>
              <input
                type="text"
                className="form-input"
                value={roleLabels[form.user_type] || form.user_type || ""}
                disabled
                style={{ backgroundColor: "#F9FAFB", color: "#9CA3AF" }}
                readOnly
              />
            </div>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid var(--border-color)", margin: "32px 0" }} />

          <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "24px" }}>Security</h3>

          <div className="form-group" style={{ marginBottom: "16px" }}>
            <label className="form-label">CURRENT PASSWORD</label>
            <input
              type="password"
              name="current_password"
              className="form-input"
              value={form.current_password}
              onChange={handleChange}
              placeholder="Required only if changing password"
              autoComplete="current-password"
            />
          </div>

          <div className="form-group" style={{ marginBottom: "24px" }}>
            <label className="form-label">NEW PASSWORD</label>
            <input
              type="password"
              name="new_password"
              className="form-input"
              value={form.new_password}
              onChange={handleChange}
              placeholder="Leave blank to keep same"
              autoComplete="new-password"
            />
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "16px" }}>
            <button
              type="button"
              onClick={handleCancel}
              style={{
                padding: "12px 24px",
                backgroundColor: "transparent",
                border: "1px solid var(--border-color)",
                borderRadius: "8px",
                fontWeight: "600",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              style={{ width: "auto", padding: "12px 32px" }}
              disabled={saving}
            >
              {saving ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Profile;
