import { Router } from 'express';
import { db, FieldValue } from '../firebase.js';
import { verifyToken } from '../middleware/auth.js';

const router = Router();
router.use(verifyToken);

const cartCol = (uid) => db.collection('users').doc(uid).collection('cart');

router.get('/', async (req, res) => {
  const snap = await cartCol(req.user.uid).get();
  res.json({ items: snap.docs.map((d) => ({ id: d.id, ...d.data() })) });
});

router.post('/', async (req, res) => {
  const { productId, quantity = 1, ...rest } = req.body;
  if (!productId) return res.status(400).json({ error: 'productId required' });
  const ref = cartCol(req.user.uid).doc(String(productId));
  const snap = await ref.get();
  if (snap.exists) {
    await ref.update({ quantity: FieldValue.increment(quantity) });
  } else {
    await ref.set({ productId, quantity, ...rest, addedAt: FieldValue.serverTimestamp() });
  }
  res.json({ ok: true });
});

router.put('/:productId', async (req, res) => {
  const { quantity } = req.body;
  if (quantity == null) return res.status(400).json({ error: 'quantity required' });
  const ref = cartCol(req.user.uid).doc(req.params.productId);
  if (quantity <= 0) await ref.delete();
  else await ref.set({ quantity }, { merge: true });
  res.json({ ok: true });
});

router.delete('/:productId', async (req, res) => {
  await cartCol(req.user.uid).doc(req.params.productId).delete();
  res.json({ ok: true });
});

router.delete('/', async (req, res) => {
  const snap = await cartCol(req.user.uid).get();
  const batch = db.batch();
  snap.docs.forEach((d) => batch.delete(d.ref));
  await batch.commit();
  res.json({ ok: true });
});

export default router;
