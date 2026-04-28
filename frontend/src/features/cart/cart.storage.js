// localStorage cache for cart and wishlist. Keeps the UI snappy across reloads
// and provides a fallback when the user is unauthenticated. The backend (when
// signed in) is the source of truth — sync flows in store/MainContext.

const CART_KEY = 'picoCart';
const WISHLIST_KEY = 'picoWishlist';
const CART_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000;

const safe = (fn) => {
  try {
    return fn();
  } catch {
    return null;
  }
};

export const saveCart = (items) =>
  safe(() =>
    localStorage.setItem(
      CART_KEY,
      JSON.stringify({ items, expiresAt: Date.now() + CART_EXPIRY_MS })
    )
  );

export const loadCart = () =>
  safe(() => {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(CART_KEY);
      return [];
    }
    return parsed.items || [];
  }) ?? [];

export const clearCartCache = () => safe(() => localStorage.removeItem(CART_KEY));

export const saveWishlist = (items) =>
  safe(() => localStorage.setItem(WISHLIST_KEY, JSON.stringify({ items })));

export const loadWishlist = () =>
  safe(() => {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? JSON.parse(raw).items || [] : [];
  }) ?? [];

export const clearWishlistCache = () => safe(() => localStorage.removeItem(WISHLIST_KEY));
