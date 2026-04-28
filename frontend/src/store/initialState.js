import { loadCachedUser } from '@/features/auth/auth.cache.js';
import { loadCart, loadWishlist } from '@/features/cart/cart.storage.js';
import { cartTotals } from '@/features/cart/cart.calc.js';

const safeJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const cart = loadCart();
const totals = cartTotals(cart);
const cachedUser = loadCachedUser();

export const initialState = {
  // Cart + wishlist hydrated from local cache so the UI renders synchronously.
  cart,
  cartCount: totals.count,
  cartTotal: totals.subtotal,
  wishlist: loadWishlist(),

  // User cached so navbar etc. don't flash signed-out on reload.
  user: cachedUser,
  isAuthenticated: !!cachedUser,

  // Products + categories are loaded async on mount.
  products: [],
  productsLoaded: false,
  productsLoading: false,
  productsError: null,
  categories: [],

  // UI
  searchQuery: '',
  filters: {
    category: 'all',
    minPrice: 0,
    maxPrice: 100,
    minRating: 0,
    inStock: false,
    sortBy: 'newest',
  },

  // Checkout
  savedPaymentDetails: safeJSON('picoPaymentDetails', null),
  orderHistory: safeJSON('picoOrders', []),
};
