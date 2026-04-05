import { useState } from "react";
import "../hospital/HospitalDashboard.css";
import API from "../../../api/axios";

const GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

function RecordDonation() {
  const [form, setForm] = useState({
    donor_id: "",
    units: "1",
    blood_grp: "O+",
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const units = parseInt(form.units, 10);
    if (!form.donor_id.trim()) {
      alert("Enter the donor user ID (e.g. DNR123456).");
      return;
    }
    if (Number.isNaN(units) || units < 1) {
      alert("Units must be a positive number.");
      return;
    }
    setSaving(true);
    try {
      await API.post("/bloodbank/add-donation", {
        donor_id: form.donor_id.trim(),
        units,
        blood_grp: form.blood_grp,
      });
      alert("Donation recorded and stock updated.");
      setForm({ donor_id: "", units: "1", blood_grp: form.blood_grp });
    } catch (err) {
      alert(err.response?.data?.message || "Could not record donation");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">Record walk-in / appointment donation</h3>
        </div>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "24px" }}>
          Enter the donor&apos;s BloodBridge user ID (shown on their profile). This creates a donation
          row and increases your inventory for the selected blood group.
        </p>
        <form onSubmit={handleSubmit} style={{ maxWidth: "480px" }}>
          <div className="form-group" style={{ marginBottom: "16px" }}>
            <label className="form-label">DONOR USER ID</label>
            <input
              className="form-input"
              placeholder="e.g. DNR839201"
              value={form.donor_id}
              onChange={(e) => setForm({ ...form, donor_id: e.target.value })}
              required
            />
          </div>
          <div className="form-group" style={{ marginBottom: "16px" }}>
            <label className="form-label">BLOOD GROUP (verified at center)</label>
            <select
              className="form-input"
              value={form.blood_grp}
              onChange={(e) => setForm({ ...form, blood_grp: e.target.value })}
            >
              {GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: "24px" }}>
            <label className="form-label">UNITS</label>
            <input
              type="number"
              min={1}
              className="form-input"
              value={form.units}
              onChange={(e) => setForm({ ...form, units: e.target.value })}
            />
          </div>
          <button type="submit" className="action-btn" disabled={saving}>
            {saving ? "Saving…" : "Save donation"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RecordDonation;
