import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container" style={{ maxWidth: 720 }}>
      <div className="card">
        <h2>Page not found</h2>
        <p className="small">Go back to <Link to="/" style={{ color: "var(--accent)" }}>Home</Link>.</p>
      </div>
    </div>
  );
}
