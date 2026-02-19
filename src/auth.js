const KEY = "sb_portal_auth";

export function saveAuth({ token, role, user }) {
  localStorage.setItem(KEY, JSON.stringify({ token, role, user }));
}

export function getAuth() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export function clearAuth() {
  localStorage.removeItem(KEY);
}

export function getToken() {
  return getAuth()?.token || null;
}

export function getRole() {
  return getAuth()?.role || null;
}
