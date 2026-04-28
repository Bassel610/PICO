import { ACTIONS } from './actionTypes.js';
import { cartTotals } from '@/features/cart/cart.calc.js';

const recalcCart = (cart) => {
  const { count, subtotal } = cartTotals(cart);
  return { cart, cartCount: count, cartTotal: subtotal };
};

export const mainReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_TO_CART: {
      const idx = state.cart.findIndex((i) => i.id === action.payload.id);
      const incoming = { ...action.payload, quantity: action.payload.quantity || 1 };
      const cart =
        idx >= 0
          ? state.cart.map((i, k) =>
              k === idx ? { ...i, quantity: i.quantity + incoming.quantity } : i
            )
          : [...state.cart, incoming];
      return { ...state, ...recalcCart(cart) };
    }

    case ACTIONS.REMOVE_FROM_CART:
      return { ...state, ...recalcCart(state.cart.filter((i) => i.id !== action.payload)) };

    case ACTIONS.UPDATE_CART_QUANTITY: {
      const cart = state.cart
        .map((i) => (i.id === action.payload.id ? { ...i, quantity: action.payload.quantity } : i))
        .filter((i) => i.quantity > 0);
      return { ...state, ...recalcCart(cart) };
    }

    case ACTIONS.CLEAR_CART:
      return { ...state, ...recalcCart([]) };

    case ACTIONS.SET_CART:
      return { ...state, ...recalcCart(action.payload || []) };

    case ACTIONS.ADD_TO_WISHLIST:
      if (state.wishlist.some((i) => i.id === action.payload.id)) return state;
      return { ...state, wishlist: [...state.wishlist, action.payload] };

    case ACTIONS.REMOVE_FROM_WISHLIST:
      return { ...state, wishlist: state.wishlist.filter((i) => i.id !== action.payload) };

    case ACTIONS.CLEAR_WISHLIST:
      return { ...state, wishlist: [] };

    case ACTIONS.SET_WISHLIST:
      return { ...state, wishlist: action.payload || [] };

    case ACTIONS.SET_USER:
      return { ...state, user: action.payload, isAuthenticated: !!action.payload };

    case ACTIONS.LOGOUT_USER:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        ...recalcCart([]),
        wishlist: [],
      };

    case ACTIONS.PRODUCTS_LOAD_START:
      return { ...state, productsLoading: true, productsError: null };

    case ACTIONS.PRODUCTS_LOAD_SUCCESS:
      return {
        ...state,
        products: action.payload,
        productsLoaded: true,
        productsLoading: false,
        productsError: null,
      };

    case ACTIONS.PRODUCTS_LOAD_ERROR:
      return { ...state, productsLoading: false, productsError: action.payload };

    case ACTIONS.CATEGORIES_LOAD_SUCCESS:
      return { ...state, categories: action.payload };

    case ACTIONS.SET_SEARCH_QUERY:
      return { ...state, searchQuery: action.payload };

    case ACTIONS.SET_FILTERS:
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case ACTIONS.SAVE_PAYMENT_DETAILS:
      return { ...state, savedPaymentDetails: action.payload };

    case ACTIONS.CLEAR_PAYMENT_DETAILS:
      return { ...state, savedPaymentDetails: null };

    case ACTIONS.SET_ORDER_HISTORY:
      return { ...state, orderHistory: action.payload };

    case ACTIONS.ADD_ORDER:
      return { ...state, orderHistory: [action.payload, ...state.orderHistory] };

    default:
      return state;
  }
};
