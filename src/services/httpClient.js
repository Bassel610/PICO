import { auth } from './firebase.js';

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

async function authHeader() {
  const user = auth.currentUser;
  if (!user) return {};
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}` };
}

export async function apiFetch(path, { method = 'GET', body, auth: needsAuth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (needsAuth) Object.assign(headers, await authHeader());

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body != null ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  if (!res.ok) {
    throw new Error(data?.error || `Request failed: ${res.status}`);
  }
  return data;
}
