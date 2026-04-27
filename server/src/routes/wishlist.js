import { Router } from 'express';
import { db, FieldValue } from '../firebase.js';
import { verifyToken } from '../middleware/auth.js';

const router = Router();
router.use(verifyToken);

const wlCol = (uid) => db.collection('users').doc(uid).collection('wishlist');

router.get('/', async (req, res) => {
  const snap = await wlCol(req.user.uid).get();
  res.json({ items: snap.docs.map((d) => ({ id: d.id, ...d.data() })) });
});

router.post('/', async (req, res) => {
  const { productId, ...rest } = req.body;
  if (!productId) return res.status(400).json({ error: 'productId required' });
  await wlCol(req.user.uid)
    .doc(String(productId))
    .set({ productId, ...rest, addedAt: FieldValue.serverTimestamp() });
  res.json({ ok: true });
});

router.delete('/:productId', async (req, res) => {
  await wlCol(req.user.uid).doc(req.params.productId).delete();
  res.json({ ok: true });
});

router.delete('/', async (req, res) => {
  const snap = await wlCol(req.user.uid).get();
  const batch = db.batch();
  snap.docs.forEach((d) => batch.delete(d.ref));
  await batch.commit();
  res.json({ ok: true });
});

export default router;
