import { useState, useEffect } from "react";
import "../hospital/HospitalDashboard.css";
import "../admin/AdminCommon.css";
import API from "../../../api/axios";

const TIME_SLOTS = [
  { value: "morning", label: "Morning (9am – 12pm)" },
  { value: "afternoon", label: "Afternoon (1pm – 4pm)" },
  { value: "evening", label: "Evening (5pm – 8pm)" },
];

function DonateBlood() {
  const [banks, setBanks] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    bank_id: "",
    appointment_date: "",
    time_slot: "",
    notes: "",
  });

  const loadAll = async () => {
    setLoading(true);
    try {
      const [bRes, aRes] = await Promise.all([
        API.get("/donor/blood-banks"),
        API.get("/donor/appointments"),
      ]);
      setBanks(bRes.data.banks || []);
      setAppointments(aRes.data.appointments || []);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Could not load donation centers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.bank_id) {
      alert("Please select a blood bank.");
      return;
    }
    setSubmitting(true);
    try {
      await API.post("/donor/appointments", {
        bank_id: form.bank_id,
        appointment_date: form.appointment_date,
        time_slot: form.time_slot,
        notes: form.notes || undefined,
      });
      alert("Appointment confirmed!");
      setForm({ bank_id: "", appointment_date: "", time_slot: "", notes: "" });
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || "Could not book appointment");
    } finally {
      setSubmitting(false);
    }
  };

  const cancelAppointment = async (id) => {
    if (!confirm("Cancel this appointment?")) return;
    try {
      await API.post(`/donor/appointments/${id}/cancel`);
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || "Could not cancel");
    }
  };

  const formatDate = (d) => {
    if (!d) return "—";
    try {
      return new Date(d).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return d;
    }
  };

  const slotLabel = (v) => TIME_SLOTS.find((t) => t.value === v)?.label || v;

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">Schedule a donation</h3>
        </div>

        {loading ? (
          <p style={{ color: "var(--text-muted)" }}>Loading blood banks…</p>
        ) : (
          <form className="request-form" onSubmit={handleSubmit}>
            <div className="form-row" style={{ flexWrap: "wrap", gap: "16px" }}>
              <div className="form-group" style={{ flex: "2 1 220px" }}>
                <label className="form-label">BLOOD BANK</label>
                <select
                  className="form-input"
                  value={form.bank_id}
                  onChange={(e) => setForm({ ...form, bank_id: e.target.value })}
                  required
                >
                  <option value="">Choose a center…</option>
                  {banks.map((b) => (
                    <option key={b.bank_id} value={b.bank_id}>
                      {b.name}
                      {b.latitude != null && b.longitude != null
                        ? ` (${Number(b.latitude).toFixed(2)}, ${Number(b.longitude).toFixed(2)})`
                        : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ flex: "1 1 160px" }}>
                <label className="form-label">DATE</label>
                <input
                  type="date"
                  className="form-input"
                  value={form.appointment_date}
                  onChange={(e) => setForm({ ...form, appointment_date: e.target.value })}
                  required
                />
              </div>

              <div className="form-group" style={{ flex: "1 1 200px" }}>
                <label className="form-label">TIME SLOT</label>
                <select
                  className="form-input"
                  value={form.time_slot}
                  onChange={(e) => setForm({ ...form, time_slot: e.target.value })}
                  required
                >
                  <option value="">Select time…</option>
                  {TIME_SLOTS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginTop: "12px" }}>
              <label className="form-label">NOTES (OPTIONAL)</label>
              <input
                type="text"
                className="form-input"
                placeholder="Any message for the center"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="action-btn"
              style={{ marginTop: "16px" }}
              disabled={submitting || banks.length === 0}
            >
              {submitting ? "Booking…" : "Confirm appointment"}
            </button>
            {banks.length === 0 && (
              <p style={{ marginTop: "12px", fontSize: "13px", color: "var(--text-muted)" }}>
                No blood banks are registered yet. Ask an admin to add a blood bank account.
              </p>
            )}
          </form>
        )}
      </div>

      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">My appointments</h3>
          <button type="button" className="action-btn-secondary" onClick={loadAll}>
            Refresh
          </button>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Center</th>
              <th>Date</th>
              <th>Slot</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ color: "var(--text-muted)" }}>
                  No appointments yet. Book one above.
                </td>
              </tr>
            ) : (
              appointments.map((a) => (
                <tr key={a.appointment_id}>
                  <td>
                    <strong>{a.bank_name}</strong>
                    <div style={{ fontSize: "12px", color: "#888" }}>{a.bank_phone}</div>
                  </td>
                  <td>{formatDate(a.appointment_date)}</td>
                  <td>{slotLabel(a.time_slot)}</td>
                  <td>
                    <span
                      className={`status-badge ${String(a.status).toLowerCase()}`}
                      style={{ textTransform: "uppercase", fontSize: "10px" }}
                    >
                      {a.status}
                    </span>
                  </td>
                  <td>
                    {a.status === "PENDING" ? (
                      <button
                        type="button"
                        className="btn-small danger"
                        onClick={() => cancelAppointment(a.appointment_id)}
                      >
                        Cancel
                      </button>
                    ) : (
                      <span style={{ color: "var(--text-muted)", fontSize: "12px" }}>—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">Upcoming drives (same centers)</h3>
        </div>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.5 }}>
          Book a slot using the form above. Blood banks confirm appointments in{" "}
          <strong>Manage requests</strong>. After you donate, the center records your donation and it
          appears in <strong>Donation history</strong>.
        </p>
      </div>
    </div>
  );
}

export default DonateBlood;
