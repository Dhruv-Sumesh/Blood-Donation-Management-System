import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "./Login.css";

const initialForm = {
  name: "",
  email: "",
  phone_no: "",
  password: "",
  user_type: "donor",
  blood_grp: "",
  dob: "",
  latitude: "",
  longitude: "",
};

function Signup() {
  const [form, setForm] = useState(initialForm);
  const navigate = useNavigate();

  const setRole = (user_type) => {
    setForm({
      ...initialForm,
      user_type,
      name: form.name,
      email: form.email,
      phone_no: form.phone_no,
      password: form.password,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone_no: form.phone_no.trim(),
      password: form.password,
      user_type: form.user_type,
    };

    if (form.user_type === "donor") {
      payload.blood_grp = form.blood_grp;
      payload.dob = form.dob;
    } else if (form.user_type === "hospital" || form.user_type === "blood_bank") {
      payload.latitude = form.latitude;
      payload.longitude = form.longitude;
    }

    try {
      const res = await API.post("/auth/signup", payload);
      alert(res.data?.message || "Signup successful! You can now login using your email.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.message || err.message || "Signup failed";
      alert(`Error: ${errorMsg}`);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card" style={{ padding: "32px 48px", width: "min(520px, 100%)" }}>
        <h1 className="login-title">Create Account</h1>
        <p className="login-subtitle">Sign up to join BloodBridge — profile details depend on your role</p>

        <form onSubmit={handleSubmit}>
          <div className="role-selector" style={{ gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
            <button
              type="button"
              className={`role-btn ${form.user_type === "donor" ? "active" : ""}`}
              style={{ fontSize: "12px", padding: "8px 4px" }}
              onClick={() => setRole("donor")}
            >
              Donor
            </button>
            <button
              type="button"
              className={`role-btn ${form.user_type === "hospital" ? "active" : ""}`}
              style={{ fontSize: "12px", padding: "8px 4px" }}
              onClick={() => setRole("hospital")}
            >
              Hosp.
            </button>
            <button
              type="button"
              className={`role-btn ${form.user_type === "blood_bank" ? "active" : ""}`}
              style={{ fontSize: "12px", padding: "8px 4px" }}
              onClick={() => setRole("blood_bank")}
            >
              Bank
            </button>
            <button
              type="button"
              className={`role-btn ${form.user_type === "admin" ? "active" : ""}`}
              style={{ fontSize: "12px", padding: "8px 4px" }}
              onClick={() => setRole("admin")}
            >
              Admin
            </button>
          </div>

          <div className="form-group" style={{ marginBottom: "16px" }}>
            <label className="form-label">FULL NAME</label>
            <input
              type="text"
              name="name"
              className="form-input"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: "16px" }}>
            <label className="form-label">EMAIL ADDRESS</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: "16px" }}>
            <label className="form-label">PHONE NUMBER</label>
            <input
              type="text"
              name="phone_no"
              className="form-input"
              placeholder="+1 234 567 890"
              value={form.phone_no}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: "24px" }}>
            <label className="form-label">PASSWORD</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {form.user_type === "donor" && (
            <>
              <p className="login-subtitle" style={{ textAlign: "left", marginBottom: "12px", fontSize: "13px" }}>
                Donor profile
              </p>
              <div className="form-group" style={{ marginBottom: "16px" }}>
                <label className="form-label">BLOOD GROUP</label>
                <select
                  name="blood_grp"
                  className="form-input"
                  value={form.blood_grp}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select blood group</option>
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
              <div className="form-group" style={{ marginBottom: "24px" }}>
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
            </>
          )}

          {(form.user_type === "hospital" || form.user_type === "blood_bank") && (
            <>
              <p className="login-subtitle" style={{ textAlign: "left", marginBottom: "12px", fontSize: "13px" }}>
                {form.user_type === "hospital" ? "Hospital" : "Blood bank"} location (used for maps and matching)
              </p>
              <div className="form-group" style={{ marginBottom: "16px" }}>
                <label className="form-label">LATITUDE</label>
                <input
                  type="text"
                  name="latitude"
                  className="form-input"
                  placeholder="e.g. 12.9716"
                  value={form.latitude}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: "24px" }}>
                <label className="form-label">LONGITUDE</label>
                <input
                  type="text"
                  name="longitude"
                  className="form-input"
                  placeholder="e.g. 77.5946"
                  value={form.longitude}
                  onChange={handleChange}
                  required
                />
              </div>
            </>
          )}

          {form.user_type === "admin" && (
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-muted, #6b7280)",
                marginBottom: "24px",
                lineHeight: 1.5,
              }}
            >
              Admin accounts only need the details above. After registration you can sign in and use the admin dashboard.
            </p>
          )}

          <button type="submit" className="submit-btn" style={{ marginTop: 0 }}>
            Register →
          </button>
        </form>

        <div className="signup-link-container">
          Already have an account?{" "}
          <Link to="/login" className="signup-link">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
