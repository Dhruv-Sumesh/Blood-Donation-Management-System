import { useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === "/dashboard") return "Dashboard";
    if (path.includes("request")) return "Request Blood";
    if (path.includes("my-requests")) return "My Requests";
    if (path.includes("find-banks")) return "Find Blood Banks";
    if (path.includes("donate")) return "Donate Blood";
    if (path.includes("history")) return "Donation History";
    if (path.includes("inventory")) return "Inventory";
    if (path.includes("manage-requests")) return "Manage Requests";
    if (path.includes("record-donation")) return "Record Donation";
    return "Dashboard";
  };

  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="navbar">
      <h2 className="navbar-title">{getPageTitle()}</h2>

      <div className="navbar-status">
        <span className="status-dot"></span>
        <span>System Online | {today}</span>
      </div>
    </div>
  );
}

export default Navbar;