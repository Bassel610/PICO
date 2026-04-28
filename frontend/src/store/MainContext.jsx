import { createContext, useContext, useEffect, useReducer, useRef, useCallback } from 'react';
import logoTrans from '@/assets/Pico.png';
import logo from '@/assets/Frame 263.png';
import {
  getAllProducts,
  getProductsByCategory,
  searchProducts as apiSearchProducts,
} from '@/api/products.api';
import { listCategories } from '@/api/categories.api';
import {
  fetchCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearCart as clearCartRemote,
} from '@/api/cart.api';
import {
  fetchWishlist,
  addWishlistItem,
  removeWishlistItem,
  clearWishlist as clearWishlistRemote,
} from '@/api/wishlist.api';
import authService from '@/features/auth/authService';
import {
  saveCart,
  saveWishlist,
  clearCartCache,
  clearWishlistCache,
} from '@/features/cart/cart.storage';
import { ACTIONS } from './actionTypes.js';
import { mainReducer } from './reducer.js';
import { initialState } from './initialState.js';

const MainContext = createContext(undefined);

export function MainProvider({ children }) {
  const [state, dispatch] = useReducer(mainReducer, initialState);

  // ---- Persistence side effects --------------------------------------

  useEffect(() => {
    saveCart(state.cart);
  }, [state.cart]);

  useEffect(() => {
    saveWishlist(state.wishlist);
  }, [state.wishlist]);

  useEffect(() => {
    if (state.savedPaymentDetails) {
      localStorage.setItem('picoPaymentDetails', JSON.stringify(state.savedPaymentDetails));
    } else {
      localStorage.removeItem('picoPaymentDetails');
    }
  }, [state.savedPaymentDetails]);

  useEffect(() => {
    if (state.orderHistory.length > 0) {
      localStorage.setItem('picoOrders', JSON.stringify(state.orderHistory));
    }
  }, [state.orderHistory]);

  // ---- Boot: categories + auth subscription --------------------------

  useEffect(() => {
    let cancelled = false;
    listCategories()
      .then((categories) => {
        if (!cancelled) dispatch({ type: ACTIONS.CATEGORIES_LOAD_SUCCESS, payload: categories });
      })
      .catch((err) => console.warn('Failed to load categories:', err));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const unsub = authService.onAuthChange((profile) => {
      dispatch({ type: ACTIONS.SET_USER, payload: profile });
    });
    return unsub;
  }, []);

  // Sync cart/wishlist from backend when the user signs in.
  useEffect(() => {
    if (!state.isAuthenticated) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const [cart, wishlist] = await Promise.all([fetchCart(), fetchWishlist()]);
        if (cancelled) return;
        if (cart) dispatch({ type: ACTIONS.SET_CART, payload: normalizeRemoteCart(cart) });
        if (wishlist) {
          dispatch({ type: ACTIONS.SET_WISHLIST, payload: normalizeRemoteWishlist(wishlist) });
        }
      } catch (e) {
        console.warn('Cart/wishlist sync failed:', e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [state.isAuthenticated]);

  // ---- Cart actions --------------------------------------------------
  // Action creators are wrapped in useCallback so consumers can list them in
  // useEffect deps without re-firing on every render. dispatch is already
  // stable, so the dependency arrays stay empty.

  const addToCart = useCallback((product, quantity = 1) => {
    dispatch({ type: ACTIONS.ADD_TO_CART, payload: { ...product, quantity } });
    addCartItem(product, quantity).catch((e) => console.warn('cart add remote:', e));
  }, []);
  const removeFromCart = useCallback((productId) => {
    dispatch({ type: ACTIONS.REMOVE_FROM_CART, payload: productId });
    removeCartItem(productId).catch((e) => console.warn('cart remove remote:', e));
  }, []);
  const updateCartQuantity = useCallback((productId, quantity) => {
    dispatch({ type: ACTIONS.UPDATE_CART_QUANTITY, payload: { id: productId, quantity } });
    updateCartItem(productId, quantity).catch((e) => console.warn('cart update remote:', e));
  }, []);
  const clearCart = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_CART });
    clearCartCache();
    clearCartRemote().catch((e) => console.warn('cart clear remote:', e));
  }, []);

  // ---- Wishlist actions ----------------------------------------------

  const addToWishlist = useCallback((product) => {
    dispatch({ type: ACTIONS.ADD_TO_WISHLIST, payload: product });
    addWishlistItem(product).catch((e) => console.warn('wishlist add remote:', e));
  }, []);
  const removeFromWishlist = useCallback((productId) => {
    dispatch({ type: ACTIONS.REMOVE_FROM_WISHLIST, payload: productId });
    removeWishlistItem(productId).catch((e) => console.warn('wishlist remove remote:', e));
  }, []);
  const clearWishlist = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_WISHLIST });
    clearWishlistCache();
    clearWishlistRemote().catch((e) => console.warn('wishlist clear remote:', e));
  }, []);

  // ---- User ----------------------------------------------------------

  const setUser = useCallback((user) => dispatch({ type: ACTIONS.SET_USER, payload: user }), []);
  const logoutUser = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      dispatch({ type: ACTIONS.LOGOUT_USER });
      clearCartCache();
      clearWishlistCache();
    }
  }, []);

  // ---- Products (in-flight ref keeps the callback identity stable;
  //   putting state.loading in the deps caused an infinite render loop) -

  const productsInFlight = useRef(false);

  const runProductLoad = useCallback(async (fn) => {
    if (productsInFlight.current) return;
    productsInFlight.current = true;
    dispatch({ type: ACTIONS.PRODUCTS_LOAD_START });
    try {
      const data = await fn();
      dispatch({ type: ACTIONS.PRODUCTS_LOAD_SUCCESS, payload: data.products });
    } catch (error) {
      dispatch({ type: ACTIONS.PRODUCTS_LOAD_ERROR, payload: error.message });
    } finally {
      productsInFlight.current = false;
    }
  }, []);

  const loadAllProducts = useCallback(() => runProductLoad(getAllProducts), [runProductLoad]);

  const loadProductsByCategory = useCallback(
    (category) => runProductLoad(() => getProductsByCategory(category)),
    [runProductLoad]
  );

  const searchProductsAPI = useCallback(
    (query) => {
      if (!query || query.trim().length < 2) return undefined;
      return runProductLoad(() => apiSearchProducts(query));
    },
    [runProductLoad]
  );

  // ---- Misc ----------------------------------------------------------

  const setSearchQuery = useCallback(
    (query) => dispatch({ type: ACTIONS.SET_SEARCH_QUERY, payload: query }),
    []
  );
  const setFilters = useCallback(
    (filters) => dispatch({ type: ACTIONS.SET_FILTERS, payload: filters }),
    []
  );
  const setOrderHistory = useCallback(
    (orders) => dispatch({ type: ACTIONS.SET_ORDER_HISTORY, payload: orders }),
    []
  );
  const addOrder = useCallback(
    (order) => dispatch({ type: ACTIONS.ADD_ORDER, payload: order }),
    []
  );
  const clearPaymentDetails = useCallback(
    () => dispatch({ type: ACTIONS.CLEAR_PAYMENT_DETAILS }),
    []
  );
  const savePaymentDetails = useCallback((details) => {
    const safe = {
      cardholderName: details.cardholderName,
      billingAddress: details.billingAddress,
      billingFirstName: details.billingFirstName,
      billingLastName: details.billingLastName,
      billingAddress1: details.billingAddress1,
      billingCity: details.billingCity,
      billingState: details.billingState,
      billingZipCode: details.billingZipCode,
      billingCountry: details.billingCountry,
      cardLast4: details.cardNumber ? details.cardNumber.replace(/\s/g, '').slice(-4) : '',
      cardType: details.cardNumber ? detectCardType(details.cardNumber) : '',
    };
    dispatch({ type: ACTIONS.SAVE_PAYMENT_DETAILS, payload: safe });
  }, []);

  const value = {
    ...state,
    // Backwards-compatible aliases — older components read `loading` and
    // `error`; the reducer now namespaces these as `productsLoading` /
    // `productsError`. The aliases let consumers migrate at their own pace.
    loading: state.productsLoading,
    error: state.productsError,
    logoTrans,
    logo,

    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,

    setUser,
    logoutUser,

    setSearchQuery,
    setFilters,
    loadAllProducts,
    loadProductsByCategory,
    searchProductsAPI,

    savePaymentDetails,
    clearPaymentDetails,
    setOrderHistory,
    addOrder,

    isInCart: (productId) => state.cart.some((i) => i.id === productId),
    isInWishlist: (productId) => state.wishlist.some((i) => i.id === productId),
    getCartItemQuantity: (productId) =>
      state.cart.find((i) => i.id === productId)?.quantity || 0,
  };

  return <MainContext.Provider value={value}>{children}</MainContext.Provider>;
}

export const useMainContext = () => {
  const ctx = useContext(MainContext);
  if (!ctx) throw new Error('useMainContext must be used within a MainProvider');
  return ctx;
};

// ---- Helpers --------------------------------------------------------------

const normalizeRemoteCart = (items) =>
  (items || []).map((i) => ({
    id: i.productId ?? i.id,
    name: i.name,
    price: i.price,
    originalPrice: i.originalPrice,
    image: i.image,
    category: i.category,
    weight: i.weight,
    stockQuantity: i.stockQuantity,
    quantity: i.quantity,
  }));

const normalizeRemoteWishlist = (items) =>
  (items || []).map((i) => ({
    id: i.productId ?? i.id,
    name: i.name,
    price: i.price,
    originalPrice: i.originalPrice,
    image: i.image,
    category: i.category,
    rating: i.rating,
  }));

const detectCardType = (number) => {
  const n = number.replace(/\s/g, '');
  if (n.startsWith('4')) return 'Visa';
  if (n.startsWith('5') || n.startsWith('2')) return 'Mastercard';
  if (n.startsWith('3')) return 'American Express';
  if (n.startsWith('6')) return 'Discover';
  return 'Card';
};
