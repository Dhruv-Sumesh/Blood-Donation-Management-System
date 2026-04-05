import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HospitalDashboard.css";
import "../admin/AdminCommon.css";
import API from "../../../api/axios";

function FindBloodBanks() {
  const navigate = useNavigate();
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanks = async () => {
      try {
        const res = await API.get("/hospital/nearby-banks");
        if (res.data.success) {
          setBanks(res.data.banks);
        }
      } catch (err) {
        console.error("Fetch banks error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBanks();
  }, []);

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">Directory of Partner Blood Banks</h3>
        </div>
        
        <table className="data-table">
          <thead>
            <tr>
              <th>Bank Name</th>
              <th>Contact Email</th>
              <th>Location (Lat/Lng)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4">Loading nearby banks...</td></tr>
            ) : banks.length === 0 ? (
              <tr><td colSpan="4">No partner banks found.</td></tr>
            ) : (
              banks.map((bank) => (
                <tr key={bank.bank_id}>
                  <td>{bank.name}</td>
                  <td>{bank.email}</td>
                  <td>📍 {bank.latitude || "?"}, {bank.longitude || "?"}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-small action-btn"
                      onClick={() =>
                        navigate("/dashboard/request", { state: { preselectBankId: bank.bank_id } })
                      }
                    >
                      Request blood
                    </button>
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

export default FindBloodBanks;
