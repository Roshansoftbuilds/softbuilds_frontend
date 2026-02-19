import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { getAuth } from "./auth";
import Nav from "./components/Nav";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import DevDashboard from "./pages/DevDashboard";
import ApplyRequest from "./pages/ApplyRequest";
import MyRequests from "./pages/MyRequests";
import MyBalances from "./pages/MyBalances";

import AdminRequests from "./pages/AdminRequests";
import AdminLeaveTypes from "./pages/AdminLeaveTypes";

import NotFound from "./pages/NotFound";
import AdminAllocations from "./pages/AdminAllocations";

function HomeRouter() {
  const auth = getAuth();
  if (!auth?.token) return <Navigate to="/login" replace />;
  if (auth.role === "admin") return <AdminRequests />;
  return <DevDashboard />;
}

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return null;

  const auth = getAuth();
  const showNav = !!auth?.token;

  return (
    <BrowserRouter>
      {showNav && <Nav />}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomeRouter />
            </ProtectedRoute>
          }
        />

        {/* Developer routes */}
        <Route
          path="/apply"
          element={
            <ProtectedRoute roles={["developer"]}>
              <ApplyRequest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-requests"
          element={
            <ProtectedRoute roles={["developer"]}>
              <MyRequests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/balances"
          element={
            <ProtectedRoute roles={["developer"]}>
              <MyBalances />
            </ProtectedRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin/leave-types"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminLeaveTypes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/allocations"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminAllocations />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
