import { CATEGORY_ACCENT_COLORS } from '@/constants/home.data';

export const buildCategoryData = (categories, products) =>
  (categories || []).map((c, i) => ({
    name: c.name,
    description: c.description || '',
    image: c.image || products.find((p) => p.category === c.name)?.image,
    color: CATEGORY_ACCENT_COLORS[i % CATEGORY_ACCENT_COLORS.length],
    count: products.filter((p) => p.category === c.name).length,
  }));

export const featuredByRating = (products, limit = 6) =>
  products?.length
    ? [...products].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, limit)
    : [];

export const topRated = (products, threshold = 4.7, limit = 5) =>
  products.filter((p) => p.rating >= threshold).slice(0, limit);
