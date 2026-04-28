import { usersRepository } from './users.repository.js';
import { auth } from '../../config/firebase.js';
import { NotFoundError } from '../../core/errors.js';

export const usersService = {
  async getProfile(uid) {
    const profile = await usersRepository.findProfile(uid);
    if (!profile) throw new NotFoundError('Profile not found');
    return profile;
  },

  async updateOwnProfile(uid, patch) {
    return usersRepository.updateProfile(uid, patch);
  },

  /** Admin: list profiles with cursor pagination and email-prefix search. */
  async listAll(opts) {
    return usersRepository.listProfiles(opts);
  },

  /**
   * Admin: grant or revoke admin privileges. Sets the Firebase custom claim
   * (so it propagates with the ID token) and mirrors `isAdmin` on the profile
   * doc for client-side UI flags.
   */
  async setAdmin(uid, isAdmin) {
    const target = await usersRepository.findProfile(uid);
    if (!target) throw new NotFoundError('User not found');
    await auth.setCustomUserClaims(uid, { admin: !!isAdmin });
    await usersRepository.setAdminFlag(uid, isAdmin);
    return usersRepository.findProfile(uid);
  },

  /** Admin: disable or enable a user account at the Firebase Auth level. */
  async setDisabled(uid, disabled) {
    const target = await usersRepository.findProfile(uid);
    if (!target) throw new NotFoundError('User not found');
    await auth.updateUser(uid, { disabled: !!disabled });
    await usersRepository.setDisabledFlag(uid, disabled);
    return usersRepository.findProfile(uid);
  },
};
