import { AUTH_CACHE_KEY } from '@/constants/auth.options';

const safe = (fn) => {
  try { return fn(); } catch { return null; }
};

export const loadCachedUser = () =>
  safe(() => {
    const raw = localStorage.getItem(AUTH_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  });

export const cacheUser = (user) =>
  safe(() => {
    if (user) localStorage.setItem(AUTH_CACHE_KEY, JSON.stringify(user));
    else localStorage.removeItem(AUTH_CACHE_KEY);
  });

export const clearCachedUser = () => safe(() => localStorage.removeItem(AUTH_CACHE_KEY));
