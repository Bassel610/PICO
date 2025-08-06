// API service for fetching products from DummyJSON

const BASE_URL = 'https://dummyjson.com';

// Fetch all products with pagination
export const fetchProducts = async (limit = 30, skip = 0) => {
  try {
    const response = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

// Fetch products by category
export const fetchProductsByCategory = async (category, limit = 30) => {
  try {
    const response = await fetch(`${BASE_URL}/products/category/${category}?limit=${limit}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }
};

// Fetch single product by ID
export const fetchProductById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    throw error;
  }
};

// Search products
export const searchProducts = async (query, limit = 30) => {
  try {
    const response = await fetch(`${BASE_URL}/products/search?q=${query}&limit=${limit}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
};

// Fetch all categories
export const fetchCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products/categories`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

// Map API categories to your app categories
export const categoryMapping = {
  'Fruits': 'groceries',
  'Veggies': 'groceries',
  'Herbs': 'groceries',
  'Honey': 'groceries',
  'Gift': 'beauty'
};

// Transform API product to match your app structure
const transformProduct = (product, picoCategory) => ({
  id: `${picoCategory}-${product.id}`, // Make unique IDs by prefixing with category
  originalId: product.id, // Keep original ID for API calls
  name: product.title,
  price: product.price,
  originalPrice: product.price + (product.price * (product.discountPercentage / 100)),
  image: product.thumbnail,
  images: product.images || [product.thumbnail],
  description: product.description,
  category: picoCategory,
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
});

// Fetch products for your specific categories
export const fetchPicoProducts = async (picoCategory) => {
  const apiCategory = categoryMapping[picoCategory] || 'groceries';

  try {
    // Fetch more products to ensure pagination works
    const data = await fetchProductsByCategory(apiCategory, 50);

    // Filter and transform products to match your needs
    const filteredProducts = data.products.map(product =>
      transformProduct(product, picoCategory)
    );

    return {
      products: filteredProducts,
      total: data.total,
      skip: data.skip,
      limit: data.limit
    };
  } catch (error) {
    console.error('Error fetching Pico products:', error);
    throw error;
  }
};

// Alternative: FakeStore API (simpler but less variety)
export const fetchFakeStoreProducts = async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    
    return data.map(product => ({
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
      description: product.description,
      category: product.category,
      rating: product.rating.rate
    }));
  } catch (error) {
    console.error('Error fetching FakeStore products:', error);
    throw error;
  }
};

// Mock fresh produce data (as fallback)
export const mockFreshProduce = {
  fruits: [
    { id: 1, name: 'Organic Apples', price: 4.99, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400' },
    { id: 2, name: 'Fresh Bananas', price: 2.99, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400' },
    { id: 3, name: 'Strawberries', price: 6.99, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400' }
  ],
  vegetables: [
    { id: 4, name: 'Organic Carrots', price: 3.49, image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400' },
    { id: 5, name: 'Fresh Spinach', price: 2.99, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400' },
    { id: 6, name: 'Bell Peppers', price: 4.99, image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400' }
  ]
};

// Search across all products
export const searchAllProducts = async (query) => {
  try {
    const data = await searchProducts(query, 50);
    const transformedProducts = data.products.map(product =>
      transformProduct(product, 'Search Results')
    );

    return {
      products: transformedProducts,
      total: data.total,
      query
    };
  } catch (error) {
    console.error('Error searching products:', error);
    return {
      products: [],
      total: 0,
      query
    };
  }
};

export default {
  fetchProducts,
  fetchProductsByCategory,
  fetchProductById,
  searchProducts,
  fetchCategories,
  fetchPicoProducts,
  searchAllProducts,
  fetchFakeStoreProducts,
  mockFreshProduce
};
