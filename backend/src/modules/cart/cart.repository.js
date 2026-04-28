import { db, FieldValue } from '../../config/firebase.js';

const cartCol = (uid) => db.collection('users').doc(uid).collection('cart');

class CartRepository {
  async listForUser(uid) {
    const snap = await cartCol(uid).get();
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  /**
   * Atomic add-or-increment. Uses a transaction so concurrent adds for the
   * same product don't lose increments.
   */
  async addOrIncrement(uid, productId, quantity, snapshot) {
    const ref = cartCol(uid).doc(productId);
    await db.runTransaction(async (tx) => {
      const cur = await tx.get(ref);
      if (cur.exists) {
        tx.update(ref, { quantity: FieldValue.increment(quantity) });
      } else {
        tx.set(ref, {
          productId,
          quantity,
          ...snapshot,
          addedAt: FieldValue.serverTimestamp(),
        });
      }
    });
  }

  async setQuantity(uid, productId, quantity) {
    const ref = cartCol(uid).doc(productId);
    if (quantity <= 0) {
      await ref.delete();
      return { removed: true };
    }
    await ref.set({ quantity }, { merge: true });
    return { removed: false };
  }

  async remove(uid, productId) {
    await cartCol(uid).doc(productId).delete();
  }

  async clear(uid) {
    const snap = await cartCol(uid).get();
    if (snap.empty) return 0;
    const batch = db.batch();
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
    return snap.size;
  }
}

export const cartRepository = new CartRepository();
