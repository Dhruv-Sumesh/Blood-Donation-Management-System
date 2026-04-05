import { useEffect, useState } from "react";
import "../hospital/HospitalDashboard.css";
import "./AdminCommon.css";
import API from "../../../api/axios";

function AdminBloodBanks() {
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/admin/blood-banks")
      .then((res) => {
        if (res.data.success) setBanks(res.data.blood_banks || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">Registered blood banks</h3>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Bank ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Stock (units)</th>
              <th>Coordinates</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5">Loading…</td>
              </tr>
            ) : banks.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ color: "var(--text-muted)" }}>
                  No blood banks in the database.
                </td>
              </tr>
            ) : (
              banks.map((b) => (
                <tr key={b.bank_id}>
                  <td>{b.bank_id}</td>
                  <td>{b.name}</td>
                  <td>{b.email}</td>
                  <td>{b.total_units != null ? b.total_units : "—"}</td>
                  <td>
                    {b.latitude != null && b.longitude != null
                      ? `${Number(b.latitude).toFixed(4)}, ${Number(b.longitude).toFixed(4)}`
                      : "—"}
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

export default AdminBloodBanks;
