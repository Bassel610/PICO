import { db, FieldValue } from '../../config/firebase.js';
import { BaseRepository } from '../../shared/repository.base.js';

const ORDERS = 'orders';

class OrdersRepository extends BaseRepository {
  constructor() {
    super(ORDERS);
  }

  async findForUser(uid, { limit = 50 } = {}) {
    const snap = await db
      .collection(ORDERS)
      .where('userId', '==', uid)
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get();
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  /** Admin: list all orders, optionally filtered. */
  async listAll({ status, userId, limit = 100, cursor } = {}) {
    let q = db.collection(ORDERS).orderBy('createdAt', 'desc').limit(limit + 1);
    if (status) q = q.where('status', '==', status);
    if (userId) q = q.where('userId', '==', userId);
    if (cursor) q = q.startAfter(cursor);
    const snap = await q.get();
    const items = snap.docs.slice(0, limit).map((d) => ({ id: d.id, ...d.data() }));
    const nextCursor = snap.docs.length > limit ? snap.docs[limit - 1].id : null;
    return { items, nextCursor };
  }

  async create(id, order) {
    await db.collection(ORDERS).doc(id).set({
      ...order,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
    return { id, ...order };
  }

  async patchStatus(id, status, extra = {}) {
    await db
      .collection(ORDERS)
      .doc(id)
      .update({ status, ...extra, updatedAt: FieldValue.serverTimestamp() });
  }

  /** For admin analytics aggregations. */
  async findInRange({ since, until = new Date() } = {}) {
    let q = db.collection(ORDERS).orderBy('createdAt', 'desc');
    if (since) q = q.where('createdAt', '>=', since);
    if (until) q = q.where('createdAt', '<=', until);
    const snap = await q.get();
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }
}

export const ordersRepository = new OrdersRepository();
