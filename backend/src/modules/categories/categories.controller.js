import { ok, created, noContent } from '../../core/http.js';
import { categoriesService } from './categories.service.js';

export const categoriesController = {
  async list(_req, res) {
    return ok(res, { categories: await categoriesService.list() });
  },
  async getOne(req, res) {
    return ok(res, await categoriesService.getById(req.params.id));
  },
  async create(req, res) {
    return created(res, await categoriesService.create(req.body));
  },
  async update(req, res) {
    return ok(res, await categoriesService.update(req.params.id, req.body));
  },
  async remove(req, res) {
    await categoriesService.remove(req.params.id);
    return noContent(res);
  },
};
