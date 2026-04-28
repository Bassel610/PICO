import { db, FieldValue } from '../../config/firebase.js';
import { BaseRepository } from '../../shared/repository.base.js';

const USERS = 'users';

class UsersRepository extends BaseRepository {
  constructor() {
    super(USERS);
  }

  /** Returns the profile document for the given uid, or null. */
  async findProfile(uid) {
    return this.findById(uid);
  }

  /** Creates the profile if it does not already exist. Returns `{ profile, created }`. */
  async createProfileIfMissing(uid, profile) {
    const ref = db.collection(USERS).doc(uid);
    const snap = await ref.get();
    if (snap.exists) return { profile: { id: uid, ...snap.data() }, created: false };

    const payload = { ...profile, createdAt: FieldValue.serverTimestamp() };
    await ref.set(payload);
    return { profile: { id: uid, ...payload }, created: true };
  }

  async updateProfile(uid, patch) {
    await db
      .collection(USERS)
      .doc(uid)
      .set({ ...patch, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    return this.findProfile(uid);
  }

  /**
   * Lists profile documents. Pagination is cursor-based on document id.
   * Search is best-effort prefix on `email` / `firstName`.
   */
  async listProfiles({ limit = 50, cursor, search } = {}) {
    let q = db.collection(USERS).orderBy('email').limit(limit + 1);
    if (cursor) q = q.startAfter(cursor);
    if (search) {
      const term = search.toLowerCase();
      const end = term.replace(/.$/, (c) => String.fromCharCode(c.charCodeAt(0) + 1));
      q = db.collection(USERS).orderBy('email').where('email', '>=', term).where('email', '<', end).limit(limit + 1);
    }
    const snap = await q.get();
    const items = snap.docs.slice(0, limit).map((d) => ({ id: d.id, ...d.data() }));
    const nextCursor = snap.docs.length > limit ? snap.docs[limit - 1].data().email : null;
    return { items, nextCursor };
  }

  async setAdminFlag(uid, isAdmin) {
    await db
      .collection(USERS)
      .doc(uid)
      .set({ isAdmin: !!isAdmin, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  }

  async setDisabledFlag(uid, disabled) {
    await db
      .collection(USERS)
      .doc(uid)
      .set({ disabled: !!disabled, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  }
}

export const usersRepository = new UsersRepository();
