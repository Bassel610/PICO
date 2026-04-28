import { db, FieldValue } from '../config/firebase.js';
import { NotFoundError } from '../core/errors.js';

/**
 * Generic Firestore CRUD repository. Subclass per collection to add domain
 * queries — keep raw Firestore access here so tests can mock a single layer.
 */
export class BaseRepository {
  /** @param {string} collectionPath */
  constructor(collectionPath) {
    this.collectionPath = collectionPath;
  }

  /** Override in subclasses if the collection is nested (e.g. `users/{uid}/cart`). */
  collection(_ctx) {
    return db.collection(this.collectionPath);
  }

  /** Strip Firestore timestamps to ISO strings for safe JSON serialization. */
  static serialize(snap) {
    if (!snap.exists) return null;
    return { id: snap.id, ...snap.data() };
  }

  async findById(id, ctx) {
    const snap = await this.collection(ctx).doc(id).get();
    return this.constructor.serialize(snap);
  }

  async findByIdOrFail(id, ctx) {
    const doc = await this.findById(id, ctx);
    if (!doc) throw new NotFoundError(`${this.collectionPath}/${id} not found`);
    return doc;
  }

  async list({ where = [], orderBy, limit, startAfter, ctx } = {}) {
    let q = this.collection(ctx);
    for (const [field, op, value] of where) q = q.where(field, op, value);
    if (orderBy) q = q.orderBy(orderBy.field, orderBy.dir || 'asc');
    if (startAfter) q = q.startAfter(startAfter);
    if (limit) q = q.limit(limit);
    const snap = await q.get();
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  async create(data, ctx) {
    const ref = this.collection(ctx).doc();
    const payload = { ...data, createdAt: FieldValue.serverTimestamp() };
    await ref.set(payload);
    return { id: ref.id, ...data };
  }

  async upsert(id, data, ctx) {
    await this.collection(ctx)
      .doc(id)
      .set({ ...data, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    return { id, ...data };
  }

  async update(id, patch, ctx) {
    const ref = this.collection(ctx).doc(id);
    const snap = await ref.get();
    if (!snap.exists) throw new NotFoundError(`${this.collectionPath}/${id} not found`);
    await ref.set({ ...patch, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    return { id, ...snap.data(), ...patch };
  }

  async delete(id, ctx) {
    await this.collection(ctx).doc(id).delete();
  }

  async deleteAll(ctx) {
    const snap = await this.collection(ctx).get();
    if (snap.empty) return 0;
    const batch = db.batch();
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
    return snap.size;
  }
}
