import { createContext, useContext, useReducer, useEffect, useCallback, useState } from 'react';
import { categories } from '../data/products';
import logoTrans from '../assets/Pico.png'
import logo from '../assets/Frame 263.png'
import CartService from '../services/cartService';
import AuthService from '../services/authService';
import { getAllProducts, getProductsByCategory, searchProducts as apiSearchProducts } from '../services/productService';

// Create the context with a default value
const MainContext = createContext(undefined);

// Action types for reducer
const actionTypes = {
  // Cart actions
  ADD_TO_CART: 'ADD_TO_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  UPDATE_CART_QUANTITY: 'UPDATE_CART_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',

  // User actions
  SET_USER: 'SET_USER',
  LOGOUT_USER: 'LOGOUT_USER',

  // UI actions
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',

  // Wishlist actions
  ADD_TO_WISHLIST: 'ADD_TO_WISHLIST',
  REMOVE_FROM_WISHLIST: 'REMOVE_FROM_WISHLIST',

  // Search and filters
  SET_SEARCH_QUERY: 'SET_SEARCH_QUERY',
  SET_FILTERS: 'SET_FILTERS',

  // Product actions
  SET_PRODUCTS: 'SET_PRODUCTS',
  LOAD_PRODUCTS_START: 'LOAD_PRODUCTS_START',
  LOAD_PRODUCTS_SUCCESS: 'LOAD_PRODUCTS_SUCCESS',
  LOAD_PRODUCTS_ERROR: 'LOAD_PRODUCTS_ERROR',

  // Payment actions
  SAVE_PAYMENT_DETAILS: 'SAVE_PAYMENT_DETAILS',
  CLEAR_PAYMENT_DETAILS: 'CLEAR_PAYMENT_DETAILS',

  // Order history actions
  SET_ORDER_HISTORY: 'SET_ORDER_HISTORY',
  ADD_ORDER: 'ADD_ORDER',
  
  // Cart totals update
  UPDATE_CART_TOTALS: 'UPDATE_CART_TOTALS',
};

// Load saved payment details from localStorage
const loadSavedPaymentDetails = () => {
  try {
    const saved = localStorage.getItem('picoPaymentDetails');
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.warn('Failed to load payment details:', error);
    return null;
  }
};

// Load order history from localStorage
const loadOrderHistory = () => {
  try {
    const saved = localStorage.getItem('picoOrders');
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.warn('Failed to load order history:', error);
    return [];
  }
};

// Initial state
const initialState = {
  // Cart state
  cart: CartService.loadCart(),
  cartTotal: 0,
  cartCount: 0,

  // User state
  user: AuthService.getUser(),
  isAuthenticated: !!AuthService.getUser(),

  // UI state
  loading: false,
  error: null,

  // Wishlist
  wishlist: CartService.loadWishlist(),

  // Payment details
  savedPaymentDetails: loadSavedPaymentDetails(),

  // Order history
  orderHistory: loadOrderHistory(),

  // Search and filters
  searchQuery: '',
  filters: {
    category: 'all',
    minPrice: 0,
    maxPrice: 100,
    minRating: 0,
    inStock: false,
    sortBy: 'newest'
  },

  // Products (will be loaded from API)
  products: [],
  categories: categories,
  productsLoaded: false,
};

// Reducer function
const mainReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.ADD_TO_CART: {
      const existingItem = state.cart.find(item => item.id === action.payload.id);

      if (existingItem) {
        const updatedCart = state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
            : item
        );
        return {
          ...state,
          cart: updatedCart,
          cartCount: updatedCart.reduce((total, item) => total + item.quantity, 0),
          cartTotal: updatedCart.reduce((total, item) => total + (item.price * item.quantity), 0)
        };
      } else {
        const newItem = { ...action.payload, quantity: action.payload.quantity || 1 };
        const updatedCart = [...state.cart, newItem];
        return {
          ...state,
          cart: updatedCart,
          cartCount: updatedCart.reduce((total, item) => total + item.quantity, 0),
          cartTotal: updatedCart.reduce((total, item) => total + (item.price * item.quantity), 0)
        };
      }
    }

    case actionTypes.REMOVE_FROM_CART: {
      const updatedCart = state.cart.filter(item => item.id !== action.payload);
      return {
        ...state,
        cart: updatedCart,
        cartCount: updatedCart.reduce((total, item) => total + item.quantity, 0),
        cartTotal: updatedCart.reduce((total, item) => total + (item.price * item.quantity), 0)
      };
    }

    case actionTypes.UPDATE_CART_QUANTITY: {
      const updatedCart = state.cart.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      ).filter(item => item.quantity > 0);

      return {
        ...state,
        cart: updatedCart,
        cartCount: updatedCart.reduce((total, item) => total + item.quantity, 0),
        cartTotal: updatedCart.reduce((total, item) => total + (item.price * item.quantity), 0)
      };
    }

    case actionTypes.CLEAR_CART:
      return {
        ...state,
        cart: [],
        cartCount: 0,
        cartTotal: 0
      };

    case actionTypes.ADD_TO_WISHLIST: {
      const isAlreadyInWishlist = state.wishlist.some(item => item.id === action.payload.id);
      if (!isAlreadyInWishlist) {
        return {
          ...state,
          wishlist: [...state.wishlist, action.payload]
        };
      }
      return state;
    }

    case actionTypes.REMOVE_FROM_WISHLIST:
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.id !== action.payload)
      };

    case actionTypes.SET_USER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload
      };

    case actionTypes.LOGOUT_USER:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        cart: [],
        cartCount: 0,
        cartTotal: 0,
        wishlist: []
      };

    case actionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };

    case actionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };

    case actionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };

    case actionTypes.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload
      };

    case actionTypes.SET_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };

    case actionTypes.LOAD_PRODUCTS_START:
      return {
        ...state,
        loading: true,
        error: null
      };

    case actionTypes.LOAD_PRODUCTS_SUCCESS:
      return {
        ...state,
        products: action.payload,
        productsLoaded: true,
        loading: false,
        error: null
      };

    case actionTypes.LOAD_PRODUCTS_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
        productsLoaded: false
      };

    case actionTypes.SET_PRODUCTS:
      return {
        ...state,
        products: action.payload,
        loading: false,
        error: null
      };

    case actionTypes.SAVE_PAYMENT_DETAILS:
      return {
        ...state,
        savedPaymentDetails: action.payload
      };

    case actionTypes.CLEAR_PAYMENT_DETAILS:
      return {
        ...state,
        savedPaymentDetails: null
      };

    case actionTypes.SET_ORDER_HISTORY:
      return {
        ...state,
        orderHistory: action.payload
      };

    case actionTypes.ADD_ORDER:
      return {
        ...state,
        orderHistory: [action.payload, ...state.orderHistory]
      };

    case actionTypes.UPDATE_CART_TOTALS:
      return {
        ...state,
        cartTotal: action.payload.cartTotal,
        cartCount: action.payload.cartCount
      };

    default:
      return state;
  }
};

export const MainProvider = ({ children }) => {
  const [state, dispatch] = useReducer(mainReducer, initialState);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize cart totals on mount
  useEffect(() => {
    console.log('🔄 Initializing cart from localStorage:', state.cart);
    
    const cartTotal = CartService.calculateCartTotal(state.cart);
    const cartCount = CartService.calculateCartCount(state.cart);

    console.log('📊 Calculated totals:', { cartTotal, cartCount });

    if (cartTotal !== state.cartTotal || cartCount !== state.cartCount) {
      dispatch({
        type: actionTypes.UPDATE_CART_TOTALS,
        payload: { cartTotal, cartCount }
      });
    }
    
    // Mark as initialized after first render
    setIsInitialized(true);
    console.log('✅ Cart initialized');
  }, []);

  // Save cart to localStorage whenever it changes (but not on initial load)
  useEffect(() => {
    if (isInitialized && state.cart) {
      console.log('💾 Saving cart to localStorage:', state.cart);
      CartService.saveCart(state.cart);
    }
  }, [state.cart, isInitialized]);

  // Save wishlist to localStorage whenever it changes (but not on initial load)
  useEffect(() => {
    if (isInitialized && state.wishlist) {
      CartService.saveWishlist(state.wishlist);
    }
  }, [state.wishlist, isInitialized]);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('picoUser', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('picoUser');
    }
  }, [state.user]);

  // Save payment details to localStorage whenever they change
  useEffect(() => {
    if (state.savedPaymentDetails) {
      localStorage.setItem('picoPaymentDetails', JSON.stringify(state.savedPaymentDetails));
    } else {
      localStorage.removeItem('picoPaymentDetails');
    }
  }, [state.savedPaymentDetails]);

  // Save order history to localStorage whenever it changes
  useEffect(() => {
    if (state.orderHistory && state.orderHistory.length > 0) {
      localStorage.setItem('picoOrders', JSON.stringify(state.orderHistory));
    }
  }, [state.orderHistory]);

  // Action creators
  const addToCart = (product, quantity = 1) => {
    dispatch({ type: actionTypes.ADD_TO_CART, payload: { ...product, quantity } });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: actionTypes.REMOVE_FROM_CART, payload: productId });
  };

  const updateCartQuantity = (productId, quantity) => {
    dispatch({ type: actionTypes.UPDATE_CART_QUANTITY, payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: actionTypes.CLEAR_CART });
    CartService.clearCart(); // Also clear from localStorage
  };

  const addToWishlist = (product) => {
    dispatch({ type: actionTypes.ADD_TO_WISHLIST, payload: product });
  };

  const removeFromWishlist = (productId) => {
    dispatch({ type: actionTypes.REMOVE_FROM_WISHLIST, payload: productId });
  };

  const clearWishlist = () => {
    // Clear all wishlist items
    state.wishlist.forEach(item => {
      dispatch({ type: actionTypes.REMOVE_FROM_WISHLIST, payload: item.id });
    });
    CartService.clearWishlist(); // Also clear from localStorage
  };

  const setUser = (user) => {
    dispatch({ type: actionTypes.SET_USER, payload: user });
  };

  const logoutUser = () => {
    dispatch({ type: actionTypes.LOGOUT_USER });
    // Clear all localStorage data on logout
    CartService.clearCart();
    CartService.clearWishlist();
    AuthService.clearUser();
    AuthService.clearSession();
  };

  const setLoading = (loading) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: actionTypes.SET_ERROR, payload: error });
  };

  const clearError = () => {
    dispatch({ type: actionTypes.CLEAR_ERROR });
  };

  const setSearchQuery = (query) => {
    dispatch({ type: actionTypes.SET_SEARCH_QUERY, payload: query });
  };

  const setFilters = (filters) => {
    dispatch({ type: actionTypes.SET_FILTERS, payload: filters });
  };

  const savePaymentDetails = (details) => {
    // Remove sensitive data before saving
    const safeDetails = {
      cardholderName: details.cardholderName,
      billingAddress: details.billingAddress,
      billingFirstName: details.billingFirstName,
      billingLastName: details.billingLastName,
      billingAddress1: details.billingAddress1,
      billingCity: details.billingCity,
      billingState: details.billingState,
      billingZipCode: details.billingZipCode,
      billingCountry: details.billingCountry,
      // Store only last 4 digits of card
      cardLast4: details.cardNumber ? details.cardNumber.replace(/\s/g, '').slice(-4) : '',
      cardType: details.cardNumber ? getCardType(details.cardNumber) : '',
    };
    dispatch({ type: actionTypes.SAVE_PAYMENT_DETAILS, payload: safeDetails });
  };

  const clearPaymentDetails = () => {
    dispatch({ type: actionTypes.CLEAR_PAYMENT_DETAILS });
  };

  const setOrderHistory = (orders) => {
    dispatch({ type: actionTypes.SET_ORDER_HISTORY, payload: orders });
  };

  const addOrder = (order) => {
    dispatch({ type: actionTypes.ADD_ORDER, payload: order });
  };

  const getCardType = (number) => {
    const cleanNumber = number.replace(/\s/g, '');
    if (cleanNumber.startsWith('4')) return 'Visa';
    if (cleanNumber.startsWith('5') || cleanNumber.startsWith('2')) return 'Mastercard';
    if (cleanNumber.startsWith('3')) return 'American Express';
    if (cleanNumber.startsWith('6')) return 'Discover';
    return 'Card';
  };

  // Product loading functions
  const loadAllProducts = useCallback(async () => {
    if (state.loading) return; // Prevent multiple simultaneous calls

    dispatch({ type: actionTypes.LOAD_PRODUCTS_START });
    try {
      const data = await getAllProducts();
      dispatch({ type: actionTypes.LOAD_PRODUCTS_SUCCESS, payload: data.products });
    } catch (error) {
      dispatch({ type: actionTypes.LOAD_PRODUCTS_ERROR, payload: error.message });
    }
  }, [state.loading]);

  const loadProductsByCategory = useCallback(async (category) => {
    if (state.loading) return; // Prevent multiple simultaneous calls

    dispatch({ type: actionTypes.LOAD_PRODUCTS_START });
    try {
      const data = await getProductsByCategory(category);
      dispatch({ type: actionTypes.SET_PRODUCTS, payload: data.products });
    } catch (error) {
      dispatch({ type: actionTypes.LOAD_PRODUCTS_ERROR, payload: error.message });
    }
  }, [state.loading]);

  const searchProductsAPI = useCallback(async (query) => {
    if (!query || query.trim().length < 2) {
      return;
    }

    if (state.loading) return; // Prevent multiple simultaneous calls

    dispatch({ type: actionTypes.LOAD_PRODUCTS_START });
    try {
      const data = await apiSearchProducts(query);
      dispatch({ type: actionTypes.SET_PRODUCTS, payload: data.products });
    } catch (error) {
      dispatch({ type: actionTypes.LOAD_PRODUCTS_ERROR, payload: error.message });
    }
  }, [state.loading]);

  const value = {
    // State
    ...state,

    // Legacy support for existing components
    logoTrans,
    logo,
    categories,

    // Actions
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    setUser,
    logoutUser,
    setLoading,
    setError,
    clearError,
    setSearchQuery,
    setFilters,
    loadAllProducts,
    loadProductsByCategory,
    searchProductsAPI,
    savePaymentDetails,
    clearPaymentDetails,
    setOrderHistory,
    addOrder,

    // Helper functions
    isInCart: (productId) => state.cart.some(item => item.id === productId),
    isInWishlist: (productId) => state.wishlist.some(item => item.id === productId),
    getCartItemQuantity: (productId) => {
      const item = state.cart.find(item => item.id === productId);
      return item ? item.quantity : 0;
    },
  };

  return (
    <MainContext.Provider value={value}>
      {children}
    </MainContext.Provider>
  );
};

// Custom hook to use the MainContext
export const useMainContext = () => {
  const context = useContext(MainContext);
  if (!context) {
    throw new Error('useMainContext must be used within a MainProvider');
  }
  return context;
};
