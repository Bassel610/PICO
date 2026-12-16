import { resolveSeed } from '@/seeds';

// Empty when no backend is deployed: reads are then served from the seed data.
const BASE =
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:4000/api' : '');

const isReadOnly = (method) => method === 'GET';

const seedFallback = (path, query, method) => {
  if (!isReadOnly(method)) return null;
  return resolveSeed(path, query);
};

export async function apiFetch(path, opts = {}) {
  const { method = 'GET', body, query, signal } = opts;

  if (!BASE) {
    const seed = seedFallback(path, query, method);
    if (seed !== null) return seed;
    throw new Error('This action is not available in the demo.');
  }

  const url = new URL(`${BASE}${path}`, window.location.origin);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    }
  }

  const headers = { 'Content-Type': 'application/json' };

  let res;
  try {
    res = await fetch(url.toString(), {
      method,
      headers,
      body: body != null ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (networkErr) {
    const seed = seedFallback(path, query, method);
    if (seed !== null) return seed;
    throw networkErr;
  }

  let data = null;
  try {
    data = await res.json();
  } catch { /* empty body */ }

  if (!res.ok) {
    const seed = seedFallback(path, query, method);
    if (seed !== null) return seed;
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
