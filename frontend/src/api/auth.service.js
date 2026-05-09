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
import { auth } from './firebase';
import { fetchMe, registerProfile } from './auth.api';
import { updateMyProfile } from './users.api';
import { cacheUser, clearCachedUser, loadCachedUser } from '@/lib/auth.cache';
import {
  localLogin,
  localRegister,
  localLogout,
  localResetPassword,
  localCurrentUser,
} from '@/lib/local-auth';

const tryRemote = async (fn, fallback) => {
  try { return await fn(); }
  catch (err) {
    if (typeof fallback === 'function') return fallback(err);
    throw err;
  }
};

export const authService = {
  async login(email, password) {
    return tryRemote(
      async () => {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        const profile = await fetchMe();
        cacheUser(profile);
        return { user: profile, token: await cred.user.getIdToken() };
      },
      () => ({ user: localLogin(email, password), token: null })
    );
  },

  async register({ email, password, firstName, lastName, phone = '', preferences }) {
    return tryRemote(
      async () => {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await fbUpdateProfile(cred.user, { displayName: `${firstName} ${lastName}` });
        const { profile } = await registerProfile({ firstName, lastName, phone });
        cacheUser(profile);
        return { user: profile, token: await cred.user.getIdToken() };
      },
      () => ({
        user: localRegister({ email, password, firstName, lastName, phone, preferences }),
        token: null,
      })
    );
  },

  async logout() {
    try { await signOut(auth); } catch { /* offline */ }
    clearCachedUser();
    localLogout();
  },

  onAuthChange(cb) {
    const cached = loadCachedUser();
    if (cached) queueMicrotask(() => cb(cached));
    return onAuthStateChanged(auth, async (u) => {
      if (!u) {
        const local = localCurrentUser();
        if (local) return cb(local);
        clearCachedUser();
        return cb(null);
      }
      try {
        const profile = await fetchMe();
        cacheUser(profile);
        cb(profile);
      } catch {
        cb(localCurrentUser());
      }
    });
  },

  async updateProfile(patch) {
    return tryRemote(
      async () => {
        const profile = await updateMyProfile(patch);
        cacheUser(profile);
        return profile;
      },
      () => {
        const current = localCurrentUser();
        const merged = { ...current, ...patch };
        cacheUser(merged);
        return merged;
      }
    );
  },

  async changePassword(currentPassword, newPassword) {
    const u = auth.currentUser;
    if (!u) throw new Error('Not signed in.');
    const cred = EmailAuthProvider.credential(u.email, currentPassword);
    await reauthenticateWithCredential(u, cred);
    await updatePassword(u, newPassword);
  },

  async resetPassword(email) {
    return tryRemote(
      async () => {
        await sendPasswordResetEmail(auth, email);
        return { success: true, message: 'Password reset email sent.' };
      },
      () => localResetPassword(email)
    );
  },
};

export default authService;
