import { useEffect, useState } from "react";
import "../hospital/HospitalDashboard.css";
import "./AdminDashboard.css";
import API from "../../../api/axios";

function AdminDashboard() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/admin/overview")
      .then((res) => {
        if (res.data.success) setOverview(res.data.overview);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const o = overview || {};
  const totalStock =
    o.total_stock_units != null ? o.total_stock_units : "—";

  return (
    <div className="admin-dashboard-container">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{loading ? "…" : o.total_users ?? 0}</div>
          <div className="stat-label">Registered users</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏥</div>
          <div className="stat-value">{loading ? "…" : o.hospitals ?? 0}</div>
          <div className="stat-label">Hospitals</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏦</div>
          <div className="stat-value">{loading ? "…" : o.blood_banks ?? 0}</div>
          <div className="stat-label">Blood banks</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ color: "var(--status-blue)" }}>
            💧
          </div>
          <div className="stat-value">{loading ? "…" : totalStock}</div>
          <div className="stat-label">Stock units (all banks)</div>
        </div>
      </div>

      <div className="dashboard-content-grid">
        <div className="card-section">
          <div className="section-header">
            <h3 className="section-title">Accounts by role</h3>
          </div>
          <div className="distribution-list" style={{ marginTop: "16px" }}>
            <div className="dist-item">
              <div className="dist-header">
                <span>Donors</span>
                <span>{o.donors ?? 0}</span>
              </div>
            </div>
            <div className="dist-item">
              <div className="dist-header">
                <span>Hospitals</span>
                <span>{o.hospitals ?? 0}</span>
              </div>
            </div>
            <div className="dist-item">
              <div className="dist-header">
                <span>Blood banks</span>
                <span>{o.blood_banks ?? 0}</span>
              </div>
            </div>
            <div className="dist-item">
              <div className="dist-header">
                <span>Admins</span>
                <span>{o.admins ?? 0}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card-section">
          <div className="section-header">
            <h3 className="section-title">Admin tools</h3>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", lineHeight: 1.6 }}>
            Use <strong>Manage users</strong>, <strong>Hospitals</strong>, and <strong>Blood banks</strong> in the sidebar
            to inspect live data from the database. User accounts are created through signup.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
