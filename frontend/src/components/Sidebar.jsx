import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

const roleLabels = {
  donor: "Donor",
  hospital: "Hospital",
  blood_bank: "Blood Bank",
  admin: "Administrator",
};

function initialsFromName(name) {
  if (!name || typeof name !== "string") return "?";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function Sidebar() {
  const [userType, setUserType] = useState("");
  const location = useLocation();
  const { logout, userProfile, refreshUserProfile } = useAuth();

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await API.get("/profile/status");
        setUserType(res.data.user_type);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, []);

  useEffect(() => {
    refreshUserProfile();
  }, [location.pathname, refreshUserProfile]);

  const displayName = userProfile?.name?.trim() || "Loading…";
  const displayRole = roleLabels[userProfile?.user_type || userType] || "User";
  const displayInitials = userProfile?.name ? initialsFromName(userProfile.name) : "…";

  const profile = {
    initials: displayInitials,
    name: displayName,
    role: displayRole,
  };

  const effectiveUserType = userProfile?.user_type || userType;

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-drop">🩸</span> BloodBridge
      </div>

      <div className="user-profile-card">
        <div className="user-avatar">{profile.initials}</div>
        <div className="user-details">
          <span className="user-name">{profile.name}</span>
          <span className="user-role">{profile.role}</span>
        </div>
      </div>

      <div className="nav-section-title">NAVIGATION</div>

      <ul className="nav-list">
        <li className="nav-item">
          <Link to="/dashboard" className={location.pathname === "/dashboard" ? "active" : ""}>
            <span className="nav-icon">📊</span> Dashboard
          </Link>
        </li>

        {effectiveUserType === "hospital" && (
          <>
            <li className="nav-item">
              <Link to="/dashboard/request" className={location.pathname.includes("/dashboard/request") ? "active" : ""}>
                <span className="nav-icon">🩸</span> Request Blood
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/dashboard/my-requests" className={location.pathname.includes("/dashboard/my-requests") ? "active" : ""}>
                <span className="nav-icon">📋</span> My Requests
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/dashboard/find-banks" className={location.pathname.includes("/dashboard/find-banks") ? "active" : ""}>
                <span className="nav-icon">🔍</span> Find Blood Banks
              </Link>
            </li>
          </>
        )}

        {effectiveUserType === "donor" && (
          <>
            <li className="nav-item">
              <Link to="/dashboard/donate" className={location.pathname.includes("/dashboard/donate") ? "active" : ""}>
                <span className="nav-icon">❤️</span> Donate Blood
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/dashboard/history" className={location.pathname.includes("/dashboard/history") ? "active" : ""}>
                <span className="nav-icon">📋</span> Donation History
              </Link>
            </li>
          </>
        )}

        {effectiveUserType === "blood_bank" && (
          <>
            <li className="nav-item">
              <Link to="/dashboard/inventory" className={location.pathname.includes("/dashboard/inventory") ? "active" : ""}>
                <span className="nav-icon">📦</span> Inventory
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/dashboard/manage-requests" className={location.pathname.includes("/dashboard/manage-requests") ? "active" : ""}>
                <span className="nav-icon">📥</span> Manage Requests
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/dashboard/record-donation" className={location.pathname.includes("/dashboard/record-donation") ? "active" : ""}>
                <span className="nav-icon">✚</span> Record Donation
              </Link>
            </li>
          </>
        )}

        {effectiveUserType === "admin" && (
          <>
            <li className="nav-item">
              <Link to="/dashboard/manage-users" className={location.pathname.includes("/dashboard/manage-users") ? "active" : ""}>
                <span className="nav-icon">👥</span> Manage Users
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/dashboard/hospitals" className={location.pathname.includes("/dashboard/hospitals") ? "active" : ""}>
                <span className="nav-icon">🏥</span> Hospitals
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/dashboard/blood-banks" className={location.pathname.includes("/dashboard/blood-banks") ? "active" : ""}>
                <span className="nav-icon">🏦</span> Blood Banks
              </Link>
            </li>
          </>
        )}
      </ul>

      <div className="sign-out-container">
        <button onClick={logout} className="sign-out-btn">
          <span>←</span> Sign Out
        </button>
      </div>
    </div>
  );
}

export default Sidebar;