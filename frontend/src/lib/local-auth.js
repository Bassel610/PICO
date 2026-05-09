import { SEED_USERS, sanitizeUser } from '@/seeds/users.seed';
import { cacheUser, clearCachedUser, loadCachedUser } from './auth.cache';

const REGISTERED_KEY = 'picoLocalUsers';

const readRegistered = () => {
  try { return JSON.parse(localStorage.getItem(REGISTERED_KEY) || '[]'); }
  catch { return []; }
};

const writeRegistered = (list) => {
  try { localStorage.setItem(REGISTERED_KEY, JSON.stringify(list)); }
  catch { /* ignore */ }
};

const findUser = (email) => {
  const e = email.trim().toLowerCase();
  return [...SEED_USERS, ...readRegistered()].find((u) => u.email.toLowerCase() === e);
};

export const localLogin = (email, password) => {
  const user = findUser(email);
  if (!user || user.password !== password) {
    throw new Error('Invalid email or password.');
  }
  const profile = sanitizeUser(user);
  cacheUser(profile);
  return profile;
};

export const localRegister = ({ email, password, firstName, lastName, phone, preferences }) => {
  if (findUser(email)) throw new Error('An account with that email already exists.');
  const newUser = {
    id: `local-${Date.now()}`,
    email: email.trim(),
    password,
    firstName,
    lastName,
    phone: phone || '',
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(firstName + ' ' + lastName)}&background=A61A35&color=fff&size=150`,
    isEmailVerified: true,
    isAdmin: false,
    preferences: preferences || { newsletter: true, notifications: true, theme: 'light' },
  };
  writeRegistered([...readRegistered(), newUser]);
  const profile = sanitizeUser(newUser);
  cacheUser(profile);
  return profile;
};

export const localLogout = () => clearCachedUser();

export const localCurrentUser = () => loadCachedUser();

export const localResetPassword = (email) => {
  const user = findUser(email);
  if (!user) throw new Error('No account found with that email.');
  return { success: true, message: 'Password reset email sent (demo mode).' };
};
