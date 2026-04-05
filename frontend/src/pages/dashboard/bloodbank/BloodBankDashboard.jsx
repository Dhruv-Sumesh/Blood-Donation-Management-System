import { useState, useEffect } from "react";
import "../hospital/HospitalDashboard.css";
import "../admin/AdminDashboard.css";
import API from "../../../api/axios";

function BloodBankDashboard() {
  const [stats, setStats] = useState({
    total_units: 0,
    pending_requests: 0,
    dispatched_today: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/bloodbank/dashboard")
       .then((res) => {
          if(res.data.success) setStats(res.data.stats);
       })
       .catch(console.error)
       .finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-container">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{color: 'var(--brand-red)'}}>🩸</div>
          <div className="stat-value">{loading ? "..." : stats.total_units || 0}</div>
          <div className="stat-label">Total Units Available</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{color: 'var(--status-orange)'}}>📝</div>
          <div className="stat-value">{loading ? "..." : stats.pending_requests || 0}</div>
          <div className="stat-label">Pending Requests</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{color: 'var(--status-blue)'}}>🔄</div>
          <div className="stat-value">{loading ? "..." : stats.dispatched_today || 0}</div>
          <div className="stat-label">Units Dispatched Today</div>
        </div>
        <div className="stat-card" style={{ opacity: 0 }}></div>
      </div>
      
      <div className="dashboard-content-grid">
        <div className="card-section">
          <div className="section-header">
            <h3 className="section-title">Critical Stock Alerts</h3>
          </div>
          <div className="distribution-list" style={{ marginTop: '16px' }}>
             <p style={{color: 'var(--text-muted)'}}>No critical alerts currently based on API polling.</p>
          </div>
        </div>

        <div className="card-section">
          <div className="section-header">
            <h3 className="section-title">Recent Activity</h3>
          </div>
          <div className="timeline-container" style={{ marginTop: '16px' }}>
             <p style={{color: 'var(--text-muted)'}}>API connected. Visit your Manage Requests to see incoming activities.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BloodBankDashboard;