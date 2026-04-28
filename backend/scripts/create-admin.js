/**
 * Creates a new Firebase Auth user and immediately grants admin privileges.
 *
 * Usage:
 *   node scripts/create-admin.js <email> <password> [displayName]
 *
 * Example:
 *   node scripts/create-admin.js admin@pico.com Admin@1234 "Basel Admin"
 */

import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import admin from 'firebase-admin';

const __dir = dirname(fileURLToPath(import.meta.url));
const keyPath = resolve(__dir, '../serviceAccountKey.json');
const credential = admin.credential.cert(JSON.parse(readFileSync(keyPath, 'utf8')));
if (!admin.apps.length) admin.initializeApp({ credential });

const auth = admin.auth();
const db = admin.firestore();

const [, , email, password, displayName = 'Admin'] = process.argv;

if (!email || !password) {
  console.error('Usage: node scripts/create-admin.js <email> <password> [displayName]');
  process.exit(1);
}

try {
  let userRecord;
  try {
    userRecord = await auth.getUserByEmail(email);
    console.log(`User already exists — updating privileges for ${email}`);
  } catch {
    userRecord = await auth.createUser({ email, password, displayName });
    console.log(`Created Firebase Auth user: ${email} (uid: ${userRecord.uid})`);
  }

  await auth.setCustomUserClaims(userRecord.uid, { admin: true });

  const [firstName, ...rest] = displayName.split(' ');
  const lastName = rest.join(' ') || '';

  await db.collection('users').doc(userRecord.uid).set(
    {
      email,
      firstName,
      lastName,
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=A61A35&color=fff&size=150`,
      preferences: { newsletter: false, notifications: true, theme: 'light' },
      isAdmin: true,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  console.log('\n✓ Admin account ready:');
  console.log(`  Email:    ${email}`);
  console.log(`  Password: ${password}`);
  console.log(`  UID:      ${userRecord.uid}`);
  console.log('\nSign in at http://localhost:5173 then go to /admin\n');
  process.exit(0);
} catch (err) {
  console.error('\nFailed:', err.message);
  process.exit(1);
}
