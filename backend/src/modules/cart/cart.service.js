import { cartRepository } from './cart.repository.js';

export const cartService = {
  async list(uid) {
    return cartRepository.listForUser(uid);
  },

  async add(uid, payload) {
    const { productId, quantity, ...snapshot } = payload;
    await cartRepository.addOrIncrement(uid, productId, quantity, snapshot);
  },

  async updateQuantity(uid, productId, quantity) {
    return cartRepository.setQuantity(uid, productId, quantity);
  },

  async remove(uid, productId) {
    await cartRepository.remove(uid, productId);
  },

  async clear(uid) {
    return cartRepository.clear(uid);
  },
};
