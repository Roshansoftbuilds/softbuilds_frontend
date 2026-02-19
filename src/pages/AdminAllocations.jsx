import React, { useEffect, useMemo, useState } from "react";
import { api } from "../api";

export default function AdminAllocations() {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);

  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState("");

  const [leaveTypes, setLeaveTypes] = useState([]); // [{id,name}]
  const [leaveAlloc, setLeaveAlloc] = useState({}); // { leaveTypeId: allocatedInt }
  const [wfhAllocated, setWfhAllocated] = useState(0);

  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const selectedUser = useMemo(
    () => users.find((u) => String(u.id) === String(selectedUserId)),
    [users, selectedUserId]
  );

  async function loadUsers() {
    const data = await api.adminUsers();
    setUsers(data);
  }

  async function loadLeaveTypes() {
    const types = await api.adminLeaveTypes();
    setLeaveTypes(types);
  }

  async function loadAllocations(userId, y) {
    const res = await api.adminUserAllocations(userId, year);
    const map = {};
    for (const x of res.leave) map[x.leave_type_id] = x.allocated;
    setLeaveAlloc(map);
  }

  useEffect(() => {
    (async () => {
      try {
        setErr("");
        await Promise.all([loadUsers(), loadLeaveTypes()]);
      } catch (e) {
        setErr(e.message || "Failed to load admin data");
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (!selectedUserId) return;
      try {
        setErr("");
        setMsg("");
        await loadAllocations(selectedUserId, year);
      } catch (e) {
        setErr(e.message || "Failed to load allocations");
      }
    })();
  }, [selectedUserId, year]);

  function setLeaveValue(leaveTypeId, value) {
    const v = Number(value || 0);
    setLeaveAlloc((prev) => ({ ...prev, [leaveTypeId]: v }));
  }

  async function submit() {
    if (!selectedUserId) {
      setErr("Select a user first");
      return;
    }

    setErr("");
    setMsg("");

    try {
        const payload = {
            leave_allocations: Object.fromEntries(
              leaveTypes.map((lt) => [String(lt.id), Number(leaveAlloc[lt.id] || 0)])
            )
          };

      await api.setAllocations(selectedUserId, year, payload);
      setMsg("Allocations saved successfully.");
      await loadAllocations(selectedUserId, year);
    } catch (e) {
      setErr(e.message || "Failed to save allocations");
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Allocate Leaves and WFH</h2>
        <p className="small">Select a user, choose year, set allocations, and save.</p>

        {err && <div className="error" style={{ marginTop: 10 }}>{err}</div>}
        {msg && <div className="success" style={{ marginTop: 10 }}>{msg}</div>}

        <div className="grid-2" style={{ marginTop: 12 }}>
          <div>
            <label className="small">User</label>
            <select value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)}>
              <option value="">Select</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.full_name} ({u.email}) [{u.role}] id:{u.id}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="small">Year</label>
            <input value={year} onChange={(e) => setYear(Number(e.target.value || currentYear))} />
          </div>
        </div>

        {selectedUser && (
          <div className="card" style={{ marginTop: 12 }}>
            <h3>Allocations for {selectedUser.full_name}</h3>

            <div className="card" style={{ marginTop: 10 }}>
              <h3>WFH</h3>
              <div className="grid-2">
                <div>
                  <label className="small">WFH allocated</label>
                  <input
                    type="number"
                    min="0"
                    value={wfhAllocated}
                    onChange={(e) => setWfhAllocated(e.target.value)}
                  />
                </div>
                <div className="small" style={{ marginTop: 28 }}>
                  Tip: keep this as monthly quota if you want, or yearly, your choice.
                </div>
              </div>
            </div>

            <div className="card" style={{ marginTop: 10 }}>
              <h3>Leave Types</h3>

              {leaveTypes.length === 0 ? (
                <div className="small">No leave types found.</div>
              ) : (
                <table className="table" style={{ marginTop: 10 }}>
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Allocated</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaveTypes.map((lt) => (
                      <tr key={lt.id}>
                        <td>{lt.name}</td>
                        <td style={{ width: 220 }}>
                          <input
                            type="number"
                            min="0"
                            value={leaveAlloc[lt.id] ?? 0}
                            onChange={(e) => setLeaveValue(lt.id, e.target.value)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <button className="btn primary" style={{ marginTop: 12 }} onClick={submit}>
              Save allocations
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
