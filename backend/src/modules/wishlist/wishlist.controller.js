import { ok, noContent } from '../../core/http.js';
import { wishlistService } from './wishlist.service.js';

export const wishlistController = {
  async list(req, res) {
    return ok(res, { items: await wishlistService.list(req.user.uid) });
  },
  async add(req, res) {
    await wishlistService.add(req.user.uid, req.body);
    return ok(res, { ok: true });
  },
  async remove(req, res) {
    await wishlistService.remove(req.user.uid, req.params.productId);
    return noContent(res);
  },
  async clear(req, res) {
    const removed = await wishlistService.clear(req.user.uid);
    return ok(res, { ok: true, removed });
  },
};
