import { ok } from '../../core/http.js';
import { usersService } from './users.service.js';

export const usersController = {
  async getMyProfile(req, res) {
    const profile = await usersService.getProfile(req.user.uid);
    return ok(res, profile);
  },

  async updateMyProfile(req, res) {
    const profile = await usersService.updateOwnProfile(req.user.uid, req.body);
    return ok(res, profile);
  },
};
