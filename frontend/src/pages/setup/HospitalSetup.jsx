import { useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "../auth/Login.css";

function HospitalSetup() {
  const [form, setForm] = useState({
    latitude: "",
    longitude: "",
    owns_bank: false,

    bank_name: "",
    bank_email: "",
    bank_phone: "",
    bank_password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/api/setup/donor", form);

      alert("Setup complete");
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Failed to setup");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card" style={{ padding: "32px 48px", width: "460px", maxHeight: "90vh", overflowY: "auto" }}>
        <h1 className="login-title">Hospital Setup</h1>
        <p className="login-subtitle">Configure your hospital location and linked bank</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label className="form-label">LATITUDE</label>
            <input
              type="text"
              name="latitude"
              className="form-input"
              placeholder="e.g. 11.2588"
              value={form.latitude}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label className="form-label">LONGITUDE</label>
            <input
              type="text"
              name="longitude"
              className="form-input"
              placeholder="e.g. 75.7804"
              value={form.longitude}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="checkbox"
              name="owns_bank"
              id="owns_bank"
              checked={form.owns_bank}
              onChange={handleChange}
              style={{ width: '16px', height: '16px', cursor: 'pointer' }}
            />
            <label htmlFor="owns_bank" className="form-label" style={{ marginBottom: 0, cursor: 'pointer' }}>OWNS A BLOOD BANK?</label>
          </div>

          {form.owns_bank && (
            <div style={{ backgroundColor: '#F9FAFB', padding: '16px', borderRadius: '8px', marginBottom: '24px', border: '1px solid #EAEAEA' }}>
              <h4 style={{ fontSize: '13px', fontWeight: 'bold', marginBottom: '16px', color: '#111827' }}>Linked Blood Bank Details</h4>
              
              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label className="form-label">BANK NAME</label>
                <input
                  type="text"
                  name="bank_name"
                  className="form-input"
                  placeholder="Blood Bank Name"
                  value={form.bank_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label className="form-label">BANK EMAIL</label>
                <input
                  type="email"
                  name="bank_email"
                  className="form-input"
                  placeholder="bank@example.com"
                  value={form.bank_email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label className="form-label">BANK PHONE</label>
                <input
                  type="text"
                  name="bank_phone"
                  className="form-input"
                  placeholder="Phone number"
                  value={form.bank_phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '0' }}>
                <label className="form-label">BANK PASSWORD</label>
                <input
                  type="password"
                  name="bank_password"
                  className="form-input"
                  placeholder="••••••••"
                  value={form.bank_password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          )}

          <button type="submit" className="submit-btn" style={{ marginTop: 0 }}>Complete Setup →</button>
        </form>
      </div>
    </div>
  );
}

export default HospitalSetup;