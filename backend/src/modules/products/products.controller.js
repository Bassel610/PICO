import { ok, created, noContent } from '../../core/http.js';
import { productsService } from './products.service.js';

export const productsController = {
  async list(req, res) {
    const { items, nextCursor } = await productsService.list(req.query);
    return ok(res, { products: items, total: items.length, nextCursor });
  },

  async search(req, res) {
    const result = await productsService.search(req.query.q, { limit: req.query.limit });
    return ok(res, { products: result.items, total: result.total, query: result.query });
  },

  async filtersMeta(_req, res) {
    return ok(res, await productsService.getFiltersMeta());
  },

  async getOne(req, res) {
    return ok(res, await productsService.getById(req.params.id));
  },

  async create(req, res) {
    return created(res, await productsService.create(req.body));
  },

  async update(req, res) {
    return ok(res, await productsService.update(req.params.id, req.body));
  },

  async remove(req, res) {
    await productsService.remove(req.params.id);
    return noContent(res);
  },
};
