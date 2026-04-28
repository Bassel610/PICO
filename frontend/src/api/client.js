import { auth } from './firebase.js';

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

async function authHeader() {
  const user = auth.currentUser;
  if (!user) return {};
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}` };
}

/**
 * Thin fetch wrapper. Adds JSON headers, optional bearer token, and surfaces
 * structured error messages from the backend's `{error: {code, message}}`
 * envelope. Callers stay free of fetch boilerplate.
 *
 * @param {string} path - Path relative to `VITE_API_BASE_URL`.
 * @param {object} [opts]
 * @param {string} [opts.method='GET']
 * @param {unknown} [opts.body] - Plain object; will be JSON.stringify'd.
 * @param {boolean} [opts.auth=false] - Attach Firebase ID token.
 * @param {Record<string, string>} [opts.query] - Appended as URL query string.
 * @param {AbortSignal} [opts.signal]
 * @returns {Promise<any>} Parsed JSON response (null body returns null).
 */
export async function apiFetch(path, opts = {}) {
  const { method = 'GET', body, auth: needsAuth = false, query, signal } = opts;

  const url = new URL(`${BASE}${path}`, window.location.origin);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    }
  }

  const headers = { 'Content-Type': 'application/json' };
  if (needsAuth) Object.assign(headers, await authHeader());

  const res = await fetch(url.toString(), {
    method,
    headers,
    body: body != null ? JSON.stringify(body) : undefined,
    signal,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }

  if (!res.ok) {
    const message = data?.error?.message || data?.error || `Request failed: ${res.status}`;
    const err = new Error(message);
    err.status = res.status;
    err.code = data?.error?.code;
    err.details = data?.error?.details;
    throw err;
  }

  return data;
}

export default apiFetch;
