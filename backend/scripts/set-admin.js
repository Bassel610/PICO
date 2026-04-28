#!/usr/bin/env node
/**
 * One-off privilege grant: flip `admin` custom claim on a Firebase Auth user
 * and mirror `isAdmin: true` onto their Firestore profile doc. After running,
 * the user must sign out and back in (or force-refresh the ID token) for the
 * claim to take effect on subsequent API calls.
 *
 * Usage:
 *   node scripts/set-admin.js <email>            # grant
 *   node scripts/set-admin.js <email> --revoke   # revoke
 */
import 'dotenv/config';
import { auth, db } from '../src/config/firebase.js';

const [, , email, ...flags] = process.argv;
const revoke = flags.includes('--revoke');

if (!email) {
  console.error('Usage: node scripts/set-admin.js <email> [--revoke]');
  process.exit(1);
}

try {
  const user = await auth.getUserByEmail(email);
  await auth.setCustomUserClaims(user.uid, revoke ? {} : { admin: true });
  await db.collection('users').doc(user.uid).set({ isAdmin: !revoke }, { merge: true });
  console.log(`${revoke ? 'Revoked' : 'Granted'} admin for ${email} (uid: ${user.uid})`);
  console.log('User must sign out + back in for the new ID token to carry the claim.');
  process.exit(0);
} catch (err) {
  console.error('Failed:', err.message);
  process.exit(1);
}
