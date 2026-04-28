import { db } from '../../config/firebase.js';
import { BaseRepository } from '../../shared/repository.base.js';

const PRODUCTS = 'products';

class ProductsRepository extends BaseRepository {
  constructor() {
    super(PRODUCTS);
  }

  /**
   * Combining `where('category', ...)` with `orderBy('createdAt', ...)` requires
   * a composite index in Firestore — too friction-heavy for a small catalog.
   * Strategy: only orderBy when no category filter; otherwise fetch the
   * filtered set and sort in memory. Acceptable while the catalog stays small.
   * Swap to a real index + cursor pagination when the catalog grows.
   */
  async listByQuery({ category, limit = 100, cursor } = {}) {
    const filterByCategory = category && category !== 'all';
    let q = db.collection(PRODUCTS);
    if (filterByCategory) {
      q = q.where('category', '==', category);
    } else {
      q = q.orderBy('createdAt', 'desc');
      if (cursor) q = q.startAfter(cursor);
    }
    q = q.limit(limit + 1);
    const snap = await q.get();
    let items = snap.docs.slice(0, limit).map((d) => ({ id: d.id, ...d.data() }));
    if (filterByCategory) {
      items = items.sort((a, b) => {
        const at = a.createdAt?._seconds ?? 0;
        const bt = b.createdAt?._seconds ?? 0;
        return bt - at;
      });
    }
    const nextCursor = snap.docs.length > limit ? snap.docs[limit - 1].id : null;
    return { items, nextCursor };
  }

  /**
   * Substring search across name/description/tags. Firestore does not support
   * full-text search natively, so we read the catalog and filter in-memory.
   * Acceptable while the catalog stays small (<5k docs); swap for Algolia or
   * Typesense before scaling further.
   */
  async search(term, { limit = 50 } = {}) {
    const q = term.toLowerCase();
    const snap = await db.collection(PRODUCTS).limit(2000).get();
    const items = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          (p.tags || []).some((t) => String(t).toLowerCase().includes(q))
      )
      .slice(0, limit);
    return items;
  }

  /** Reads the full catalog to compute filter facets. Cached upstream. */
  async loadAllForFacets() {
    const snap = await db.collection(PRODUCTS).select('price', 'rating', 'tags', 'origin', 'inStock').get();
    return snap.docs.map((d) => d.data());
  }
}

export const productsRepository = new ProductsRepository();
