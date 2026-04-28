// Lightweight localStorage cache of the user profile. Lets the UI render
// immediately on reload while the backend is rehydrating /auth/me.

const KEY = 'picoUser';

const safe = (fn) => {
  try {
    return fn();
  } catch {
    return null;
  }
};

export const loadCachedUser = () =>
  safe(() => {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  });

export const cacheUser = (user) =>
  safe(() => {
    if (user) localStorage.setItem(KEY, JSON.stringify(user));
    else localStorage.removeItem(KEY);
  });

export const clearCachedUser = () => safe(() => localStorage.removeItem(KEY));
