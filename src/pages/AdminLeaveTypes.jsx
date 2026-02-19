import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function AdminLeaveTypes() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await api.adminLeaveTypes();
        setItems(data);
      } catch (ex) {
        setErr(ex.message);
      }
    })();
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>Leave Types</h2>
        <p className="small">These are seeded by backend: Sick, Casual, Annual.</p>
        {err && <div className="error">{err}</div>}

        {items.length === 0 ? (
          <div className="small">No leave types found.</div>
        ) : (
          <table className="table" style={{ marginTop: 10 }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              {items.map((x) => (
                <tr key={x.id}>
                  <td>{x.id}</td>
                  <td>{x.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
