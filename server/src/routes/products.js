import { Router } from 'express';
import { db } from '../firebase.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  const { category, limit = 100 } = req.query;
  let q = db.collection('products');
  if (category && category !== 'all') q = q.where('category', '==', category);
  const snap = await q.limit(Number(limit)).get();
  res.json({
    products: snap.docs.map((d) => ({ id: d.id, ...d.data() })),
    total: snap.size,
  });
});

router.get('/search', async (req, res) => {
  const q = (req.query.q || '').toString().toLowerCase().trim();
  if (q.length < 2) return res.json({ products: [], total: 0, query: q });
  const snap = await db.collection('products').get();
  const products = snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  res.json({ products, total: products.length, query: q });
});

router.get('/:id', async (req, res) => {
  const snap = await db.collection('products').doc(req.params.id).get();
  if (!snap.exists) return res.status(404).json({ error: 'Not found' });
  res.json({ id: snap.id, ...snap.data() });
});

router.post('/', verifyToken, requireAdmin, async (req, res) => {
  const ref = await db.collection('products').add({
    ...req.body,
    createdAt: new Date().toISOString(),
  });
  res.status(201).json({ id: ref.id });
});

router.put('/:id', verifyToken, requireAdmin, async (req, res) => {
  await db.collection('products').doc(req.params.id).set(req.body, { merge: true });
  res.json({ ok: true });
});

router.delete('/:id', verifyToken, requireAdmin, async (req, res) => {
  await db.collection('products').doc(req.params.id).delete();
  res.json({ ok: true });
});

export default router;
