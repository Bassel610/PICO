import { apiFetch } from './httpClient.js';

export const categories = {
  FRUITS: 'Fruits',
  VEGGIES: 'Veggies',
  HERBS: 'Herbs',
  HONEY: 'Honey',
  GIFT: 'Gift',
};

const cache = new Map();
const TTL = 5 * 60 * 1000;

function cached(key, fetcher) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.t < TTL) return Promise.resolve(hit.v);
  return fetcher().then((v) => {
    cache.set(key, { v, t: Date.now() });
    return v;
  });
}

export const getAllProducts = () =>
  cached('all', () => apiFetch('/products?limit=100'));

export const getProductsByCategory = (category) =>
  cached(`cat:${category}`, () =>
    apiFetch(`/products?category=${encodeURIComponent(category)}`)
  );

export const searchProducts = (query) => {
  const q = (query || '').trim();
  if (q.length < 2) return Promise.resolve({ products: [], total: 0, query: q });
  return cached(`search:${q.toLowerCase()}`, () =>
    apiFetch(`/products/search?q=${encodeURIComponent(q)}`)
  );
};

export const getProductById = (id) => apiFetch(`/products/${id}`);

export const getFeaturedProducts = async () => {
  const [fruits, veggies] = await Promise.all([
    getProductsByCategory('Fruits'),
    getProductsByCategory('Veggies'),
  ]);
  const products = [
    ...(fruits.products || []).slice(0, 3),
    ...(veggies.products || []).slice(0, 3),
  ];
  return { products, total: products.length };
};

export const filterProducts = (products, filters = {}) => {
  if (!Array.isArray(products)) return [];
  let out = [...products];
  if (filters.priceRange?.length === 2) {
    const [min, max] = filters.priceRange;
    out = out.filter((p) => p.price >= min && p.price <= max);
  }
  if (filters.rating > 0) out = out.filter((p) => (p.rating || 0) >= filters.rating);
  if (filters.brand?.length) out = out.filter((p) => filters.brand.includes(p.brand));
  if (filters.organic === true) out = out.filter((p) => p.organic === true);
  if (filters.inStock === true) out = out.filter((p) => (p.stockQuantity || p.stock || 0) > 0);
  switch (filters.sortBy) {
    case 'price_low': out.sort((a, b) => a.price - b.price); break;
    case 'price_high': out.sort((a, b) => b.price - a.price); break;
    case 'rating': out.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
    case 'name': out.sort((a, b) => a.name.localeCompare(b.name)); break;
  }
  return out;
};

export const clearCache = () => cache.clear();
export const getCacheStats = () => ({ size: cache.size, keys: Array.from(cache.keys()) });

export default {
  categories,
  getAllProducts,
  getProductsByCategory,
  searchProducts,
  getProductById,
  getFeaturedProducts,
  filterProducts,
  clearCache,
  getCacheStats,
};
