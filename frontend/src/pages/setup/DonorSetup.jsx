import { useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
import "../auth/Login.css";

function DonorSetup() {
  const [form, setForm] = useState({
    blood_grp: "",
    dob: ""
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
      await API.post("/api/setup/donor", form);

      alert("Profile completed");
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Failed to save profile");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card" style={{ padding: "32px 48px", width: "460px" }}>
        <h1 className="login-title">Complete Donor Profile</h1>
        <p className="login-subtitle">Finalize your details before continuing</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label className="form-label">BLOOD GROUP</label>
            <select
              name="blood_grp"
              className="form-input"
              value={form.blood_grp}
              onChange={handleChange}
              required
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label className="form-label">DATE OF BIRTH</label>
            <input
              type="date"
              name="dob"
              className="form-input"
              value={form.dob}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn" style={{ marginTop: 0 }}>Save Profile →</button>
        </form>
      </div>
    </div>
  );
}

export default DonorSetup;