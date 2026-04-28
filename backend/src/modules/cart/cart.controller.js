import { ok, noContent } from '../../core/http.js';
import { cartService } from './cart.service.js';

export const cartController = {
  async list(req, res) {
    return ok(res, { items: await cartService.list(req.user.uid) });
  },

  async add(req, res) {
    await cartService.add(req.user.uid, req.body);
    return ok(res, { ok: true });
  },

  async updateQuantity(req, res) {
    const result = await cartService.updateQuantity(
      req.user.uid,
      req.params.productId,
      req.body.quantity
    );
    return ok(res, { ok: true, ...result });
  },

  async remove(req, res) {
    await cartService.remove(req.user.uid, req.params.productId);
    return noContent(res);
  },

  async clear(req, res) {
    const removed = await cartService.clear(req.user.uid);
    return ok(res, { ok: true, removed });
  },
};
