import { authService } from './auth.service.js';
import { ok, created } from '../../core/http.js';

export const authController = {
  async registerProfile(req, res) {
    const result = await authService.registerProfile(req.user, req.body);
    return result.created ? created(res, result) : ok(res, result);
  },

  async getMe(req, res) {
    const profile = await authService.getMe(req.user.uid);
    return ok(res, profile);
  },
};
