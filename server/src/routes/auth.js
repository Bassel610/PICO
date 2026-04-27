import { Router } from 'express';
import { db, FieldValue } from '../firebase.js';
import { verifyToken } from '../middleware/auth.js';

const router = Router();

// Called by frontend right after Firebase signup to create a profile doc.
router.post('/register-profile', verifyToken, async (req, res) => {
  const { firstName = '', lastName = '', phone = '' } = req.body || {};
  const ref = db.collection('users').doc(req.user.uid);
  const snap = await ref.get();
  if (snap.exists) return res.json({ profile: snap.data(), created: false });

  const profile = {
    email: req.user.email || '',
    firstName,
    lastName,
    phone,
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(firstName + ' ' + lastName)}&background=A61A35&color=fff&size=150`,
    preferences: { newsletter: true, notifications: true, theme: 'light' },
    createdAt: FieldValue.serverTimestamp(),
  };
  await ref.set(profile);
  res.status(201).json({ profile, created: true });
});

router.get('/me', verifyToken, async (req, res) => {
  const snap = await db.collection('users').doc(req.user.uid).get();
  if (!snap.exists) return res.status(404).json({ error: 'Profile not found' });
  res.json({ uid: req.user.uid, ...snap.data() });
});

export default router;
