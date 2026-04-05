import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./RequestBlood.css";
import API from "../../../api/axios";

function RequestBlood() {
  const [form, setForm] = useState({
    blood_grp: "O+",
    units_needed: "",
    urgency_level: "NORMAL",
    bank_id: "" // from available banks table
  });

  const [banks, setBanks] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    API.get("/hospital/nearby-banks")
       .then(res => setBanks(res.data.banks || []))
       .catch(console.error);
  }, []);

  useEffect(() => {
    const id = location.state?.preselectBankId;
    if (id) {
      setForm((f) => ({ ...f, bank_id: id }));
    }
  }, [location.state]);

  const handleSubmit = async () => {
    if(!form.bank_id) return alert("Please select a bank to request from!");
    try {
      const res = await API.post("/hospital/request-blood", {
        ...form,
        units_needed: Number(form.units_needed) || 0,
      });
      if(res.data.success) {
        alert("Request placed successfully!");
        navigate("/dashboard/my-requests");
      }
    } catch(err) {
      alert("Failed to submit request: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">New Blood Request</h3>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>Blood Group Required</label>
            <select className="form-control" value={form.blood_grp} onChange={e => setForm({...form, blood_grp: e.target.value})}>
              <option>O+</option>
              <option>O-</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
            </select>
          </div>
          <div className="form-group">
            <label>Units Required</label>
            <input type="number" className="form-control" placeholder="e.g. 4" value={form.units_needed} onChange={e => setForm({...form, units_needed: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Priority Level</label>
            <select className="form-control" value={form.urgency_level} onChange={e => setForm({...form, urgency_level: e.target.value})}>
              <option value="CRITICAL">1 — Critical</option>
              <option value="URGENT">2 — Urgent</option>
              <option value="NORMAL">3 — Normal</option>
            </select>
          </div>
        </div>
        
        <div style={{marginTop: '16px'}}>
          <button className="action-btn" onClick={handleSubmit}>Submit Request</button>
        </div>

        <div className="section-divider"></div>
        <div className="section-header" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <h3 className="section-title" style={{ fontSize: '16px' }}>Select Available Partner Bank</h3>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Blood Bank Name</th>
              <th>Location</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {banks.map((bank) => (
              <tr key={bank.bank_id} style={form.bank_id === bank.bank_id ? {backgroundColor: '#FEF2F2'} : {}}>
                <td>{bank.name}</td>
                <td>{bank.latitude}, {bank.longitude}</td>
                <td>
                  <button 
                    className={form.bank_id === bank.bank_id ? "action-btn" : "outline-btn"}
                    onClick={() => setForm({...form, bank_id: bank.bank_id})}
                  >
                    {form.bank_id === bank.bank_id ? "Selected" : "Select Bank"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default RequestBlood;
