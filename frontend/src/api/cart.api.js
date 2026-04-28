import { apiFetch } from './client.js';
import { auth } from './firebase.js';

const requireUser = () => !!auth.currentUser;

export const fetchCart = async () => {
  if (!requireUser()) return null;
  const { items } = await apiFetch('/cart', { auth: true });
  return items || [];
};

export const addCartItem = (product, quantity = 1) => {
  if (!requireUser()) return Promise.resolve();
  return apiFetch('/cart', {
    method: 'POST',
    auth: true,
    body: {
      productId: String(product.id),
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
};

export const updateCartItem = (productId, quantity) => {
  if (!requireUser()) return Promise.resolve();
  return apiFetch(`/cart/${encodeURIComponent(productId)}`, {
    method: 'PUT',
    auth: true,
    body: { quantity },
  });
};

export const removeCartItem = (productId) => {
  if (!requireUser()) return Promise.resolve();
  return apiFetch(`/cart/${encodeURIComponent(productId)}`, { method: 'DELETE', auth: true });
};

export const clearCart = () => {
  if (!requireUser()) return Promise.resolve();
  return apiFetch('/cart', { method: 'DELETE', auth: true });
};
