import { wishlistRepository } from './wishlist.repository.js';

export const wishlistService = {
  async list(uid) {
    return wishlistRepository.listForUser(uid);
  },

  async add(uid, payload) {
    const { productId, ...snapshot } = payload;
    await wishlistRepository.add(uid, productId, snapshot);
  },

  async remove(uid, productId) {
    await wishlistRepository.remove(uid, productId);
  },

  async clear(uid) {
    return wishlistRepository.clear(uid);
  },
};
