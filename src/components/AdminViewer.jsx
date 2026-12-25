// ─── ADMIN VIEWER ────────────────────────────────────────────────────────────
// Shows all stored usernames and passwords in a table.
// Access by visiting: http://localhost:5173 and pressing Ctrl+Shift+A
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { getAllUsers, getAllLoginEvents } from "../data/storage";

export default function AdminViewer({ onClose }) {
  const [users, setUsers]   = useState([]);
  const [events, setEvents] = useState([]);
  const [tab, setTab]       = useState("users");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUsers(getAllUsers());
    setEvents(getAllLoginEvents());
    setLoading(false);
  }, []);

  return (
    <div className="admin-overlay">
      <div className="admin-panel">

        {/* Header */}
        <div className="admin-header">
          <h2 className="admin-title">🗄️ Database Viewer</h2>
          <button className="admin-close" onClick={onClose}>✕ Close</button>
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          <button
            className={`admin-tab ${tab === "users" ? "admin-tab--active" : ""}`}
            onClick={() => setTab("users")}
          >
            Users ({users.length})
          </button>
          <button
            className={`admin-tab ${tab === "events" ? "admin-tab--active" : ""}`}
            onClick={() => setTab("events")}
          >
            All Login Attempts ({events.length})
          </button>
        </div>

        {/* Content */}
        <div className="admin-content">
          {loading ? (
            <p className="admin-empty">Loading database...</p>
          ) : tab === "users" ? (
            users.length === 0 ? (
              <p className="admin-empty">No users stored yet.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Username</th>
                      <th>Password</th>
                      <th>First Login</th>
                      <th>Login Count</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td>{u.id}</td>
                        <td><strong>{u.username}</strong></td>
                        <td className="admin-password">{u.password}</td>
                        <td>{new Date(u.first_login_at).toLocaleString()}</td>
                        <td>{u.login_count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : (
            events.length === 0 ? (
              <p className="admin-empty">No login events recorded yet.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Username</th>
                      <th>Password</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((e) => (
                      <tr key={e.id}>
                        <td>{e.id}</td>
                        <td><strong>{e.username}</strong></td>
                        <td className="admin-password">{e.password}</td>
                        <td>{new Date(e.logged_in_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}
        </div>

      </div>
    </div>
  );
}
