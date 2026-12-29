import { scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
const derive = promisify(scrypt);
export const origin = 'https://lovelace.co.in';
export const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '600',
  'Cache-Control': 'private, no-store',
  'Netlify-CDN-Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
  Vary: 'Origin',
};

export async function authenticate(request, verifier, inventory, issueSession) {
  const reject = status => new Response(null, { status, headers });
  if (request.headers.get('origin') !== origin) return reject(403);
  if (request.method === 'OPTIONS') return reject(204);
  if (request.method !== 'POST') return reject(405);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reject(415);
  if (!/^[a-f0-9]{48}\.[a-f0-9]{128}$/.test(verifier || '')) return reject(503);
  if (Number(request.headers.get('content-length')) > 2048) return reject(413);
  try {
    const body = await request.text();
    if (body.length > 2048) return reject(413);
    const data = JSON.parse(body);
    if (typeof data?.username !== 'string' || typeof data?.password !== 'string' ||
        data.password.length > 512 || data.username.length > 128) return reject(400);
    const [salt, expected] = verifier.split('.');
    const supplied = await derive(data.password, Buffer.from(salt, 'hex'), 64,
      { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 });
    if (!timingSafeEqual(supplied, Buffer.from(expected, 'hex')) || data.username !== 'misterlove.in') {
      return reject(401);
    }
    const session = issueSession ? await issueSession() : {};
    return Response.json({ ...inventory, ...session }, { headers });
  } catch (error) {
    return reject(error instanceof SyntaxError ? 400 : 503);
  }
}
