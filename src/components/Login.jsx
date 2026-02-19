import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";
import { saveAuth } from "../auth";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const tokenRes = await api.login({ email, password });
      // Get user info to know role
      saveAuth({ token: tokenRes.access_token, role: "developer", user: { email } });

      // Call /me to fetch role and name
      const me = await api.me();
      saveAuth({ token: tokenRes.access_token, role: me.role, user: me });

      nav("/");
    } catch (ex) {
      setErr(ex.message || "Login failed");
    }
  }

  return (
    <div className="container" style={{ maxWidth: 520 }}>
      <div className="card">
        <h2>Login</h2>
        <p className="small">Use your SoftBuilds account to access leave and WFH portal.</p>

        <form onSubmit={onSubmit}>
          <div style={{ marginBottom: 10 }}>
            <label className="small">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="dev@softbuilds.co" />
          </div>

          <div style={{ marginBottom: 10 }}>
            <label className="small">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>

          {err && <div className="error" style={{ marginBottom: 10 }}>{err}</div>}

          <button className="btn primary" type="submit" style={{ width: "100%" }}>
            Sign in
          </button>

          <div className="small" style={{ marginTop: 10 }}>
            No account? <Link to="/signup" style={{ color: "var(--accent)" }}>Create one</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
