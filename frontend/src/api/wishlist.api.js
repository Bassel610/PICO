import { apiFetch } from './client.js';
import { auth } from './firebase.js';

const requireUser = () => !!auth.currentUser;

export const fetchWishlist = async () => {
  if (!requireUser()) return null;
  const { items } = await apiFetch('/wishlist', { auth: true });
  return items || [];
};

export const addWishlistItem = (product) => {
  if (!requireUser()) return Promise.resolve();
  return apiFetch('/wishlist', {
    method: 'POST',
    auth: true,
    body: {
      productId: String(product.id),
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      rating: product.rating,
    },
  });
};

export const removeWishlistItem = (productId) => {
  if (!requireUser()) return Promise.resolve();
  return apiFetch(`/wishlist/${encodeURIComponent(productId)}`, { method: 'DELETE', auth: true });
};

export const clearWishlist = () => {
  if (!requireUser()) return Promise.resolve();
  return apiFetch('/wishlist', { method: 'DELETE', auth: true });
};
