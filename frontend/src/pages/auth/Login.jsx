import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

function Login() {
    const [form, setForm] = useState({
        identifier: "",
        password: ""
    });
    
    // UI state for the role selector, might not be needed by backend if identifier is unique
    const [role, setRole] = useState("donor");

    const { login } = useAuth();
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
            const res = await API.post("/auth/login", form);

            login(res.data.token);
            const profile = await API.get("/profile/status");

            if (!profile.data.profile_complete) {
                if (profile.data.user_type === "donor") {
                    navigate("/setup/donor");
                } else if (profile.data.user_type === "hospital") {
                    navigate("/setup/hospital");
                }
                else if (profile.data.user_type === "blood_bank") {
                    navigate("/setup/bloodbank");
                }
            } else {
                navigate("/dashboard");
            }

        } catch (err) {
            console.error(err);
            alert("Login failed");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1 className="login-title">Welcome back</h1>
                <p className="login-subtitle">Sign in to continue to your dashboard</p>

                <div className="role-selector">
                    <button type="button" className={`role-btn ${role === 'donor' ? 'active' : ''}`} onClick={() => setRole('donor')}>🙋‍♂️ Donor</button>
                    <button type="button" className={`role-btn ${role === 'hospital' ? 'active' : ''}`} onClick={() => setRole('hospital')}>🏥 Hospital</button>
                    <button type="button" className={`role-btn ${role === 'bloodbank' ? 'active' : ''}`} onClick={() => setRole('bloodbank')}>🏦 Blood Bank</button>
                    <button type="button" className={`role-btn ${role === 'admin' ? 'active' : ''}`} onClick={() => setRole('admin')}>⚙️ Admin</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">EMAIL OR USER ID</label>
                        <input
                            type="text"
                            name="identifier"
                            className="form-input"
                            placeholder="Enter email or user ID"
                            value={form.identifier}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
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

                    <button type="submit" className="submit-btn">Sign In →</button>
                </form>

                <div className="signup-link-container">
                    Don't have an account? <Link to="/signup" className="signup-link">Signup</Link>
                </div>
            </div>
        </div>
    );
}

export default Login;