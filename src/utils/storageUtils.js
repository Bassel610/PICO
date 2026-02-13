/**
 * Utility functions for localStorage management
 * Provides consistent error handling and data validation
 */

export class StorageUtils {
  // Storage keys
  static KEYS = {
    CART: 'picoCart',
    WISHLIST: 'picoWishlist',
    USER: 'picoUser',
    SESSION: 'picoSession',
    ORDERS: 'picoOrders',
    PAYMENT_DETAILS: 'picoPaymentDetails',
    PREFERENCES: 'picoPreferences',
  };

  /**
   * Save data to localStorage
   * @param {string} key - Storage key
   * @param {any} data - Data to store
   * @param {number} expiryDays - Optional expiry in days
   */
  static save(key, data, expiryDays = null) {
    try {
      const storageData = expiryDays
        ? {
            value: data,
            timestamp: Date.now(),
            expiresAt: Date.now() + expiryDays * 24 * 60 * 60 * 1000,
          }
        : data;

      localStorage.setItem(key, JSON.stringify(storageData));
      return true;
    } catch (error) {
      console.warn(`Failed to save ${key} to localStorage:`, error);
      return false;
    }
  }

  /**
   * Load data from localStorage
   * @param {string} key - Storage key
   * @param {any} defaultValue - Default value if not found
   * @param {boolean} checkExpiry - Whether to check expiration
   */
  static load(key, defaultValue = null, checkExpiry = false) {
    try {
      const item = localStorage.getItem(key);
      if (!item) return defaultValue;

      const parsed = JSON.parse(item);

      // Check expiry if enabled
      if (checkExpiry && parsed.expiresAt) {
        if (Date.now() > parsed.expiresAt) {
          this.remove(key);
          return defaultValue;
        }
        return parsed.value;
      }

      return parsed;
    } catch (error) {
      console.warn(`Failed to load ${key} from localStorage:`, error);
      return defaultValue;
    }
  }

  /**
   * Remove data from localStorage
   * @param {string} key - Storage key
   */
  static remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.warn(`Failed to remove ${key} from localStorage:`, error);
      return false;
    }
  }

  /**
   * Clear all app data from localStorage
   */
  static clearAll() {
    try {
      Object.values(this.KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
      return false;
    }
  }

  /**
   * Get storage size in bytes
   */
  static getStorageSize() {
    let total = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += localStorage[key].length + key.length;
      }
    }
    return total;
  }

  /**
   * Check if localStorage is available
   */
  static isAvailable() {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get all stored keys for the app
   */
  static getAllKeys() {
    return Object.values(this.KEYS).filter(key => localStorage.getItem(key) !== null);
  }

  /**
   * Export all app data
   */
  static exportData() {
    const data = {};
    Object.entries(this.KEYS).forEach(([name, key]) => {
      const value = this.load(key);
      if (value !== null) {
        data[name] = value;
      }
    });
    return data;
  }

  /**
   * Import app data
   */
  static importData(data) {
    try {
      Object.entries(data).forEach(([name, value]) => {
        const key = this.KEYS[name];
        if (key) {
          this.save(key, value);
        }
      });
      return true;
    } catch (error) {
      console.warn('Failed to import data:', error);
      return false;
    }
  }
}

export default StorageUtils;
