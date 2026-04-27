// Cart persistence and management service.
// localStorage is the offline cache; when authenticated, syncFromServer/syncToServer
// keep the backend Firestore cart in sync.
import { apiFetch } from './httpClient.js';
import { auth } from './firebase.js';

export class CartService {
  static CART_STORAGE_KEY = 'picoCart';
  static WISHLIST_STORAGE_KEY = 'picoWishlist';
  static CART_EXPIRY_DAYS = 7; // Cart expires after 7 days

  // Cart persistence methods
  static saveCart(cart) {
    try {
      const cartData = {
        items: cart,
        timestamp: Date.now(),
        expiresAt: Date.now() + (this.CART_EXPIRY_DAYS * 24 * 60 * 60 * 1000),
      };
      localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(cartData));
    } catch (error) {
      if (import.meta.env.DEV) {
        console.warn('Failed to save cart to localStorage:', error);
      }
    }
  }

  static loadCart() {
    try {
      const cartData = localStorage.getItem(this.CART_STORAGE_KEY);
      if (!cartData) return [];

      const parsed = JSON.parse(cartData);
      
      // Check if cart has expired
      if (Date.now() > parsed.expiresAt) {
        this.clearCart();
        return [];
      }

      return parsed.items || [];
    } catch (error) {
      if (import.meta.env.DEV) {
        console.warn('Failed to load cart from localStorage:', error);
      }
      return [];
    }
  }

  static clearCart() {
    try {
      localStorage.removeItem(this.CART_STORAGE_KEY);
    } catch (error) {
      if (import.meta.env.DEV) {
        console.warn('Failed to clear cart from localStorage:', error);
      }
    }
  }

  // Wishlist persistence methods
  static saveWishlist(wishlist) {
    try {
      const wishlistData = {
        items: wishlist,
        timestamp: Date.now(),
      };
      localStorage.setItem(this.WISHLIST_STORAGE_KEY, JSON.stringify(wishlistData));
    } catch (error) {
      console.warn('Failed to save wishlist to localStorage:', error);
    }
  }

  static loadWishlist() {
    try {
      const wishlistData = localStorage.getItem(this.WISHLIST_STORAGE_KEY);
      if (!wishlistData) return [];

      const parsed = JSON.parse(wishlistData);
      return parsed.items || [];
    } catch (error) {
      console.warn('Failed to load wishlist from localStorage:', error);
      return [];
    }
  }

  static clearWishlist() {
    try {
      localStorage.removeItem(this.WISHLIST_STORAGE_KEY);
    } catch (error) {
      if (import.meta.env.DEV) {
        console.warn('Failed to clear wishlist from localStorage:', error);
      }
    }
  }

  // Cart calculations
  static calculateCartTotal(cart) {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  static calculateCartCount(cart) {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }

  static calculateItemTotal(item) {
    return item.price * item.quantity;
  }

  static calculateShipping(cartTotal, freeShippingThreshold = 50) {
    return cartTotal >= freeShippingThreshold ? 0 : 5.99;
  }

  static calculateTax(cartTotal, taxRate = 0.08) {
    return cartTotal * taxRate;
  }

  static calculateFinalTotal(cartTotal, shipping = null, tax = null) {
    const shippingCost = shipping !== null ? shipping : this.calculateShipping(cartTotal);
    const taxAmount = tax !== null ? tax : this.calculateTax(cartTotal);
    return cartTotal + shippingCost + taxAmount;
  }

  // Cart validation
  static validateCartItem(item) {
    const required = ['id', 'name', 'price', 'quantity'];
    return required.every(field => item.hasOwnProperty(field) && item[field] !== null && item[field] !== undefined);
  }

  static validateCart(cart) {
    if (!Array.isArray(cart)) return false;
    return cart.every(item => this.validateCartItem(item));
  }

  // Cart operations
  static addItemToCart(cart, product, quantity = 1) {
    const existingItemIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingItemIndex >= 0) {
      // Update existing item
      const updatedCart = [...cart];
      updatedCart[existingItemIndex] = {
        ...updatedCart[existingItemIndex],
        quantity: updatedCart[existingItemIndex].quantity + quantity,
      };
      return updatedCart;
    } else {
      // Add new item
      const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        weight: product.weight,
        stockQuantity: product.stockQuantity,
        quantity: quantity,
        addedAt: Date.now(),
      };
      return [...cart, cartItem];
    }
  }

  static removeItemFromCart(cart, productId) {
    return cart.filter(item => item.id !== productId);
  }

  static updateItemQuantity(cart, productId, newQuantity) {
    if (newQuantity <= 0) {
      return this.removeItemFromCart(cart, productId);
    }

    return cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    );
  }

  static clearCartItems() {
    return [];
  }

  // Wishlist operations
  static addItemToWishlist(wishlist, product) {
    const existingItem = wishlist.find(item => item.id === product.id);
    if (existingItem) {
      return wishlist; // Item already in wishlist
    }

    const wishlistItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      rating: product.rating,
      addedAt: Date.now(),
    };

    return [...wishlist, wishlistItem];
  }

  static removeItemFromWishlist(wishlist, productId) {
    return wishlist.filter(item => item.id !== productId);
  }

  // Cart analytics
  static getCartAnalytics(cart) {
    const total = this.calculateCartTotal(cart);
    const count = this.calculateCartCount(cart);
    const shipping = this.calculateShipping(total);
    const tax = this.calculateTax(total);
    const finalTotal = this.calculateFinalTotal(total, shipping, tax);

    const categoryBreakdown = cart.reduce((breakdown, item) => {
      const category = item.category || 'Other';
      breakdown[category] = (breakdown[category] || 0) + this.calculateItemTotal(item);
      return breakdown;
    }, {});

    const averageItemPrice = count > 0 ? total / count : 0;
    const mostExpensiveItem = cart.reduce((max, item) => 
      item.price > (max?.price || 0) ? item : max, null
    );

    return {
      subtotal: total,
      itemCount: count,
      shipping,
      tax,
      total: finalTotal,
      categoryBreakdown,
      averageItemPrice,
      mostExpensiveItem,
      savings: cart.reduce((savings, item) => 
        savings + ((item.originalPrice - item.price) * item.quantity), 0
      ),
      freeShippingProgress: Math.min(total / 50, 1), // Progress towards free shipping
      freeShippingRemaining: Math.max(50 - total, 0),
    };
  }

  // Cart recommendations
  static getRecommendedProducts(cart, allProducts, limit = 4) {
    if (cart.length === 0) return allProducts.slice(0, limit);

    const cartCategories = [...new Set(cart.map(item => item.category))];
    const cartProductIds = new Set(cart.map(item => item.id));

    // Find products in same categories that aren't in cart
    const recommended = allProducts.filter(product => 
      cartCategories.includes(product.category) && 
      !cartProductIds.has(product.id)
    );

    // Sort by rating and return limited results
    return recommended
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, limit);
  }

  // Cart sharing
  static generateShareableCart(cart) {
    const cartData = {
      items: cart.map(item => ({
        id: item.id,
        quantity: item.quantity,
      })),
      timestamp: Date.now(),
    };

    return btoa(JSON.stringify(cartData));
  }

  static parseSharedCart(sharedCartString) {
    try {
      const cartData = JSON.parse(atob(sharedCartString));
      return cartData.items || [];
    } catch (error) {
      console.warn('Failed to parse shared cart:', error);
      return [];
    }
  }

  // Backend sync (Firestore via /api/cart) — only runs when signed in.
  static async syncFromServer() {
    if (!auth.currentUser) return null;
    const { items } = await apiFetch('/cart', { auth: true });
    const cart = (items || []).map((i) => ({
      id: i.productId,
      name: i.name,
      price: i.price,
      originalPrice: i.originalPrice,
      image: i.image,
      category: i.category,
      weight: i.weight,
      stockQuantity: i.stockQuantity,
      quantity: i.quantity,
      addedAt: i.addedAt?._seconds ? i.addedAt._seconds * 1000 : Date.now(),
    }));
    this.saveCart(cart);
    return cart;
  }

  static async addItemRemote(product, quantity = 1) {
    if (!auth.currentUser) return;
    await apiFetch('/cart', {
      method: 'POST',
      auth: true,
      body: {
        productId: product.id,
        quantity,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        weight: product.weight,
        stockQuantity: product.stockQuantity,
      },
    });
  }

  static async updateItemRemote(productId, quantity) {
    if (!auth.currentUser) return;
    await apiFetch(`/cart/${encodeURIComponent(productId)}`, {
      method: 'PUT',
      auth: true,
      body: { quantity },
    });
  }

  static async removeItemRemote(productId) {
    if (!auth.currentUser) return;
    await apiFetch(`/cart/${encodeURIComponent(productId)}`, {
      method: 'DELETE',
      auth: true,
    });
  }

  static async clearRemote() {
    if (!auth.currentUser) return;
    await apiFetch('/cart', { method: 'DELETE', auth: true });
  }

  // Cart migration (for user login/logout)
  static mergeGuestCartWithUserCart(guestCart, userCart) {
    const merged = [...userCart];
    
    guestCart.forEach(guestItem => {
      const existingIndex = merged.findIndex(item => item.id === guestItem.id);
      if (existingIndex >= 0) {
        // Merge quantities
        merged[existingIndex].quantity += guestItem.quantity;
      } else {
        // Add new item
        merged.push(guestItem);
      }
    });

    return merged;
  }
}

export default CartService;
