import React, { useEffect, useState } from "react";
import { api } from "../api";

function badge(status) {
  if (status === "approved") return <span className="badge ok">Approved</span>;
  if (status === "rejected") return <span className="badge danger">Rejected</span>;
  if (status === "cancelled") return <span className="badge">Cancelled</span>;
  return <span className="badge warn">Pending</span>;
}

export default function MyRequests() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  async function load() {
    setErr("");
    setMsg("");
    try {
      const data = await api.myRequests();
      setItems(data);
    } catch (ex) {
      setErr(ex.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function cancel(id) {
    setErr(""); setMsg("");
    try {
      await api.cancelRequest(id);
      setMsg("Request cancelled.");
      await load();
    } catch (ex) {
      setErr(ex.message);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>My Requests</h2>
        {err && <div className="error" style={{ marginTop: 10 }}>{err}</div>}
        {msg && <div className="success" style={{ marginTop: 10 }}>{msg}</div>}

        {items.length === 0 ? (
          <div className="small">No requests found.</div>
        ) : (
          <table className="table" style={{ marginTop: 10 }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Kind</th>
                <th>Dates</th>
                <th>Days</th>
                <th>Status</th>
                <th>Admin comment</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.kind}{r.leave_type_id ? ` (typeId ${r.leave_type_id})` : ""}</td>
                  <td>{r.start_date} to {r.end_date}</td>
                  <td>{r.days}</td>
                  <td>{badge(r.status)}</td>
                  <td className="small">{r.admin_comment || "-"}</td>
                  <td>
                    {r.status === "pending" && (
                      <button className="btn danger" onClick={() => cancel(r.id)}>Cancel</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <button className="btn" style={{ marginTop: 12 }} onClick={load}>Refresh</button>
      </div>
    </div>
  );
}
