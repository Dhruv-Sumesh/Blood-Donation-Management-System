import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./HospitalDashboard.css";
import API from "../../../api/axios";

function HospitalDashboard() {
  const [stats, setStats] = useState({
    total_requests: 0,
    pending_requests: 0,
    fulfilled_requests: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/hospital/dashboard");
        if (res.data.success) {
          setStats(res.data.stats);
        }
      } catch (err) {
        console.error("Dashboard fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  return (
    <div className="dashboard-container">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏥</div>
          <div className="stat-value">{loading ? "..." : stats.total_requests || 0}</div>
          <div className="stat-label">Total Requests</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-value">{loading ? "..." : stats.pending_requests || 0}</div>
          <div className="stat-label">Pending Requests</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{loading ? "..." : stats.fulfilled_requests || 0}</div>
          <div className="stat-label">Fulfilled Requests</div>
        </div>
        <div className="stat-card" style={{ opacity: 0 }}>
          {/* Spacer */}
        </div>
      </div>
      <div className="dashboard-content-grid">
        <div className="card-section">
          <div className="section-header">
            <h3 className="section-title">Nearby Blood Banks</h3>
          </div>
          <div className="list-container">
            <div className="list-item">
              <div>
                <div className="item-info-title">LifeSource Blood Bank</div>
                <div className="item-info-subtitle">📍 2.3 km away</div>
              </div>
              <div className="stock-badge high">High Stock</div>
            </div>
            <div className="list-item">
              <div>
                <div className="item-info-title">City Blood Center</div>
                <div className="item-info-subtitle">📍 4.1 km away</div>
              </div>
              <div className="stock-badge medium">Medium Stock</div>
            </div>
            <div className="list-item">
              <div>
                <div className="item-info-title">Regional Blood Bank</div>
                <div className="item-info-subtitle">📍 8.7 km away</div>
              </div>
              <div className="stock-badge high">High Stock</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HospitalDashboard;