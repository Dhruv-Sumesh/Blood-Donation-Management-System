import { useState, useEffect } from "react";
import "../hospital/HospitalDashboard.css";
import "../admin/AdminCommon.css";
import API from "../../../api/axios";

function ManageRequests() {
  const [requests, setRequests] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [reqRes, apptRes] = await Promise.all([
        API.get("/bloodbank/requests"),
        API.get("/bloodbank/donor-appointments"),
      ]);
      if (reqRes.data.success) setRequests(reqRes.data.requests || []);
      if (apptRes.data.success) setAppointments(apptRes.data.appointments || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await API.post(`/bloodbank/requests/${id}/status`, { status });
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update request");
    }
  };

  const handleAppointmentStatus = async (id, status) => {
    try {
      await API.post(`/bloodbank/donor-appointments/${id}/status`, { status });
      fetchAll();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update appointment");
    }
  };

  const reqStatusClass = (s) => String(s || "").toLowerCase();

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

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">Hospital blood requests</h3>
          <button type="button" className="action-btn-secondary" onClick={fetchAll}>
            Refresh
          </button>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Hospital</th>
              <th>Blood type</th>
              <th>Units</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6">Loading…</td>
              </tr>
            ) : requests.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ color: "var(--text-muted)" }}>
                  No hospital requests (or Blood_Request table not created).
                </td>
              </tr>
            ) : (
              requests.map((req) => (
                <tr key={req.request_id}>
                  <td>{req.request_id}</td>
                  <td>{req.hospital_name}</td>
                  <td>{req.blood_grp}</td>
                  <td>{req.units_needed}</td>
                  <td>
                    <span className={`status-badge ${reqStatusClass(req.status)}`}>
                      {String(req.status || "").toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {req.status === "PENDING" ? (
                      <div className="action-btn-group">
                        <button
                          type="button"
                          className="btn-small"
                          onClick={() => handleStatusChange(req.request_id, "APPROVED")}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="btn-small danger"
                          onClick={() => handleStatusChange(req.request_id, "REJECTED")}
                        >
                          Reject
                        </button>
                      </div>
                    ) : req.status === "APPROVED" ? (
                      <button
                        type="button"
                        className="btn-small action-btn-secondary"
                        onClick={() => handleStatusChange(req.request_id, "DISPATCHED")}
                      >
                        Dispatch
                      </button>
                    ) : (
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="card-section" style={{ marginTop: "24px" }}>
        <div className="section-header">
          <h3 className="section-title">Donor appointments</h3>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Donor</th>
              <th>Group</th>
              <th>Date</th>
              <th>Slot</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {!loading && appointments.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ color: "var(--text-muted)" }}>
                  No donor appointments.
                </td>
              </tr>
            ) : (
              appointments.map((a) => (
                <tr key={a.appointment_id}>
                  <td>{a.appointment_id}</td>
                  <td>
                    <strong>{a.donor_name}</strong>
                    <div style={{ fontSize: "11px", color: "#888" }}>{a.donor_email}</div>
                  </td>
                  <td>{a.blood_grp || "—"}</td>
                  <td>{formatDate(a.appointment_date)}</td>
                  <td>{a.time_slot}</td>
                  <td>
                    <span className={`status-badge ${reqStatusClass(a.status)}`}>
                      {String(a.status || "").toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {a.status === "PENDING" && (
                      <div className="action-btn-group">
                        <button
                          type="button"
                          className="btn-small"
                          onClick={() => handleAppointmentStatus(a.appointment_id, "CONFIRMED")}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          className="btn-small danger"
                          onClick={() => handleAppointmentStatus(a.appointment_id, "REJECTED")}
                        >
                          Reject
                        </button>
                      </div>
                    )}
                    {a.status === "CONFIRMED" && (
                      <button
                        type="button"
                        className="btn-small action-btn-secondary"
                        onClick={() => handleAppointmentStatus(a.appointment_id, "COMPLETED")}
                      >
                        Mark completed
                      </button>
                    )}
                    {a.status !== "PENDING" && a.status !== "CONFIRMED" && (
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageRequests;
