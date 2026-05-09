export const discountPercent = (price, originalPrice) =>
  originalPrice && originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

export const isInStock = (product) =>
  product.inStock !== false && (product.stockQuantity == null || product.stockQuantity > 0);

export const computePriceRange = (products) => {
  if (!products?.length) return { min: 0, max: 100 };
  return products.reduce(
    (range, p) => ({ min: Math.min(range.min, p.price), max: Math.max(range.max, p.price) }),
    { min: Infinity, max: 0 }
  );
};

export const filtersAreActive = (filters, range) =>
  filters.category !== 'all' ||
  filters.minPrice > range.min ||
  filters.maxPrice < range.max ||
  filters.minRating > 0 ||
  filters.inStock;
