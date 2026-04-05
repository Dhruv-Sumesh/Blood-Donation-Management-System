import { useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "../auth/Login.css";

function BloodBankSetup() {
  const [form, setForm] = useState({
    latitude: "",
    longitude: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/api/setup/bloodbank", form);

      alert("Setup complete");
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Failed to setup");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card" style={{ padding: "32px 48px", width: "460px" }}>
        <h1 className="login-title">Blood Bank Setup</h1>
        <p className="login-subtitle">Configure your blood bank location</p>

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

          <div className="form-group" style={{ marginBottom: '24px' }}>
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

          <button type="submit" className="submit-btn" style={{ marginTop: 0 }}>Complete Setup →</button>
        </form>
      </div>
    </div>
  );
}

export default BloodBankSetup;