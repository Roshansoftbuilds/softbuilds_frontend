import React, { useEffect, useState } from "react";
import { api } from "../api";

function badge(status) {
  if (status === "approved") return <span className="badge ok">Approved</span>;
  if (status === "rejected") return <span className="badge danger">Rejected</span>;
  if (status === "cancelled") return <span className="badge">Cancelled</span>;
  return <span className="badge warn">Pending</span>;
}

export default function AdminRequests() {
  const [statusFilter, setStatusFilter] = useState("");
  const [items, setItems] = useState([]);
  const [commentById, setCommentById] = useState({});
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    setErr(""); setMsg("");
    try {
      const data = await api.adminRequests(statusFilter || null);
      setItems(data);
    } catch (ex) {
      setErr(ex.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function review(id, action) {
    setErr(""); setMsg("");
    try {
      await api.reviewRequest(id, { action, admin_comment: commentById[id] || null });
      setMsg(`Request ${id} ${action}d.`);
      await load();
    } catch (ex) {
      setErr(ex.message);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Admin Requests Inbox</h2>

        <div className="row" style={{ alignItems: "end" }}>
          <div style={{ width: 260 }}>
            <label className="small">Filter status</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <button className="btn" onClick={load}>Load</button>
        </div>

        {err && <div className="error" style={{ marginTop: 10 }}>{err}</div>}
        {msg && <div className="success" style={{ marginTop: 10 }}>{msg}</div>}

        {items.length === 0 ? (
          <div className="small" style={{ marginTop: 10 }}>No requests.</div>
        ) : (
          <div style={{ marginTop: 10, overflowX: "auto" }}>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Kind</th>
                  <th>Dates</th>
                  <th>Days</th>
                  <th>Status</th>
                  <th>Comment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r.id}>
                    <td>{r.id}</td>
                    <td className="small">userId {r.user_id}</td>
                    <td>{r.kind}{r.leave_type_id ? ` (typeId ${r.leave_type_id})` : ""}</td>
                    <td>{r.start_date} to {r.end_date}</td>
                    <td>{r.days}</td>
                    <td>{badge(r.status)}</td>
                    <td style={{ minWidth: 220 }}>
                      <input
                        value={commentById[r.id] || ""}
                        onChange={(e) => setCommentById((p) => ({ ...p, [r.id]: e.target.value }))}
                        placeholder="Admin comment (optional)"
                      />
                    </td>
                    <td style={{ minWidth: 220 }}>
                      {r.status === "pending" ? (
                        <div className="row">
                          <button className="btn ok" onClick={() => review(r.id, "approve")}>Approve</button>
                          <button className="btn danger" onClick={() => review(r.id, "reject")}>Reject</button>
                        </div>
                      ) : (
                        <span className="small">Reviewed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
