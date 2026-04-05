import { useState, useEffect } from "react";
import "./DonorDashboard.css";
import API from "../../../api/axios";

function DonationHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/donor/history")
       .then(res => setHistory(res.data.history || []))
       .catch(console.error)
       .finally(() => setLoading(false));
  }, []);

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">My Donation History</h3>
        </div>
        
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Blood Bank / Location</th>
              <th>Units Donated</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4">Loading...</td></tr>
            ) : history.length === 0 ? (
              <tr><td colSpan="4">No donations on record.</td></tr>
            ) : history.map((don, i) => (
               <tr key={i}>
                 <td>{new Date(don.donation_date).toLocaleDateString()}</td>
                 <td>{don.name}</td>
                 <td>{don.units_donated} Unit(s)</td>
                 <td><span className="status-badge fulfilled">VERIFIED</span></td>
               </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DonationHistory;
