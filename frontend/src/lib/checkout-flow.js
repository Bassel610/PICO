import { CHECKOUT_STEPS } from '@/constants/pages.text';

export const requiredShippingFields = ['firstName', 'lastName', 'address', 'city', 'zipCode', 'country'];

export const validateShipping = (shipping) => {
  for (const field of requiredShippingFields) {
    if (!shipping[field]?.trim()) {
      return `Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`;
    }
  }
  return null;
};

export const stepCount = CHECKOUT_STEPS.length;

export const buildOrderPayload = ({ user, cart, totals, orderData }) => ({
  userId: user?.id || 'guest',
  cart: cart.map((i) => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
  shipping: orderData.shipping,
  payment: {
    method: orderData.payment.paymentMethod || 'card',
    timestamp: Date.now(),
    processedAt: new Date().toISOString(),
  },
  subtotal: totals.subtotal,
  shippingCost: totals.shipping,
  tax: totals.tax,
  total: totals.total,
});
