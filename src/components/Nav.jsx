import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { clearAuth, getAuth } from "../auth";

export default function Nav() {
  const nav = useNavigate();
  const auth = getAuth();
  const role = auth?.role;

  function logout() {
    clearAuth();
    nav("/login");
  }

  return (
    <div className="topbar">
      <div>
        <div style={{ fontWeight: 700, letterSpacing: 0.3 }}>
          SoftBuilds Portal
        </div>
        <div className="small">
          {auth?.user?.full_name
            ? auth.user.full_name
            : auth?.user?.email || "Signed in"}{" "}
          · {role}
        </div>
      </div>

      <div className="navlinks">
        {role === "developer" && (
          <>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/apply"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Apply
            </NavLink>
            <NavLink
              to="/my-requests"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              My Requests
            </NavLink>
            <NavLink
              to="/balances"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Balances
            </NavLink>
          </>
        )}

        {role === "admin" && (
          <>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Requests
            </NavLink>
            <NavLink
              to="/admin/leave-types"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Leave Types
            </NavLink>
            <NavLink
              to="/admin/allocations"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Allocations
            </NavLink>
          </>
        )}

        <button className="btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
