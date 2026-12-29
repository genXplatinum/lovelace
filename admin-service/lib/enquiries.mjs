import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { headers, origin } from './auth.mjs';

const sessionLength = 20 * 60 * 1000;
const types = new Set(['','Website','Visual identity','3D & motion','Online shop','Web application','Something else']);
const response = status => new Response(null, { headers, status });
const digest = text => createHash('sha256').update(text).digest('hex');
const sessionKey = token => 'sessions/' + digest(token);
const limits = { name:100, email:240, type:45, budget:90, message:2500 };

export async function issueSession(store) {
  const token = randomBytes(32).toString('hex');
  const expires = Date.now() + sessionLength;
  await store.setJSON(sessionKey(token), { expires });
  return { token, expires };
}

function validate(data) {
  const result = {};
  for (const [key,max] of Object.entries(limits)) {
    const value = data[key] ?? '';
    if (typeof value !== 'string' || value.length > max || value.includes('\0')) return;
    if (key !== 'message' && /[\r\n]/.test(value)) return;
    result[key] = value.trim();
  }
  if (!result.name || !result.message || !types.has(result.type) ||
    !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(result.email)) return;
  return result;
}

async function inbox(request, store, data) {
  const token = /^Bearer ([a-f0-9]{64})$/.exec(request.headers.get('authorization') || '')?.[1];
  if (!token) return response(401);
  const key = sessionKey(token);
  const session = await store.get(key, { type:'json' });
  if (!session) return response(401);
  if (session.expires <= Date.now() || data.logout === true) {
    await store.delete(key);
    return response(data.logout ? 204 : 401);
  }
  const { blobs } = await store.list({ prefix:'messages/' });
  const keys = blobs.map(entry => entry.key).sort().reverse();
  const offset = data.before ? keys.indexOf(data.before) + 1 : 0;
  if (data.before && !offset) return response(400);
  const slice = keys.slice(offset, offset + 20);
  const messages = await Promise.all(slice.map(id => store.get(id, {type:'json'})));
  return Response.json({
    messages, total:keys.length,
    before:offset + slice.length < keys.length ? slice.at(-1) : null,
  }, { headers });
}

export async function handleMail(request, openStore, mode) {
  if (request.headers.get('origin') !== origin) return response(403);
  if (request.method === 'OPTIONS') return response(204);
  if (request.method !== 'POST') return response(405);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return response(415);
  if (Number(request.headers.get('content-length')) > 20000) return response(413);
  try {
    const body = await request.text();
    if (Buffer.byteLength(body) > 20000) return response(413);
    const data = JSON.parse(body);
    if (!data || typeof data !== 'object' || Array.isArray(data)) return response(400);
    if (mode === 'inbox') return await inbox(request, openStore(), data);
    if (mode !== 'submit' || data.website) return response(400);
    const enquiry = validate(data);
    if (!enquiry) return response(400);
    const time = Date.now();
    const key = 'messages/' + time + '-' + randomUUID();
    const write = await openStore().setJSON(key, { ...enquiry, received:new Date(time).toISOString() }, {onlyIfNew:true});
    return response(write.modified ? 201 : 503);
  } catch (err) {
    return response(err instanceof SyntaxError ? 400 : 503);
  }
}
