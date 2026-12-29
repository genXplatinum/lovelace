import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { headers, gate, readJson, reject as response, requestError } from './http.mjs';

const sessionLength = 20 * 60 * 1000;
const types = new Set(['','Website','Visual identity','3D & motion','Online shop','Web application','Something else']);
const digest = text => createHash('sha256').update(text).digest('hex');
const sessionKey = token => 'sessions/' + digest(token);
const limits = { name:100, email:240, type:45, budget:90, message:2500 };

export async function issueSession(store) {
  const token = randomBytes(32).toString('hex');
  const expires = Date.now() + sessionLength;
  const write = await store.setJSON(sessionKey(token), {expires}, {onlyIfNew:true});
  if (!write?.modified) throw Error('Could not create session');
  return { token, expires };
}

function validate(data) {
  const result = {};
  for (const [key,max] of Object.entries(limits)) {
    const value = data[key] ?? '';
    if (typeof value !== 'string' || value.length > max || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value)) return;
    if (key !== 'message' && /[\r\n\t]/.test(value)) return;
    result[key] = value.trim();
  }
  if (!result.name || !result.message || !types.has(result.type) ||
    !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(result.email)) return;
  return result;
}

const bearer=request=>/^Bearer ([a-f0-9]{64})$/.exec(request.headers.get('authorization')||'')?.[1];
async function inbox(token, store, data) {
  const key = sessionKey(token);
  const session = await store.get(key, { type:'json' });
  if (!session) return response(401);
  if (!Number.isFinite(session.expires) || session.expires <= Date.now() || data.logout === true) {
    await store.delete(key);
    return response(data.logout ? 204 : 401);
  }
  if (data.before !== undefined && (typeof data.before !== 'string' || !/^messages\/\d{13}-[a-f0-9-]{36}$/.test(data.before))) return response(400);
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
  const denied=gate(request);
  if(denied)return denied;
  const token=mode==='inbox'&&bearer(request);
  if(mode==='inbox'&&!token)return response(401);
  try {
    const data=await readJson(request,mode==='inbox'?4096:20000);
    if(mode==='inbox')return await inbox(token,openStore(),data);
    if (mode !== 'submit' || data.website) return response(400);
    const enquiry = validate(data);
    if (!enquiry) return response(400);
    const time = Date.now();
    const key = 'messages/' + time + '-' + randomUUID();
    const write = await openStore().setJSON(key, { ...enquiry, received:new Date(time).toISOString() }, {onlyIfNew:true});
    return response(write.modified ? 201 : 503);
  } catch (err) {
    return requestError(err);
  }
}
