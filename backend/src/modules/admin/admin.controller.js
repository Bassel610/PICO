import { ok } from '../../core/http.js';
import { adminService } from './admin.service.js';
import { usersService } from '../users/users.service.js';
import { ordersService } from '../orders/orders.service.js';

export const adminController = {
  async overview(req, res) {
    return ok(res, await adminService.overview(req.query));
  },

  async analytics(req, res) {
    return ok(res, await adminService.analytics(req.query));
  },

  async listUsers(req, res) {
    return ok(res, await usersService.listAll(req.query));
  },

  async updateUser(req, res) {
    let profile;
    if (req.body.isAdmin !== undefined) {
      profile = await usersService.setAdmin(req.params.uid, req.body.isAdmin);
    }
    if (req.body.disabled !== undefined) {
      profile = await usersService.setDisabled(req.params.uid, req.body.disabled);
    }
    return ok(res, profile);
  },

  async listOrders(req, res) {
    return ok(res, await ordersService.adminList(req.query));
  },

  async updateOrder(req, res) {
    return ok(res, await ordersService.adminUpdateStatus(req.params.id, req.body));
  },
};
