import { productsRepository } from './products.repository.js';
import { NotFoundError } from '../../core/errors.js';

const FACET_TTL_MS = 5 * 60 * 1000;
let facetCache = { data: null, expiresAt: 0 };

const computeFacets = (rows) => {
  if (!rows.length) {
    return { priceRange: { min: 0, max: 0 }, ratings: [], tags: [], origins: [], inStockCount: 0 };
  }
  let min = Infinity;
  let max = -Infinity;
  const ratings = new Set();
  const tags = new Set();
  const origins = new Set();
  let inStockCount = 0;
  for (const p of rows) {
    if (typeof p.price === 'number') {
      if (p.price < min) min = p.price;
      if (p.price > max) max = p.price;
    }
    if (typeof p.rating === 'number') ratings.add(Math.floor(p.rating));
    (p.tags || []).forEach((t) => tags.add(t));
    if (p.origin) origins.add(p.origin);
    if (p.inStock) inStockCount += 1;
  }
  return {
    priceRange: { min: Number.isFinite(min) ? min : 0, max: Number.isFinite(max) ? max : 0 },
    ratings: [...ratings].sort((a, b) => a - b),
    tags: [...tags].sort(),
    origins: [...origins].sort(),
    inStockCount,
  };
};

export const productsService = {
  async list(query) {
    return productsRepository.listByQuery(query);
  },

  async getById(id) {
    const product = await productsRepository.findById(id);
    if (!product) throw new NotFoundError('Product not found');
    return product;
  },

  async search(term, opts) {
    const items = await productsRepository.search(term, opts);
    return { items, total: items.length, query: term };
  },

  /** Cached for 5 minutes; admin product mutations call {@link invalidateFacets}. */
  async getFiltersMeta() {
    if (facetCache.data && Date.now() < facetCache.expiresAt) return facetCache.data;
    const rows = await productsRepository.loadAllForFacets();
    const data = computeFacets(rows);
    facetCache = { data, expiresAt: Date.now() + FACET_TTL_MS };
    return data;
  },

  invalidateFacets() {
    facetCache = { data: null, expiresAt: 0 };
  },

  async create(data) {
    const created = await productsRepository.create(data);
    this.invalidateFacets();
    return created;
  },

  async update(id, patch) {
    const updated = await productsRepository.update(id, patch);
    this.invalidateFacets();
    return updated;
  },

  async remove(id) {
    await productsRepository.delete(id);
    this.invalidateFacets();
  },
};
