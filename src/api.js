import { getToken } from "./auth";

export const API_BASE = "https://softbuilds-backend-cnyq7a4g4-roshansoftbuilds-projects.vercel.app/";

async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    const msg = (data && data.detail) ? data.detail : `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

export const api = {
  signup: (payload) => request("/auth/signup", { method: "POST", body: payload, auth: false }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload, auth: false }),

  me: () => request("/me"),
  myRequests: () => request("/me/requests"),
  createRequest: (payload) => request("/me/requests", { method: "POST", body: payload }),
  cancelRequest: (id) => request(`/me/requests/${id}/cancel`, { method: "POST" }),
  myBalances: (year) => request(`/me/balances?year=${encodeURIComponent(year)}`),

  adminRequests: (statusFilter) => {
    const q = statusFilter ? `?status_filter=${encodeURIComponent(statusFilter)}` : "";
    return request(`/admin/requests${q}`);
  },
  reviewRequest: (id, payload) => request(`/admin/requests/${id}/review`, { method: "POST", body: payload }),
  adminLeaveTypes: () => request("/admin/leave-types"),
  leaveTypes: () => request("/leave-types"),
  adminUsers: () => request("/admin/users"),
  adminUserAllocations: (userId, year) => request(`/admin/users/${userId}/allocations?year=${encodeURIComponent(year)}`),
  setAllocations: (userId, year, payload) =>
    request(`/admin/users/${userId}/set-allocations?year=${encodeURIComponent(year)}`, { method: "POST", body: payload }),
  
};
