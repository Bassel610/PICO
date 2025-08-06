// Product data for Pico E-commerce
import img1 from '../assets/Pexels Photo by Micheile Henderson.png'
import img2 from '../assets/Rectangle 136.png'
import img3 from '../assets/Rectangle 145 (1).png'
import img4 from '../assets/Rectangle 145 (10).png'
import img5 from '../assets/Rectangle 145 (11).png'
import img6 from '../assets/Rectangle 145 (12).png'
import img7 from '../assets/Rectangle 145 (2).png'
import img8 from '../assets/Rectangle 145 (3).png'
import img9 from '../assets/Rectangle 145 (4).png'
import img10 from '../assets/Rectangle 145 (5).png'
import img11 from '../assets/Rectangle 145 (6).png'
import img12 from '../assets/Rectangle 145 (7).png'
import img13 from '../assets/Rectangle 145 (8).png'
import img14 from '../assets/Rectangle 145 (9).png'
import img15 from '../assets/Rectangle 145.png'
import img16 from '../assets/unsplash_GoKXJaQoLQs.png'
import img17 from '../assets/unsplash_lBIFDzYwbDo.png'
import img18 from '../assets/unsplash_LH3LAKbVwhQ (1).png'
import img19 from '../assets/unsplash_LH3LAKbVwhQ.png'
import img20 from '../assets/unsplash_Utnc4nbYFKo.png'

// Product categories
export const categories = {
  FRUITS: 'Fruits',
  VEGGIES: 'Veggies',
  HERBS: 'Herbs',
  HONEY: 'Honey',
  GIFT: 'Gift'
};

// Sample products data
export const products = [
  // Fruits
  {
    id: 1,
    name: 'Fresh Organic Apples',
    category: categories.FRUITS,
    price: 4.99,
    originalPrice: 6.99,
    image: img1,
    images: [img1, img2, img3],
    rating: 4.8,
    reviews: 124,
    description: 'Crisp and sweet organic apples, perfect for snacking or baking. Grown without pesticides.',
    inStock: true,
    stockQuantity: 50,
    weight: '1 kg',
    origin: 'Local Farm',
    nutritionFacts: {
      calories: 52,
      carbs: '14g',
      fiber: '2.4g',
      sugar: '10g',
      protein: '0.3g'
    },
    tags: ['organic', 'fresh', 'local', 'healthy']
  },
  {
    id: 2,
    name: 'Premium Strawberries',
    category: categories.FRUITS,
    price: 8.99,
    originalPrice: 10.99,
    image: img4,
    images: [img4, img5, img6],
    rating: 4.9,
    reviews: 89,
    description: 'Sweet and juicy strawberries, hand-picked at peak ripeness. Perfect for desserts.',
    inStock: true,
    stockQuantity: 30,
    weight: '500g',
    origin: 'Organic Farm',
    nutritionFacts: {
      calories: 32,
      carbs: '8g',
      fiber: '2g',
      sugar: '4.9g',
      protein: '0.7g'
    },
    tags: ['premium', 'sweet', 'organic', 'seasonal']
  },
  {
    id: 3,
    name: 'Tropical Mango',
    category: categories.FRUITS,
    price: 3.49,
    originalPrice: 4.49,
    image: img7,
    images: [img7, img8, img9],
    rating: 4.7,
    reviews: 156,
    description: 'Exotic tropical mangoes with rich, sweet flavor. High in vitamins and antioxidants.',
    inStock: true,
    stockQuantity: 25,
    weight: '1 piece',
    origin: 'Tropical Farms',
    nutritionFacts: {
      calories: 60,
      carbs: '15g',
      fiber: '1.6g',
      sugar: '13.7g',
      protein: '0.8g'
    },
    tags: ['tropical', 'exotic', 'vitamin-rich', 'antioxidants']
  },

  // Vegetables
  {
    id: 4,
    name: 'Organic Spinach',
    category: categories.VEGGIES,
    price: 2.99,
    originalPrice: 3.99,
    image: img10,
    images: [img10, img11, img12],
    rating: 4.6,
    reviews: 78,
    description: 'Fresh organic spinach leaves, rich in iron and vitamins. Perfect for salads and cooking.',
    inStock: true,
    stockQuantity: 40,
    weight: '200g',
    origin: 'Organic Garden',
    nutritionFacts: {
      calories: 23,
      carbs: '3.6g',
      fiber: '2.2g',
      sugar: '0.4g',
      protein: '2.9g'
    },
    tags: ['organic', 'iron-rich', 'leafy-green', 'healthy']
  },
  {
    id: 5,
    name: 'Fresh Carrots',
    category: categories.VEGGIES,
    price: 1.99,
    originalPrice: 2.49,
    image: img13,
    images: [img13, img14, img15],
    rating: 4.5,
    reviews: 92,
    description: 'Crunchy and sweet carrots, perfect for snacking, cooking, or juicing.',
    inStock: true,
    stockQuantity: 60,
    weight: '1 kg',
    origin: 'Local Farm',
    nutritionFacts: {
      calories: 41,
      carbs: '10g',
      fiber: '2.8g',
      sugar: '4.7g',
      protein: '0.9g'
    },
    tags: ['crunchy', 'sweet', 'beta-carotene', 'versatile']
  },

  // Herbs
  {
    id: 6,
    name: 'Fresh Basil',
    category: categories.HERBS,
    price: 2.49,
    originalPrice: 3.49,
    image: img16,
    images: [img16, img17, img18],
    rating: 4.8,
    reviews: 67,
    description: 'Aromatic fresh basil leaves, perfect for Italian dishes, pesto, and garnishing.',
    inStock: true,
    stockQuantity: 35,
    weight: '50g',
    origin: 'Herb Garden',
    nutritionFacts: {
      calories: 22,
      carbs: '2.6g',
      fiber: '1.6g',
      sugar: '0.3g',
      protein: '3.2g'
    },
    tags: ['aromatic', 'italian', 'fresh', 'culinary']
  },

  // Honey
  {
    id: 7,
    name: 'Pure Wildflower Honey',
    category: categories.HONEY,
    price: 12.99,
    originalPrice: 15.99,
    image: img19,
    images: [img19, img20, img1],
    rating: 4.9,
    reviews: 203,
    description: 'Raw, unfiltered wildflower honey with complex floral notes. Perfect natural sweetener.',
    inStock: true,
    stockQuantity: 20,
    weight: '500g',
    origin: 'Local Beekeepers',
    nutritionFacts: {
      calories: 304,
      carbs: '82g',
      fiber: '0.2g',
      sugar: '82g',
      protein: '0.3g'
    },
    tags: ['raw', 'unfiltered', 'natural', 'wildflower']
  },

  // Gift Sets
  {
    id: 8,
    name: 'Organic Fruit Basket',
    category: categories.GIFT,
    price: 29.99,
    originalPrice: 39.99,
    image: img2,
    images: [img2, img3, img4],
    rating: 4.7,
    reviews: 45,
    description: 'Beautiful gift basket filled with premium organic fruits. Perfect for any occasion.',
    inStock: true,
    stockQuantity: 15,
    weight: '2 kg',
    origin: 'Curated Selection',
    nutritionFacts: {
      calories: 'Varies',
      carbs: 'Varies',
      fiber: 'High',
      sugar: 'Natural',
      protein: 'Low'
    },
    tags: ['gift', 'premium', 'organic', 'variety']
  }
];

// Helper functions
export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.rating >= 4.7).slice(0, 6);
};

export const getDiscountedProducts = () => {
  return products.filter(product => product.originalPrice > product.price);
};

export const searchProducts = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const filterProducts = (filters) => {
  let filteredProducts = [...products];

  if (filters.category && filters.category !== 'all') {
    filteredProducts = filteredProducts.filter(product => product.category === filters.category);
  }

  if (filters.minPrice !== undefined) {
    filteredProducts = filteredProducts.filter(product => product.price >= filters.minPrice);
  }

  if (filters.maxPrice !== undefined) {
    filteredProducts = filteredProducts.filter(product => product.price <= filters.maxPrice);
  }

  if (filters.minRating !== undefined) {
    filteredProducts = filteredProducts.filter(product => product.rating >= filters.minRating);
  }

  if (filters.inStock) {
    filteredProducts = filteredProducts.filter(product => product.inStock);
  }

  return filteredProducts;
};

export const sortProducts = (products, sortBy) => {
  const sortedProducts = [...products];

  switch (sortBy) {
    case 'price-low':
      return sortedProducts.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sortedProducts.sort((a, b) => b.price - a.price);
    case 'rating':
      return sortedProducts.sort((a, b) => b.rating - a.rating);
    case 'name':
      return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    case 'newest':
      return sortedProducts.sort((a, b) => b.id - a.id);
    default:
      return sortedProducts;
  }
};
