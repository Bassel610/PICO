import { Router } from 'express';
import { db, FieldValue } from '../firebase.js';
import { verifyToken } from '../middleware/auth.js';

const router = Router();
router.use(verifyToken);

function orderId() {
  return `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 11).toUpperCase()}`;
}
function trackingNumber() {
  return `TRK${Math.random().toString(36).slice(2, 14).toUpperCase()}`;
}
function deliveryDate(method = 'standard') {
  const days = method === 'overnight' ? 1 : method === 'express' ? 3 : 7;
  return new Date(Date.now() + days * 86400000).toISOString();
}

router.get('/', async (req, res) => {
  const snap = await db
    .collection('orders')
    .where('userId', '==', req.user.uid)
    .orderBy('createdAt', 'desc')
    .limit(50)
    .get();
  res.json({ orders: snap.docs.map((d) => ({ id: d.id, ...d.data() })) });
});

router.get('/:id', async (req, res) => {
  const snap = await db.collection('orders').doc(req.params.id).get();
  if (!snap.exists) return res.status(404).json({ error: 'Not found' });
  const data = snap.data();
  if (data.userId !== req.user.uid && !req.user.admin)
    return res.status(403).json({ error: 'Forbidden' });
  res.json({ id: snap.id, ...data });
});

router.post('/', async (req, res) => {
  const { items, shipping, payment, subtotal, tax, total } = req.body || {};
  if (!Array.isArray(items) || items.length === 0)
    return res.status(400).json({ error: 'items required' });

  const id = orderId();
  const order = {
    userId: req.user.uid,
    items,
    shipping,
    payment: {
      cardLast4: payment?.cardLast4 || '',
      cardType: payment?.cardType || '',
      billingAddress: payment?.billingAddress || null,
    },
    subtotal: Number(subtotal) || 0,
    tax: Number(tax) || 0,
    total: Number(total) || 0,
    status: 'confirmed',
    trackingNumber: trackingNumber(),
    estimatedDelivery: deliveryDate(shipping?.shippingMethod),
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };
  await db.collection('orders').doc(id).set(order);
  res.status(201).json({ id, ...order });
});

router.post('/:id/cancel', async (req, res) => {
  const ref = db.collection('orders').doc(req.params.id);
  const snap = await ref.get();
  if (!snap.exists) return res.status(404).json({ error: 'Not found' });
  const data = snap.data();
  if (data.userId !== req.user.uid) return res.status(403).json({ error: 'Forbidden' });
  if (['shipped', 'delivered'].includes(data.status))
    return res.status(400).json({ error: 'Cannot cancel shipped order' });
  await ref.update({
    status: 'cancelled',
    cancellationReason: req.body?.reason || '',
    updatedAt: FieldValue.serverTimestamp(),
  });
  res.json({ ok: true });
});

export default router;
