import { db, FieldValue } from '../../config/firebase.js';

const COLLECTION = 'site_content';

class SiteContentRepository {
  async findBySlug(slug) {
    const snap = await db.collection(COLLECTION).doc(slug).get();
    if (!snap.exists) return null;
    return { slug, ...snap.data() };
  }

  async upsert(slug, payload) {
    await db
      .collection(COLLECTION)
      .doc(slug)
      .set({ ...payload, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    return this.findBySlug(slug);
  }

  async listAll() {
    const snap = await db.collection(COLLECTION).get();
    return snap.docs.map((d) => ({ slug: d.id, ...d.data() }));
  }
}

export const siteContentRepository = new SiteContentRepository();
