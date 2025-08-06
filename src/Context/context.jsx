import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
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

    default:
      return state;
  }
};

export const MainProvider = ({ children }) => {
  const [state, dispatch] = useReducer(mainReducer, initialState);

  // Initialize cart totals on mount
  useEffect(() => {
    const cartTotal = CartService.calculateCartTotal(state.cart);
    const cartCount = CartService.calculateCartCount(state.cart);

    if (cartTotal !== state.cartTotal || cartCount !== state.cartCount) {
      dispatch({
        type: actionTypes.UPDATE_CART_TOTALS,
        payload: { cartTotal, cartCount }
      });
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('picoCart', JSON.stringify(state.cart));
  }, [state.cart]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('picoWishlist', JSON.stringify(state.wishlist));
  }, [state.wishlist]);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('picoUser', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('picoUser');
    }
  }, [state.user]);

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
  };

  const addToWishlist = (product) => {
    dispatch({ type: actionTypes.ADD_TO_WISHLIST, payload: product });
  };

  const removeFromWishlist = (productId) => {
    dispatch({ type: actionTypes.REMOVE_FROM_WISHLIST, payload: productId });
  };

  const setUser = (user) => {
    dispatch({ type: actionTypes.SET_USER, payload: user });
  };

  const logoutUser = () => {
    dispatch({ type: actionTypes.LOGOUT_USER });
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
