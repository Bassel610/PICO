import { categoriesRepository } from './categories.repository.js';
import { ConflictError, NotFoundError } from '../../core/errors.js';

export const categoriesService = {
  async list() {
    return categoriesRepository.listAll();
  },

  async getById(id) {
    return categoriesRepository.findByIdOrFail(id);
  },

  async create(data) {
    const existing = await categoriesRepository.findBySlug(data.slug);
    if (existing) throw new ConflictError(`Category slug "${data.slug}" already exists`);
    return categoriesRepository.create(data);
  },

  async update(id, patch) {
    if (patch.slug) {
      const existing = await categoriesRepository.findBySlug(patch.slug);
      if (existing && existing.id !== id) {
        throw new ConflictError(`Category slug "${patch.slug}" already exists`);
      }
    }
    const current = await categoriesRepository.findById(id);
    if (!current) throw new NotFoundError('Category not found');
    return categoriesRepository.update(id, patch);
  },

  async remove(id) {
    const current = await categoriesRepository.findById(id);
    if (!current) throw new NotFoundError('Category not found');
    await categoriesRepository.delete(id);
  },
};
