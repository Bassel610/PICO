import { Router } from 'express';
import { db, FieldValue } from '../firebase.js';
import { verifyToken } from '../middleware/auth.js';

const router = Router();
router.use(verifyToken);

router.get('/', async (req, res) => {
  const snap = await db.collection('users').doc(req.user.uid).get();
  if (!snap.exists) return res.status(404).json({ error: 'Not found' });
  res.json({ uid: req.user.uid, ...snap.data() });
});

router.put('/', async (req, res) => {
  const { uid: _u, email: _e, createdAt: _c, ...patch } = req.body || {};
  await db
    .collection('users')
    .doc(req.user.uid)
    .set({ ...patch, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  res.json({ ok: true });
});

export default router;
