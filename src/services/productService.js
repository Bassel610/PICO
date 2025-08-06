// Product service that integrates with DummyJSON API
import { fetchPicoProducts, searchAllProducts } from './api.js';

// Cache for storing fetched products
const productCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Product categories
export const categories = {
  FRUITS: 'Fruits',
  VEGGIES: 'Veggies', 
  HERBS: 'Herbs',
  HONEY: 'Honey',
  GIFT: 'Gift'
};

// Get products by category with caching
export const getProductsByCategory = async (category) => {
  const cacheKey = `category_${category}`;
  const cached = productCache.get(cacheKey);
  
  // Return cached data if still valid
  if (cached && (Date.now() - cached.timestamp) < CACHE_DURATION) {
    return cached.data;
  }
  
  try {
    const data = await fetchPicoProducts(category);
    
    // Cache the result
    productCache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });
    
    return data;
  } catch (error) {
    console.error(`Error fetching products for category ${category}:`, error);
    
    // Return cached data if available, even if expired
    if (cached) {
      return cached.data;
    }
    
    // Return empty result as fallback
    return {
      products: [],
      total: 0,
      category
    };
  }
};

// Get all products for home page
export const getAllProducts = async () => {
  const cacheKey = 'all_products';
  const cached = productCache.get(cacheKey);

  // Return cached data if still valid
  if (cached && (Date.now() - cached.timestamp) < CACHE_DURATION) {
    return cached.data;
  }

  try {
    // Fetch from DummyJSON API directly to get diverse products
    const response = await fetch('https://dummyjson.com/products?limit=100');
    const data = await response.json();

    // Transform products and assign random categories
    const categoryValues = Object.keys(categories);
    const allProducts = data.products.map((product, index) => {
      const randomCategory = categoryValues[index % categoryValues.length];
      return {
        id: `all-${product.id}`, // Unique ID for all products page
        originalId: product.id,
        name: product.title,
        price: product.price,
        originalPrice: product.price + (product.price * (product.discountPercentage / 100)),
        image: product.thumbnail,
        images: product.images || [product.thumbnail],
        description: product.description,
        category: randomCategory,
        rating: product.rating || 4.5,
        stock: product.stock || 10,
        inStock: (product.stock || 10) > 0,
        brand: product.brand || 'Organic Farm',
        discount: product.discountPercentage || 0,
        weight: '1 lb',
        origin: 'Local Farm',
        organic: true,
        freshness: 'Fresh',
        tags: product.tags || []
      };
    });

    const result = {
      products: allProducts,
      total: allProducts.length
    };

    // Cache the result
    productCache.set(cacheKey, {
      data: result,
      timestamp: Date.now()
    });

    return result;
  } catch (error) {
    console.error('Error fetching all products:', error);

    // Return cached data if available
    if (cached) {
      return cached.data;
    }

    return {
      products: [],
      total: 0
    };
  }
};

// Search products
export const searchProducts = async (query) => {
  if (!query || query.trim().length < 2) {
    return {
      products: [],
      total: 0,
      query: query
    };
  }
  
  const cacheKey = `search_${query.toLowerCase()}`;
  const cached = productCache.get(cacheKey);
  
  // Return cached data if still valid
  if (cached && (Date.now() - cached.timestamp) < CACHE_DURATION) {
    return cached.data;
  }
  
  try {
    const data = await searchAllProducts(query);
    
    // Cache the result
    productCache.set(cacheKey, {
      data,
      timestamp: Date.now()
    });
    
    return data;
  } catch (error) {
    console.error(`Error searching products for query "${query}":`, error);
    
    // Return cached data if available
    if (cached) {
      return cached.data;
    }
    
    return {
      products: [],
      total: 0,
      query
    };
  }
};

// Get product by ID
export const getProductById = async (productId) => {
  // First check cache for the product
  for (const [key, cached] of productCache.entries()) {
    if (cached.data && cached.data.products) {
      const product = cached.data.products.find(p => p.id === parseInt(productId));
      if (product) {
        return product;
      }
    }
  }
  
  // If not found in cache, try to fetch from API
  try {
    const response = await fetch(`https://dummyjson.com/products/${productId}`);
    const apiProduct = await response.json();
    
    // Transform API product to match our structure
    const product = {
      id: apiProduct.id,
      name: apiProduct.title,
      price: apiProduct.price,
      originalPrice: apiProduct.price + (apiProduct.price * (apiProduct.discountPercentage / 100)),
      image: apiProduct.thumbnail,
      images: apiProduct.images || [apiProduct.thumbnail],
      description: apiProduct.description,
      category: 'Products',
      rating: apiProduct.rating || 4.5,
      stock: apiProduct.stock || 10,
      brand: apiProduct.brand || 'Organic Farm',
      discount: apiProduct.discountPercentage || 0,
      weight: '1 lb',
      origin: 'Local Farm',
      organic: true,
      freshness: 'Fresh',
      tags: apiProduct.tags || []
    };
    
    return product;
  } catch (error) {
    console.error(`Error fetching product ${productId}:`, error);
    return null;
  }
};

// Get featured products for home page
export const getFeaturedProducts = async () => {
  try {
    const fruitsData = await getProductsByCategory('Fruits');
    const veggiesData = await getProductsByCategory('Veggies');
    
    const featured = [
      ...fruitsData.products.slice(0, 3),
      ...veggiesData.products.slice(0, 3)
    ];
    
    return {
      products: featured,
      total: featured.length
    };
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return {
      products: [],
      total: 0
    };
  }
};

// Filter products
export const filterProducts = (products, filters) => {
  if (!products || !Array.isArray(products)) {
    return [];
  }
  
  let filtered = [...products];
  
  // Price range filter
  if (filters.priceRange && filters.priceRange.length === 2) {
    const [min, max] = filters.priceRange;
    filtered = filtered.filter(product => 
      product.price >= min && product.price <= max
    );
  }
  
  // Rating filter
  if (filters.rating && filters.rating > 0) {
    filtered = filtered.filter(product => 
      product.rating >= filters.rating
    );
  }
  
  // Brand filter
  if (filters.brand && filters.brand.length > 0) {
    filtered = filtered.filter(product => 
      filters.brand.includes(product.brand)
    );
  }
  
  // Organic filter
  if (filters.organic === true) {
    filtered = filtered.filter(product => product.organic === true);
  }
  
  // In stock filter
  if (filters.inStock === true) {
    filtered = filtered.filter(product => product.stock > 0);
  }
  
  // Sort products
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'price_low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Keep original order
        break;
    }
  }
  
  return filtered;
};

// Clear cache (useful for refreshing data)
export const clearCache = () => {
  productCache.clear();
};

// Get cache stats (for debugging)
export const getCacheStats = () => {
  return {
    size: productCache.size,
    keys: Array.from(productCache.keys())
  };
};

export default {
  categories,
  getProductsByCategory,
  getAllProducts,
  searchProducts,
  getProductById,
  getFeaturedProducts,
  filterProducts,
  clearCache,
  getCacheStats
};
