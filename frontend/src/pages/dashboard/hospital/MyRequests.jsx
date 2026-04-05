import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./MyRequests.css";
import API from "../../../api/axios";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await API.get("/hospital/my-requests");
        if (res.data.success) {
          setRequests(res.data.requests);
        }
      } catch (err) {
        console.error("Fetch requests error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">All Blood Requests</h3>
          <button type="button" className="action-btn" onClick={() => navigate("/dashboard/request")}>
            + New Request
          </button>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Blood Group</th>
              <th>Units</th>
              <th>Target Bank</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7">Loading requests...</td></tr>
            ) : requests.length === 0 ? (
              <tr><td colSpan="7">No requests found.</td></tr>
            ) : (
              requests.map((req) => (
                <tr key={req.request_id}>
                  <td>{req.request_id}</td>
                  <td><span className="blood-group-badge">{req.blood_grp}</span></td>
                  <td>{req.units_needed}</td>
                  <td>{req.bank_name || "Any"}</td>
                  <td>
                    <div className="priority-dots">
                       <span className="dot active"></span>
                       {req.urgency_level === 'URGENT' || req.urgency_level === 'CRITICAL' ? <span className="dot active med"></span> : <span className="dot"></span>}
                       {req.urgency_level === 'CRITICAL' ? <span className="dot active"></span> : <span className="dot"></span>}
                    </div>
                  </td>
                  <td><span className={`status-badge ${req.status.toLowerCase()}`}>{req.status.toUpperCase()}</span></td>
                  <td>
                    {req.status === 'PENDING' ? (
                      <button className="outline-btn">Cancel</button>
                    ) : req.status === 'DISPATCHED' ? (
                      <button className="action-btn-secondary">Confirm Receipt</button>
                    ) : (
                      <span className="empty-cell">—</span>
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

export default MyRequests;
