import { db, FieldValue } from '../../config/firebase.js';

const wishlistCol = (uid) => db.collection('users').doc(uid).collection('wishlist');

class WishlistRepository {
  async listForUser(uid) {
    const snap = await wishlistCol(uid).get();
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  /** Idempotent: re-adding the same product is a no-op (set with merge). */
  async add(uid, productId, snapshot) {
    await wishlistCol(uid)
      .doc(productId)
      .set(
        { productId, ...snapshot, addedAt: FieldValue.serverTimestamp() },
        { merge: true }
      );
  }

  async remove(uid, productId) {
    await wishlistCol(uid).doc(productId).delete();
  }

  async clear(uid) {
    const snap = await wishlistCol(uid).get();
    if (snap.empty) return 0;
    const batch = db.batch();
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
    return snap.size;
  }
}

export const wishlistRepository = new WishlistRepository();
