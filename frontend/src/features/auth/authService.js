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
import { auth } from '../../api/firebase.js';
import { fetchMe, registerProfile } from '../../api/auth.api.js';
import { updateMyProfile } from '../../api/users.api.js';
import { cacheUser, clearCachedUser } from './auth.cache.js';

/**
 * Auth orchestration. Combines Firebase Auth (credentials) with our backend
 * profile endpoints. Caches the latest profile snapshot in localStorage so
 * the UI can render synchronously before /auth/me resolves.
 */
export const authService = {
  async login(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const profile = await fetchMe();
    cacheUser(profile);
    return { user: profile, token: await cred.user.getIdToken() };
  },

  async register({ email, password, firstName, lastName, phone = '' }) {
    if (!email || !password || !firstName || !lastName) {
      throw new Error('Please fill in all required fields.');
    }
    if (password.length < 8 || !/\d/.test(password)) {
      throw new Error('Password must be at least 8 characters and contain a number.');
    }
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await fbUpdateProfile(cred.user, { displayName: `${firstName} ${lastName}` });
    const { profile } = await registerProfile({ firstName, lastName, phone });
    cacheUser(profile);
    return { user: profile, token: await cred.user.getIdToken() };
  },

  async logout() {
    await signOut(auth);
    clearCachedUser();
  },

  /** Subscribes to auth-state changes; emits the (possibly null) profile. */
  onAuthChange(cb) {
    return onAuthStateChanged(auth, async (u) => {
      if (!u) {
        clearCachedUser();
        return cb(null);
      }
      try {
        const profile = await fetchMe();
        cacheUser(profile);
        cb(profile);
      } catch {
        cb(null);
      }
    });
  },

  async updateProfile(patch) {
    const profile = await updateMyProfile(patch);
    cacheUser(profile);
    return profile;
  },

  async changePassword(currentPassword, newPassword) {
    const u = auth.currentUser;
    if (!u) throw new Error('Not signed in.');
    if (newPassword.length < 8 || !/\d/.test(newPassword)) {
      throw new Error('Password must be at least 8 characters and contain a number.');
    }
    const cred = EmailAuthProvider.credential(u.email, currentPassword);
    await reauthenticateWithCredential(u, cred);
    await updatePassword(u, newPassword);
  },

  async resetPassword(email) {
    await sendPasswordResetEmail(auth, email);
    return { success: true, message: 'Password reset email sent.' };
  },

  /** One-shot profile fetch that resolves on first auth-state event. */
  async resolveInitial() {
    return new Promise((resolve) => {
      const unsub = onAuthStateChanged(auth, async (u) => {
        unsub();
        if (!u) return resolve(null);
        try {
          const profile = await fetchMe();
          cacheUser(profile);
          resolve(profile);
        } catch {
          resolve(null);
        }
      });
    });
  },
};

export default authService;
