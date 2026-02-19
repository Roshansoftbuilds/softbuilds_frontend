import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";

export default function Signup() {
  const nav = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("developer");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      await api.signup({ full_name: fullName, email, password, role });
      setMsg("Account created. Please login.");
      setTimeout(() => nav("/login"), 700);
    } catch (ex) {
      setErr(ex.message || "Signup failed");
    }
  }

  return (
    <div className="container" style={{ maxWidth: 560 }}>
      <div className="card">
        <h2>Create account</h2>
        <p className="small">For MVP, signup is open. In production, you will restrict this.</p>

        <form onSubmit={onSubmit}>
          <div className="grid-2">
            <div>
              <label className="small">Full name</label>
              <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Sayeem Raza" />
            </div>
            <div>
              <label className="small">Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="developer">Developer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: 10 }}>
            <label className="small">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@softbuilds.co" />
          </div>

          <div style={{ marginTop: 10 }}>
            <label className="small">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="min 6 chars" />
          </div>

          {err && <div className="error" style={{ marginTop: 10 }}>{err}</div>}
          {msg && <div className="success" style={{ marginTop: 10 }}>{msg}</div>}

          <button className="btn primary" type="submit" style={{ width: "100%", marginTop: 12 }}>
            Create
          </button>

          <div className="small" style={{ marginTop: 10 }}>
            Already have an account? <Link to="/login" style={{ color: "var(--accent)" }}>Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
