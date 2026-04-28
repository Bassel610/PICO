import { ok, created } from '../../core/http.js';
import { ordersService } from './orders.service.js';

export const ordersController = {
  async listMine(req, res) {
    return ok(res, { orders: await ordersService.listForUser(req.user.uid) });
  },

  async getOne(req, res) {
    const order = await ordersService.getById(req.user.uid, req.params.id, {
      isAdmin: !!req.user.admin,
    });
    return ok(res, order);
  },

  async create(req, res) {
    return created(res, await ordersService.create(req.user.uid, req.body));
  },

  async cancel(req, res) {
    await ordersService.cancelOwn(req.user.uid, req.params.id, req.body.reason);
    return ok(res, { ok: true });
  },
};
