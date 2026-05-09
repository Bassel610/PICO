const ORIGIN_BY_CATEGORY = {
  Fruits: 'Sourced from local family orchards',
  Veggies: 'Hand-picked from organic farms',
  Dairy: 'Pasture-raised, small-batch dairy',
  Bakery: 'Baked daily in our partner bakery',
  Meats: 'Free-range, hormone-free farms',
  Seafood: 'Wild-caught from sustainable waters',
  Pantry: 'Curated artisan pantry staples',
  Beverages: 'Cold-pressed and small-batch roasts',
  Frozen: 'Flash-frozen at peak freshness',
};

const TAGS_BY_CATEGORY = {
  Fruits: ['organic', 'fresh', 'seasonal', 'local'],
  Veggies: ['organic', 'fresh', 'local', 'healthy'],
  Dairy: ['fresh', 'local', 'premium'],
  Bakery: ['fresh', 'artisan', 'daily'],
  Meats: ['premium', 'local', 'hormone-free'],
  Seafood: ['wild', 'sustainable', 'premium'],
  Pantry: ['organic', 'artisan', 'pantry'],
  Beverages: ['organic', 'small-batch', 'cold-pressed'],
  Frozen: ['family', 'convenient', 'premium'],
};

const PRODUCT_DATA = [
  ['p-apple', 'Organic Apples', 'Fruits', 2.49, 3.49, 'lb', 4.6, 142, 80, true],
  ['p-banana', 'Bananas Bunch', 'Fruits', 1.29, null, 'bunch', 4.5, 210, 160, true],
  ['p-orange', 'Navel Oranges', 'Fruits', 3.19, 3.99, 'lb', 4.4, 88, 50, true],
  ['p-mango', 'Ataulfo Mangoes', 'Fruits', 1.99, null, 'each', 4.7, 64, 35, false],
  ['p-strawberry', 'Strawberries', 'Fruits', 4.99, 6.49, '16oz', 4.6, 120, 28, true],
  ['p-blueberry', 'Wild Blueberries', 'Fruits', 5.99, 7.49, 'pint', 4.8, 92, 22, true],
  ['p-pear', 'Bartlett Pears', 'Fruits', 2.99, null, 'lb', 4.3, 47, 40, false],
  ['p-grape', 'Red Seedless Grapes', 'Fruits', 4.49, 5.49, 'lb', 4.5, 73, 35, false],
  ['p-pineapple', 'Golden Pineapple', 'Fruits', 4.99, null, 'each', 4.6, 58, 18, false],
  ['p-tomato', 'Vine Tomatoes', 'Veggies', 2.99, 3.49, 'lb', 4.5, 75, 60, false],
  ['p-cucumber', 'English Cucumbers', 'Veggies', 1.49, null, 'each', 4.3, 41, 90, false],
  ['p-lettuce', 'Romaine Hearts', 'Veggies', 3.49, 3.99, '3-pack', 4.4, 56, 45, false],
  ['p-spinach', 'Baby Spinach', 'Veggies', 3.99, null, '5oz', 4.5, 70, 32, true],
  ['p-carrot', 'Rainbow Carrots', 'Veggies', 2.79, null, 'lb', 4.4, 38, 50, false],
  ['p-broccoli', 'Broccoli Crowns', 'Veggies', 2.49, null, 'lb', 4.2, 44, 70, false],
  ['p-kale', 'Curly Kale', 'Veggies', 2.99, null, 'bunch', 4.3, 39, 40, false],
  ['p-bellpepper', 'Bell Pepper Trio', 'Veggies', 4.99, 5.99, '3-pack', 4.4, 52, 30, false],
  ['p-avocado', 'Hass Avocados', 'Veggies', 1.79, 2.29, 'each', 4.7, 188, 110, true],
  ['p-milk', 'Whole Milk', 'Dairy', 4.29, null, 'gal', 4.7, 180, 40, true],
  ['p-yogurt', 'Greek Yogurt', 'Dairy', 5.49, 6.49, '32oz', 4.6, 95, 28, true],
  ['p-cheese', 'Sharp Cheddar', 'Dairy', 6.99, 8.49, '8oz', 4.5, 60, 24, false],
  ['p-eggs', 'Free-Range Eggs', 'Dairy', 4.99, null, 'dozen', 4.8, 230, 90, true],
  ['p-butter', 'Cultured Butter', 'Dairy', 5.99, null, '1lb', 4.6, 51, 26, false],
  ['p-bread', 'Sourdough Loaf', 'Bakery', 4.49, null, 'each', 4.6, 88, 18, true],
  ['p-bagel', 'Everything Bagels', 'Bakery', 3.99, null, '6-pack', 4.4, 51, 22, false],
  ['p-croissant', 'Butter Croissants', 'Bakery', 5.49, 6.49, '4-pack', 4.7, 64, 16, true],
  ['p-chicken', 'Chicken Breast', 'Meats', 7.99, 9.49, 'lb', 4.5, 102, 30, true],
  ['p-beef', 'Ground Beef 85/15', 'Meats', 6.99, null, 'lb', 4.4, 73, 25, false],
  ['p-pork', 'Pork Tenderloin', 'Meats', 9.49, null, 'lb', 4.5, 41, 18, false],
  ['p-salmon', 'Atlantic Salmon', 'Seafood', 12.99, 14.99, 'lb', 4.7, 64, 12, true],
  ['p-shrimp', 'Wild Shrimp', 'Seafood', 11.49, null, 'lb', 4.5, 41, 14, false],
  ['p-tuna', 'Yellowfin Tuna', 'Seafood', 14.99, null, 'lb', 4.6, 35, 9, false],
  ['p-rice', 'Basmati Rice', 'Pantry', 5.99, null, '5lb', 4.6, 88, 60, false],
  ['p-pasta', 'Penne Pasta', 'Pantry', 1.79, 2.29, '16oz', 4.4, 55, 120, false],
  ['p-olive-oil', 'Cold-Pressed Olive Oil', 'Pantry', 12.99, 15.99, '500ml', 4.8, 142, 35, true],
  ['p-honey', 'Wildflower Honey', 'Pantry', 8.99, null, '12oz', 4.7, 96, 28, true],
  ['p-orange-juice', 'Fresh Orange Juice', 'Beverages', 4.99, null, '64oz', 4.5, 71, 36, true],
  ['p-coffee', 'Single Origin Coffee', 'Beverages', 13.99, 15.99, '12oz', 4.7, 110, 20, true],
  ['p-tea', 'Loose Leaf Tea', 'Beverages', 9.49, null, '4oz', 4.5, 48, 24, false],
  ['p-icecream', 'Vanilla Ice Cream', 'Frozen', 5.49, 6.49, 'qt', 4.5, 64, 18, false],
  ['p-pizza', 'Margherita Pizza', 'Frozen', 6.99, 7.99, 'each', 4.3, 42, 24, false],
  ['p-berries', 'Frozen Mixed Berries', 'Frozen', 5.99, null, '16oz', 4.6, 58, 30, false],
];

const placeholder = (name, suffix = '') => {
  const safe = encodeURIComponent(name + (suffix ? ` ${suffix}` : ''));
  return `https://placehold.co/600x600/A61A35/fff?text=${safe}`;
};

export const SEED_PRODUCTS = PRODUCT_DATA.map(
  ([id, name, category, price, originalPrice, weight, rating, reviewCount, stockQuantity, featured]) => ({
    id,
    name,
    category,
    price,
    originalPrice,
    weight,
    rating,
    reviewCount,
    stockQuantity,
    stock: stockQuantity,
    inStock: stockQuantity > 0,
    featured,
    isOrganic: ['Fruits', 'Veggies', 'Dairy'].includes(category),
    organic: ['Fruits', 'Veggies', 'Dairy'].includes(category),
    image: placeholder(name),
    images: [placeholder(name), placeholder(name, 'fresh'), placeholder(name, 'detail')],
    description: `${name} — ${ORIGIN_BY_CATEGORY[category] || 'Hand-picked for quality.'} Crisp, flavorful, and ready for your table.`,
    origin: ORIGIN_BY_CATEGORY[category] || '—',
    brand: 'Pico Farms',
    tags: TAGS_BY_CATEGORY[category] || ['fresh'],
  })
);

export const SEED_FILTERS_META = {
  categories: [...new Set(SEED_PRODUCTS.map((p) => p.category))],
  priceRange: [0.99, 14.99],
  ratings: [3, 4, 4.5],
};
