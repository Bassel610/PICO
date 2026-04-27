import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updateProfile as fbUpdateProfile,
} from 'firebase/auth';
import { auth } from './firebase.js';
import { apiFetch } from './httpClient.js';

const USER_CACHE_KEY = 'pico_user';

function cacheUser(profile) {
  if (profile) localStorage.setItem(USER_CACHE_KEY, JSON.stringify(profile));
  else localStorage.removeItem(USER_CACHE_KEY);
}

export class AuthService {
  static async login(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const profile = await this.fetchProfile();
    cacheUser(profile);
    return { user: profile, token: await cred.user.getIdToken() };
  }

  static async register({ email, password, firstName, lastName, phone = '' }) {
    if (!email || !password || !firstName || !lastName)
      throw new Error('Please fill in all required fields.');
    if (password.length < 8 || !/\d/.test(password))
      throw new Error('Password must be at least 8 characters and contain a number.');

    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await fbUpdateProfile(cred.user, { displayName: `${firstName} ${lastName}` });

    const { profile } = await apiFetch('/auth/register-profile', {
      method: 'POST',
      auth: true,
      body: { firstName, lastName, phone },
    });
    cacheUser(profile);
    return { user: profile, token: await cred.user.getIdToken() };
  }

  static async logout() {
    await signOut(auth);
    cacheUser(null);
    return { success: true };
  }

  static async fetchProfile() {
    if (!auth.currentUser) return null;
    return apiFetch('/auth/me', { auth: true });
  }

  static async getCurrentUser() {
    if (!auth.currentUser) return null;
    return this.fetchProfile();
  }

  static onAuthChange(cb) {
    return onAuthStateChanged(auth, async (u) => {
      if (!u) {
        cacheUser(null);
        return cb(null);
      }
      try {
        const profile = await apiFetch('/auth/me', { auth: true });
        cacheUser(profile);
        cb(profile);
      } catch {
        cb(null);
      }
    });
  }

  static async updateProfile(_uid, updates) {
    await apiFetch('/profile', { method: 'PUT', auth: true, body: updates });
    const profile = await this.fetchProfile();
    cacheUser(profile);
    return profile;
  }

  static async changePassword(_uid, currentPassword, newPassword) {
    const u = auth.currentUser;
    if (!u) throw new Error('Not signed in.');
    if (newPassword.length < 8 || !/\d/.test(newPassword))
      throw new Error('Password must be at least 8 characters and contain a number.');
    const cred = EmailAuthProvider.credential(u.email, currentPassword);
    await reauthenticateWithCredential(u, cred);
    await updatePassword(u, newPassword);
    return { success: true };
  }

  static async resetPassword(email) {
    await sendPasswordResetEmail(auth, email);
    return { success: true, message: 'Password reset email sent.' };
  }

  static getUser() {
    try {
      const data = localStorage.getItem(USER_CACHE_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  static clearUser() {
    cacheUser(null);
  }

  static clearSession() {
    /* tokens managed by Firebase Auth; nothing to clear locally */
  }

  static async initializeAuth() {
    return new Promise((resolve) => {
      const unsub = onAuthStateChanged(auth, async (u) => {
        unsub();
        if (!u) return resolve(null);
        try {
          const profile = await apiFetch('/auth/me', { auth: true });
          cacheUser(profile);
          resolve(profile);
        } catch {
          resolve(null);
        }
      });
    });
  }
}

export default AuthService;
