import React, { useEffect, useMemo, useState } from "react";
import { api } from "../api";

function statusBadge(status) {
  if (status === "approved") return <span className="badge ok">Approved</span>;
  if (status === "rejected") return <span className="badge danger">Rejected</span>;
  if (status === "cancelled") return <span className="badge">Cancelled</span>;
  return <span className="badge warn">Pending</span>;
}

export default function DevDashboard() {
  const year = new Date().getFullYear();
  const [balances, setBalances] = useState(null);
  const [requests, setRequests] = useState([]);
  const [err, setErr] = useState("");

  const pendingCount = useMemo(() => requests.filter(r => r.status === "pending").length, [requests]);

  useEffect(() => {
    (async () => {
      try {
        const [b, r] = await Promise.all([api.myBalances(year), api.myRequests()]);
        setBalances(b);
        setRequests(r.slice(0, 6));
      } catch (ex) {
        setErr(ex.message);
      }
    })();
  }, []);

  return (
    <div className="container">
      <div className="row">
        <div className="card" style={{ flex: "1 1 360px" }}>
          <h2>Developer Dashboard</h2>
          <div className="small">Quick view of your balances and latest requests.</div>
          {err && <div className="error" style={{ marginTop: 10 }}>{err}</div>}
          <div style={{ marginTop: 12 }} className="badge warn">Pending requests: {pendingCount}</div>
        </div>

        <div className="card" style={{ flex: "1 1 360px" }}>
          <h3>WFH ({year})</h3>
          {balances?.wfh?.[0] ? (
            <div>
              <div className="small">Allocated: {balances.wfh[0].allocated}</div>
              <div className="small">Used: {balances.wfh[0].used}</div>
              <div className="small">Remaining: {balances.wfh[0].remaining}</div>
            </div>
          ) : (
            <div className="small">No WFH allocation found. Ask admin to set it.</div>
          )}
        </div>

        <div className="card" style={{ flex: "1 1 360px" }}>
          <h3>Leave ({year})</h3>
          {balances?.leave?.length ? (
            <div>
              {balances.leave.map((x) => (
                <div key={x.leave_type_id} className="small" style={{ marginBottom: 6 }}>
                  <b>{x.leave_type_name}</b> · {x.used}/{x.allocated} used · {x.remaining} left
                </div>
              ))}
            </div>
          ) : (
            <div className="small">No leave allocations found. Ask admin to set them.</div>
          )}
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <h3>Latest requests</h3>
        {requests.length === 0 ? (
          <div className="small">No requests yet.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Kind</th>
                <th>Dates</th>
                <th>Days</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((r) => (
                <tr key={r.id}>
                  <td>{r.kind}{r.leave_type_id ? ` (typeId ${r.leave_type_id})` : ""}</td>
                  <td>{r.start_date} to {r.end_date}</td>
                  <td>{r.days}</td>
                  <td>{statusBadge(r.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
