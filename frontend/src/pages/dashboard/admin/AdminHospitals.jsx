import { useEffect, useState } from "react";
import "../hospital/HospitalDashboard.css";
import "./AdminCommon.css";
import API from "../../../api/axios";

function AdminHospitals() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/admin/hospitals")
      .then((res) => {
        if (res.data.success) setHospitals(res.data.hospitals || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">Registered hospitals</h3>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Hospital ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Coordinates</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5">Loading…</td>
              </tr>
            ) : hospitals.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ color: "var(--text-muted)" }}>
                  No hospitals in the database.
                </td>
              </tr>
            ) : (
              hospitals.map((h) => (
                <tr key={h.hospital_id}>
                  <td>{h.hospital_id}</td>
                  <td>{h.name}</td>
                  <td>{h.email}</td>
                  <td>{h.phone_no}</td>
                  <td>
                    {h.latitude != null && h.longitude != null
                      ? `${Number(h.latitude).toFixed(4)}, ${Number(h.longitude).toFixed(4)}`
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

export default AdminHospitals;
