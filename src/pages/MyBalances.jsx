import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function MyBalances() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  async function load(y) {
    setErr("");
    try {
      const b = await api.myBalances(y);
      setData(b);
    } catch (ex) {
      setErr(ex.message);
      setData(null);
    }
  }

  useEffect(() => { load(year); }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>My Balances</h2>

        <div className="row" style={{ alignItems: "center" }}>
          <div style={{ width: 220 }}>
            <label className="small">Year</label>
            <input
              value={year}
              onChange={(e) => setYear(Number(e.target.value || new Date().getFullYear()))}
              placeholder="2026"
            />
          </div>
          <button className="btn" onClick={() => load(year)} style={{ marginTop: 20 }}>Load</button>
        </div>

        {err && <div className="error" style={{ marginTop: 10 }}>{err}</div>}

        <div className="grid-2" style={{ marginTop: 12 }}>
          <div className="card">
            <h3>Leave</h3>
            {data?.leave?.length ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Allocated</th>
                    <th>Used</th>
                    <th>Remaining</th>
                  </tr>
                </thead>
                <tbody>
                  {data.leave.map((x) => (
                    <tr key={x.leave_type_id}>
                      <td>{x.leave_type_name}</td>
                      <td>{x.allocated}</td>
                      <td>{x.used}</td>
                      <td>{x.remaining}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="small">No leave allocations found.</div>
            )}
          </div>

          <div className="card">
            <h3>WFH</h3>
            {data?.wfh?.[0] ? (
              <table className="table">
                <thead>
                  <tr>
                    <th>Allocated</th>
                    <th>Used</th>
                    <th>Remaining</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{data.wfh[0].allocated}</td>
                    <td>{data.wfh[0].used}</td>
                    <td>{data.wfh[0].remaining}</td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <div className="small">No WFH allocation found.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
