import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function ApplyRequest() {
  const year = new Date().getFullYear();

  const [kind, setKind] = useState("wfh");
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [leaveTypeId, setLeaveTypeId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    // Leave types list is under admin route in backend.
    // For dev apply, easiest is: hardcode or call admin endpoint only if token role admin.
    // We'll keep it simple: user enters leave_type_id OR you can create a public leave-types endpoint later.
    (async () => {
      try {
        // Try calling admin leave-types. If forbidden, ignore.
        const lts = await api.leaveTypes();
        setLeaveTypes(lts);
      } catch {
        setLeaveTypes([]);
      }
    })();
  }, []);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setMsg("");

    try {
      const payload = {
        kind,
        start_date: startDate,
        end_date: endDate,
        reason: reason || null
      };

      if (kind === "leave") {
        if (!leaveTypeId) throw new Error("Select a leave type");
        payload.leave_type_id = Number(leaveTypeId);
      } else {
        payload.leave_type_id = null;
      }

      await api.createRequest(payload);
      setMsg("Request submitted.");
      setLeaveTypeId("");
      setStartDate("");
      setEndDate("");
      setReason("");
    } catch (ex) {
      setErr(ex.message || "Failed");
    }
  }

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <div className="card">
        <h2>Apply Leave / WFH</h2>
        <p className="small">Submit a request. Admin will approve or reject.</p>

        <form onSubmit={submit}>
          <div className="grid-2">
            <div>
              <label className="small">Request kind</label>
              <select value={kind} onChange={(e) => setKind(e.target.value)}>
                <option value="wfh">WFH</option>
                <option value="leave">Leave</option>
              </select>
            </div>

            <div>
              <label className="small">Leave type (only for Leave)</label>
              {kind !== "leave" ? (
                <input disabled value="Not required" />
              ) : (
                <>
                  {leaveTypes.length > 0 ? (
                    <select value={leaveTypeId} onChange={(e) => setLeaveTypeId(e.target.value)}>
                      <option value="">Select</option>
                      {leaveTypes.map((x) => (
                        <option key={x.id} value={x.id}>{x.name}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      value={leaveTypeId}
                      onChange={(e) => setLeaveTypeId(e.target.value)}
                      placeholder="Enter leave_type_id (ask admin)"
                    />
                  )}
                </>
              )}
            </div>
          </div>

          <div className="grid-2" style={{ marginTop: 10 }}>
            <div>
              <label className="small">Start date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div>
              <label className="small">End date</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          </div>

          <div style={{ marginTop: 10 }}>
            <label className="small">Reason</label>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Optional" />
          </div>

          {err && <div className="error" style={{ marginTop: 10 }}>{err}</div>}
          {msg && <div className="success" style={{ marginTop: 10 }}>{msg}</div>}

          <button className="btn primary" type="submit" style={{ marginTop: 12 }}>
            Submit request
          </button>

          <div className="small" style={{ marginTop: 10 }}>
            Year: {year}
          </div>
        </form>
      </div>
    </div>
  );
}
