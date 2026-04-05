import { useEffect, useState } from "react";
import "../hospital/HospitalDashboard.css";
import "./AdminCommon.css";
import API from "../../../api/axios";

function AdminManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  const load = () => {
    setLoading(true);
    API.get("/admin/users")
      .then((res) => {
        if (res.data.success) setUsers(res.data.users || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = users.filter((u) => {
    if (!q.trim()) return true;
    const s = q.toLowerCase();
    return (
      (u.name && u.name.toLowerCase().includes(s)) ||
      (u.email && u.email.toLowerCase().includes(s)) ||
      (u.user_id && u.user_id.toLowerCase().includes(s))
    );
  });

  return (
    <div className="request-blood-container">
      <div className="card-section">
        <div className="section-header">
          <h3 className="section-title">All users</h3>
          <div className="admin-table-filters">
            <input
              type="text"
              className="search-input"
              placeholder="Search by name, email, ID…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="button" className="action-btn" onClick={load}>
              Refresh
            </button>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6">Loading…</td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ color: "var(--text-muted)" }}>
                  No users match.
                </td>
              </tr>
            ) : (
              filtered.map((u) => (
                <tr key={u.user_id}>
                  <td>{u.user_id}</td>
                  <td>{u.name}</td>
                  <td>
                    <span className="role-badge">{u.user_type}</span>
                  </td>
                  <td>
                    <span style={{ color: "#666" }}>{u.email}</span>
                  </td>
                  <td>{u.phone_no}</td>
                  <td>
                    {u.created_dt
                      ? new Date(u.created_dt).toLocaleDateString()
                      : "—"}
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

export default AdminManageUsers;
