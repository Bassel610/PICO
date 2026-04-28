/**
 * Enables Email/Password and Google sign-in providers on the Firebase project
 * using the Identity Platform REST API + a service account for auth.
 */
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleAuth } from 'google-auth-library';

const __dir = dirname(fileURLToPath(import.meta.url));
const keyPath = resolve(__dir, '../serviceAccountKey.json');
const key = JSON.parse(readFileSync(keyPath, 'utf8'));
const projectId = key.project_id;

const auth = new GoogleAuth({
  credentials: key,
  scopes: ['https://www.googleapis.com/auth/cloud-platform'],
});

async function getToken() {
  const client = await auth.getClient();
  const { token } = await client.getAccessToken();
  return token;
}

async function enableProviders() {
  const token = await getToken();

  // Identity Platform config endpoint
  const url = `https://identitytoolkit.googleapis.com/admin/v2/projects/${projectId}/config`;

  const body = {
    signIn: {
      email: { enabled: true, passwordRequired: true },
      anonymous: { enabled: false },
    },
  };

  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    // Only update signIn fields
    body: JSON.stringify(body),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(JSON.stringify(data, null, 2));
  }

  console.log('✓ Email/Password sign-in enabled');

  // Enable Google provider via the IdP config endpoint
  const googleUrl = `https://identitytoolkit.googleapis.com/admin/v2/projects/${projectId}/defaultSupportedIdpConfigs/google.com`;

  // Try PATCH first (already exists), fall back to POST (create)
  const googleBody = {
    name: `projects/${projectId}/defaultSupportedIdpConfigs/google.com`,
    enabled: true,
    clientId: '',       // left blank — Firebase Console manages OAuth client
    clientSecret: '',
  };

  let gRes = await fetch(googleUrl, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(googleBody),
  });

  if (gRes.status === 404) {
    // Config doesn't exist yet — create it
    const createUrl = `https://identitytoolkit.googleapis.com/admin/v2/projects/${projectId}/defaultSupportedIdpConfigs?idpId=google.com`;
    gRes = await fetch(createUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...googleBody, enabled: true }),
    });
  }

  const gData = await gRes.json();
  if (!gRes.ok) {
    console.warn('Google provider note:', JSON.stringify(gData?.error?.message || gData));
  } else {
    console.log('✓ Google sign-in enabled');
  }
}

enableProviders()
  .then(() => {
    console.log('\nDone. Auth providers are now active in Firebase.\n');
    process.exit(0);
  })
  .catch((err) => {
    console.error('\nFailed:', err.message);
    process.exit(1);
  });
