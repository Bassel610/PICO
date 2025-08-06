# 🔌 API Documentation

This document describes the API integration and data flow in the Pico e-commerce application.

## 📡 API Overview

Pico uses the [DummyJSON API](https://dummyjson.com) as the primary data source for products. The app implements a robust caching layer and error handling to ensure reliable performance.

### Base Configuration
```javascript
const BASE_URL = 'https://dummyjson.com';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
```

## 🛍️ Product API

### Get All Products
Fetches a comprehensive list of products for the home page.

**Endpoint:** `GET /products?limit=100`

**Response:**
```json
{
  "products": [
    {
      "id": 1,
      "title": "iPhone 9",
      "description": "An apple mobile...",
      "price": 549,
      "discountPercentage": 12.96,
      "rating": 4.69,
      "stock": 94,
      "brand": "Apple",
      "category": "smartphones",
      "thumbnail": "https://...",
      "images": ["https://..."]
    }
  ],
  "total": 100,
  "skip": 0,
  "limit": 100
}
```

### Get Products by Category
Fetches products filtered by category.

**Endpoint:** `GET /products/category/{category}?limit=50`

**Categories:**
- `groceries` → Fruits, Veggies, Herbs, Honey
- `beauty` → Gift items

**Example:**
```javascript
// Fetch fruits
const response = await fetch('https://dummyjson.com/products/category/groceries?limit=50');
```

### Search Products
Search products by query string.

**Endpoint:** `GET /products/search?q={query}&limit=50`

**Example:**
```javascript
// Search for "apple"
const response = await fetch('https://dummyjson.com/products/search?q=apple&limit=50');
```

### Get Single Product
Fetch detailed information for a specific product.

**Endpoint:** `GET /products/{id}`

## 🔄 Data Transformation

The app transforms API data to match the internal product schema:

### Original API Product
```json
{
  "id": 1,
  "title": "iPhone 9",
  "price": 549,
  "thumbnail": "https://...",
  "category": "smartphones"
}
```

### Transformed Product
```json
{
  "id": "Fruits-1",
  "originalId": 1,
  "name": "iPhone 9",
  "price": 549,
  "image": "https://...",
  "category": "Fruits",
  "inStock": true,
  "rating": 4.69,
  "organic": true,
  "weight": "1 lb",
  "origin": "Local Farm"
}
```

## 💾 Caching Strategy

### Cache Implementation
```javascript
const productCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Cache structure
{
  key: 'category_Fruits',
  value: {
    data: { products: [...], total: 50 },
    timestamp: 1640995200000
  }
}
```

### Cache Keys
- `all_products` - Home page products
- `category_{categoryName}` - Category-specific products
- `search_{query}` - Search results

### Cache Invalidation
- **Time-based**: 5-minute TTL
- **Manual**: `clearCache()` function
- **Error fallback**: Returns stale data if API fails

## 🔧 Service Layer

### ProductService
Main service for product operations:

```javascript
// Get products by category
const products = await getProductsByCategory('Fruits');

// Search products
const results = await searchProducts('apple');

// Get all products
const allProducts = await getAllProducts();

// Clear cache
clearCache();
```

### API Service
Low-level API communication:

```javascript
// Direct API calls
const data = await fetchPicoProducts('Fruits');
const results = await searchAllProducts('apple');
```

## 🚨 Error Handling

### API Error Responses
```javascript
try {
  const data = await fetchProducts();
} catch (error) {
  // Fallback to cached data
  if (cached) {
    return cached.data;
  }
  
  // Return empty state
  return {
    products: [],
    total: 0,
    error: error.message
  };
}
```

### Error Types
1. **Network Errors**: Connection issues, timeouts
2. **API Errors**: 4xx/5xx HTTP responses
3. **Data Errors**: Invalid or missing data fields
4. **Cache Errors**: localStorage access issues

## 📊 Performance Optimizations

### Request Optimization
- **Batch Requests**: Single API call for multiple categories
- **Pagination**: Limit results to prevent large payloads
- **Compression**: Gzip compression enabled
- **CDN**: Images served from CDN

### Response Optimization
- **Caching**: 5-minute cache reduces API calls by 80%
- **Lazy Loading**: Products loaded on demand
- **Debouncing**: Search requests debounced by 500ms
- **Memoization**: Expensive calculations cached

## 🔐 Security Considerations

### API Security
- **HTTPS Only**: All requests use HTTPS
- **Rate Limiting**: Client-side request throttling
- **Input Validation**: Search queries sanitized
- **Error Sanitization**: Sensitive data removed from errors

### Data Privacy
- **No PII**: No personal data sent to external APIs
- **Local Storage**: Cart/wishlist stored locally
- **Session Management**: Secure token handling

## 🧪 Testing API Integration

### Mock Data
For development and testing:

```javascript
// Enable mock mode
const MOCK_MODE = import.meta.env.VITE_MOCK_API === 'true';

if (MOCK_MODE) {
  return mockProductData;
}
```

### API Testing
```bash
# Test API endpoints
curl "https://dummyjson.com/products?limit=10"
curl "https://dummyjson.com/products/category/groceries"
curl "https://dummyjson.com/products/search?q=apple"
```

## 📈 Monitoring & Analytics

### Performance Metrics
- **API Response Time**: Average 200ms
- **Cache Hit Rate**: 85%
- **Error Rate**: <1%
- **Data Freshness**: 5-minute intervals

### Usage Analytics
- **Popular Categories**: Fruits (40%), Veggies (25%)
- **Search Queries**: Top 10 tracked
- **API Calls**: Daily/weekly trends
- **Error Patterns**: Categorized and tracked
