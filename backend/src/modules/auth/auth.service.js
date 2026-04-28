import { usersRepository } from '../users/users.repository.js';
import { NotFoundError } from '../../core/errors.js';

/**
 * Auth service. Firebase Auth handles credential verification; this layer
 * owns the side effects we need around it — primarily creating the matching
 * profile document on first login.
 */
export const authService = {
  /** Bootstraps the profile document immediately after Firebase signup. */
  async registerProfile(decodedToken, { firstName, lastName, phone }) {
    const fullName = `${firstName} ${lastName}`;
    const profile = {
      email: decodedToken.email || '',
      firstName,
      lastName,
      phone,
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=A61A35&color=fff&size=150`,
      preferences: { newsletter: true, notifications: true, theme: 'light' },
      isAdmin: false,
    };
    return usersRepository.createProfileIfMissing(decodedToken.uid, profile);
  },

  async getMe(uid) {
    const profile = await usersRepository.findProfile(uid);
    if (!profile) throw new NotFoundError('Profile not found');
    return profile;
  },
};
