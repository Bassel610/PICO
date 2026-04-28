// Pure cart calculations. No side effects — UI components and the store both
// import from here so the math is identical wherever it's surfaced.

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_FLAT = 5.99;
const TAX_RATE = 0.08;

export const itemTotal = (item) => item.price * item.quantity;

export const cartSubtotal = (cart) =>
  cart.reduce((sum, item) => sum + itemTotal(item), 0);

export const cartCount = (cart) =>
  cart.reduce((sum, item) => sum + item.quantity, 0);

export const shippingCost = (subtotal) =>
  subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;

export const taxAmount = (subtotal) => subtotal * TAX_RATE;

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
    freeShippingRemaining: Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0),
  };
};
