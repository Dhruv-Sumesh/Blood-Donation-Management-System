import { useState, useEffect } from "react";
import "./DonorDashboard.css";
import { Link } from "react-router-dom";
import API from "../../../api/axios";

function DonorDashboard() {
  const [profile, setProfile] = useState({});
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, historyRes] = await Promise.all([
          API.get("/donor/profile"),
          API.get("/donor/history"),
        ]);
        const userRow = profileRes.data.profile || {};
        const donorRow = profileRes.data.details || {};
        setProfile({
          ...userRow,
          blood_grp: donorRow.blood_grp ?? userRow.blood_grp,
        });
        setHistory(historyRes.data.history || []);
      } catch(err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalDonations = history.length;
  // Let's assume their goal is 5
  const goalProgress = Math.min((totalDonations / 5) * 100, 100);

  return (
    <div className="dashboard-container">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="stat-card donor-hero-card">
          <div className="hero-content">
            <h2 style={{margin: '0 0 4px 0', fontSize: '24px'}}>{profile.name || "Donor"}</h2>
            <span style={{fontSize: '14px', opacity: 0.9}}>Blood Group: <strong style={{fontSize:'18px'}}>{profile.blood_grp || "Unknown"}</strong></span>
          </div>
          <div className="hero-icon">❤️</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon" style={{color: 'var(--brand-red)'}}>🩸</div>
          <div className="stat-value">{totalDonations}</div>
          <div className="stat-label">Total Donations</div>
        </div>

        <div className="stat-card">
          <div className="stat-label" style={{marginBottom: '12px', fontWeight: 'bold'}}>Next Goal: 5 Donations</div>
          <div className="progress-container">
            <div className="progress-bar" style={{width: `${goalProgress}%`}}></div>
          </div>
          <div style={{marginTop: '12px', fontSize: '13px', color: 'var(--text-muted)'}}>
            {5 - totalDonations > 0 ? `${5 - totalDonations} more to go!` : "Goal Achieved! 🎉"}
          </div>
        </div>
      </div>

      <div className="dashboard-content-grid" style={{gridTemplateColumns: '2fr 1fr'}}>
        <div className="card-section">
          <div className="section-header">
            <h3 className="section-title">Recent Donative Activity</h3>
            <Link to="/dashboard/history" className="action-btn-secondary" style={{textDecoration: 'none'}}>View All</Link>
          </div>
          
          <div className="timeline-container" style={{marginTop: '24px'}}>
            {loading ? <p>Loading...</p> : history.length === 0 ? <p>No donations yet.</p> : history.slice(0, 3).map((don, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-icon success">✓</div>
                <div className="timeline-content">
                  <div className="timeline-title">Donated {don.units_donated} Units at {don.name}</div>
                  <div className="timeline-meta">{new Date(don.donation_date).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-section" style={{backgroundColor: 'var(--brand-red)', color: 'white'}}>
          <h3 style={{marginTop: 0, marginBottom: '16px'}}>Ready to save a life?</h3>
          <p style={{marginBottom: '24px', opacity: 0.9, lineHeight: 1.5}}>
            Your blood type is currently in high demand at 3 nearby hospitals.
          </p>
          <Link to="/dashboard/donate" className="action-btn" style={{backgroundColor: 'white', color: 'var(--brand-red)', width: '100%', textAlign: 'center', display: 'block', textDecoration: 'none'}}>Schedule Donation</Link>
        </div>
      </div>
    </div>
  );
}

export default DonorDashboard;