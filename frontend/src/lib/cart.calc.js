import { CART_LIMITS } from '@/constants/cart.text';

export const itemTotal = (item) => item.price * item.quantity;

export const cartSubtotal = (cart) =>
  cart.reduce((sum, item) => sum + itemTotal(item), 0);

export const cartCount = (cart) =>
  cart.reduce((sum, item) => sum + item.quantity, 0);

export const shippingCost = (subtotal) =>
  subtotal >= CART_LIMITS.freeShippingThreshold ? 0 : CART_LIMITS.shippingFlat;

export const taxAmount = (subtotal) => subtotal * CART_LIMITS.taxRate;

export const cartTotals = (cart) => {
  const subtotal = cartSubtotal(cart);
  const shipping = shippingCost(subtotal);
  const tax = taxAmount(subtotal);
  return {
    count: cartCount(cart),
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
    freeShippingRemaining: Math.max(CART_LIMITS.freeShippingThreshold - subtotal, 0),
  };
};

export const totalSavings = (cart) =>
  cart.reduce((s, i) => s + ((i.originalPrice || i.price) - i.price) * i.quantity, 0);
