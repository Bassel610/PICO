import { ok } from '../../core/http.js';
import { siteContentService } from './site-content.service.js';

export const siteContentController = {
  async list(_req, res) {
    return ok(res, { items: await siteContentService.list() });
  },
  async get(req, res) {
    return ok(res, await siteContentService.get(req.params.slug));
  },
  async upsert(req, res) {
    return ok(res, await siteContentService.upsert(req.params.slug, req.body));
  },
};
