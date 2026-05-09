import { SEED_PRODUCTS, SEED_FILTERS_META } from './products.seed';
import { SEED_CATEGORIES } from './categories.seed';
import { SEED_ORDERS } from './orders.seed';
import { SEED_HERO, SEED_BANNERS, SEED_TESTIMONIALS, SEED_PAGE_CONTENT } from './site-content.seed';

const matchProduct = (path) => {
  const m = path.match(/^\/products\/([^/?]+)$/);
  return m ? SEED_PRODUCTS.find((p) => p.id === decodeURIComponent(m[1])) || null : undefined;
};

const matchProductSearch = (path, query) => {
  if (path !== '/products/search') return undefined;
  const q = (query?.q || '').toLowerCase();
  const products = SEED_PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));
  return { products, total: products.length, query: q };
};

const matchProductsList = (path, query) => {
  if (path !== '/products') return undefined;
  const list = query?.category
    ? SEED_PRODUCTS.filter((p) => p.category === query.category)
    : SEED_PRODUCTS;
  return { products: list, total: list.length };
};

const STATIC_MAP = {
  '/categories': () => SEED_CATEGORIES,
  '/products/filters/meta': () => SEED_FILTERS_META,
  '/orders': () => SEED_ORDERS,
  '/cart': () => [],
  '/wishlist': () => [],
  '/site-content/hero': () => SEED_HERO,
  '/site-content/banners': () => SEED_BANNERS,
  '/site-content/testimonials': () => SEED_TESTIMONIALS,
  '/site-content/about': () => SEED_PAGE_CONTENT.about,
  '/site-content/contact': () => SEED_PAGE_CONTENT.contact,
  '/site-content/privacy': () => SEED_PAGE_CONTENT.privacy,
  '/site-content/terms': () => SEED_PAGE_CONTENT.terms,
};

export const resolveSeed = (path, query) => {
  const product = matchProduct(path);
  if (product !== undefined) return product;
  const search = matchProductSearch(path, query);
  if (search !== undefined) return search;
  const list = matchProductsList(path, query);
  if (list !== undefined) return list;
  return STATIC_MAP[path]?.() ?? null;
};
