import { apiFetch } from './client.js';

// Lightweight in-memory cache so back-to-back navigations don't re-fetch the
// catalog. Invalidated when admin mutations succeed (see admin features).
const cache = new Map();
const TTL_MS = 5 * 60 * 1000;

const cached = (key, fetcher) => {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.t < TTL_MS) return Promise.resolve(hit.v);
  return fetcher().then((v) => {
    cache.set(key, { v, t: Date.now() });
    return v;
  });
};

export const clearProductCache = () => cache.clear();

// ---- Listing & search ----

export const listProducts = ({ category, limit = 100, cursor } = {}) =>
  apiFetch('/products', { query: { category, limit, cursor } });

export const getAllProducts = () =>
  cached('all', () => listProducts({ limit: 100 }));

export const getProductsByCategory = (category) =>
  cached(`cat:${category}`, () => listProducts({ category }));

export const searchProducts = (query, limit = 50) => {
  const q = (query || '').trim();
  if (q.length < 2) return Promise.resolve({ products: [], total: 0, query: q });
  return cached(`search:${q.toLowerCase()}`, () =>
    apiFetch('/products/search', { query: { q, limit } })
  );
};

export const getProduct = (id) => apiFetch(`/products/${encodeURIComponent(id)}`);
export const getProductById = getProduct;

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

export const getFiltersMeta = () => apiFetch('/products/filters/meta');

// ---- Admin mutations ----

export const createProduct = (body) =>
  apiFetch('/products', { method: 'POST', auth: true, body }).finally(clearProductCache);

export const updateProduct = (id, body) =>
  apiFetch(`/products/${encodeURIComponent(id)}`, { method: 'PUT', auth: true, body }).finally(
    clearProductCache
  );

export const deleteProduct = (id) =>
  apiFetch(`/products/${encodeURIComponent(id)}`, { method: 'DELETE', auth: true }).finally(
    clearProductCache
  );
