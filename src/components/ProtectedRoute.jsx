import React from "react";
import { Navigate } from "react-router-dom";
import { getAuth } from "../auth";

export default function ProtectedRoute({ children, roles }) {
  const auth = getAuth();
  if (!auth?.token) return <Navigate to="/login" replace />;

  if (roles && roles.length > 0) {
    if (!roles.includes(auth.role)) return <Navigate to="/" replace />;
  }
  return children;
}
