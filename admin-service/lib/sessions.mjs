import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

// One active record for the one studio owner, separate from customer messages.
// No bearer token, password verifier, user identity or customer data is stored.
export const sessionSlot = 'sessions/current-v2';
export const sessionLifetime = 20 * 60 * 1000;
const allowedClockSkew = 10 * 1000;
export const validVerifier = value => typeof value === 'string' && /^[a-f0-9]{48}\.[a-f0-9]{128}$/.test(value);

function fingerprint(token, verifier) {
  return createHmac('sha256', verifier).update('lovelace:owner-session:v2\0').update(token, 'ascii').digest();
}

export async function issueSession(store, verifier) {
  if (!validVerifier(verifier)) throw Error('Session configuration unavailable');
  const token = randomBytes(32).toString('hex');
  const issued = Date.now(), expires = issued + sessionLifetime;
  const result = await store.setJSON(sessionSlot, {
    proof:fingerprint(token, verifier).toString('hex'), issued, expires,
  });
  if (!result?.modified) throw Error('Could not create session');
  return { token, expires };
}

export async function checkSession(store, token, verifier, logout = false) {
  if (!validVerifier(verifier)) throw Error('Session configuration unavailable');
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return false;
  const entry = await store.getWithMetadata(sessionSlot, {type:'json', consistency:'strong'});
  const data = entry?.data;
  const now = Date.now();
  if (!data || !Number.isSafeInteger(data.issued) || !Number.isSafeInteger(data.expires) ||
      data.issued > now + allowedClockSkew || data.expires <= now ||
      data.expires - data.issued !== sessionLifetime ||
      typeof data.proof !== 'string' || !/^[a-f0-9]{64}$/.test(data.proof) ||
      !timingSafeEqual(Buffer.from(data.proof, 'hex'), fingerprint(token, verifier))) return false;
  if (logout) {
    if (typeof entry.etag !== 'string' || !entry.etag) throw Error('Could not revoke session');
    // An old tab must not log out a newer sign-in that completed after this read.
    // A failed precondition means the submitted token is already superseded.
    const change = await store.setJSON(sessionSlot, {revoked:true}, {onlyIfMatch:entry.etag});
    if (typeof change?.modified !== 'boolean') throw Error('Could not confirm sign-out');
  }
  return true;
}
