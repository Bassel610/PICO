import { cacheUser, clearCachedUser, loadCachedUser } from '@/lib/auth.cache';
import {
  localLogin,
  localRegister,
  localLogout,
  localResetPassword,
  localCurrentUser,
} from '@/lib/local-auth';

// Accounts live in this browser only (localStorage); there is no auth server.
export const authService = {
  async login(email, password) {
    return { user: localLogin(email, password), token: null };
  },

  async register({ email, password, firstName, lastName, phone = '', preferences }) {
    return {
      user: localRegister({ email, password, firstName, lastName, phone, preferences }),
      token: null,
    };
  },

  async logout() {
    clearCachedUser();
    localLogout();
  },

  onAuthChange(cb) {
    let active = true;
    queueMicrotask(() => {
      if (active) cb(loadCachedUser());
    });
    return () => {
      active = false;
    };
  },

  async updateProfile(patch) {
    const merged = { ...localCurrentUser(), ...patch };
    cacheUser(merged);
    return merged;
  },

  async resetPassword(email) {
    return localResetPassword(email);
  },
};

export default authService;
