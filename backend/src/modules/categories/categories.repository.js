import { db } from '../../config/firebase.js';
import { BaseRepository } from '../../shared/repository.base.js';

const CATEGORIES = 'categories';

class CategoriesRepository extends BaseRepository {
  constructor() {
    super(CATEGORIES);
  }

  async listAll() {
    const snap = await db.collection(CATEGORIES).orderBy('order', 'asc').get();
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  async findBySlug(slug) {
    const snap = await db.collection(CATEGORIES).where('slug', '==', slug).limit(1).get();
    if (snap.empty) return null;
    const doc = snap.docs[0];
    return { id: doc.id, ...doc.data() };
  }
}

export const categoriesRepository = new CategoriesRepository();
