// Local preview only. Nothing here is copied to dist or called on Netlify.
import { mkdir, readFile, readdir, writeFile, unlink } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { randomBytes, scryptSync } from 'node:crypto';
import { preview } from 'vite';
import { authenticate, origin } from '../admin-service/lib/auth.mjs';
import { handleMail, issueSession } from '../admin-service/lib/enquiries.mjs';

const base = join(process.env.LOCALAPPDATA || homedir(), 'LovelaceStudio', 'local-preview');
for (const dir of ['messages','sessions']) await mkdir(join(base,dir), {recursive:true, mode:0o700});
const privateFile = join(base,'login.local');
if (process.argv.includes('--setup')) {
  const input = process.stdin;
  if (!input.isTTY) throw Error('Please use an interactive terminal');
  console.log('Enter the local admin password (hidden)');
  input.setRawMode(true);
  let pass = '';
  for await (const chunk of input) {
    for (const c of chunk.toString()) {
      if (c === '\x03') process.exit(1);
      if (c === '\b' || c === '\x7f') { pass=pass.slice(0,-1); continue; }
      if (c === '\r' || c === '\n') {
        input.setRawMode(false);
        if (pass.length < 10) throw Error('Use at least ten characters.');
        const salt = randomBytes(24);
        const hash = scryptSync(pass,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024});
        pass = '';
        await writeFile(privateFile,salt.toString('hex')+'.'+hash.toString('hex'),{mode:0o600,flag:'wx'});
        console.log('Local login set.');
        process.exit(0);
      }
      pass += c;
    }
  }
}
const verifier = await readFile(privateFile,'utf8').catch(() => {throw Error('Set up the local login with npm run studio -- --setup first.');});
const store = {
  async setJSON(key,value) {
    await writeFile(join(base,key),JSON.stringify(value),{mode:0o600,flag:'wx'});
    return {modified:true};
  },
  async get(key) {
    try { return JSON.parse(await readFile(join(base,key),'utf8')); }
    catch(error) { if (error.code === 'ENOENT') return null; throw error; }
  },
  async delete(key) { await unlink(join(base,key)).catch(e=>{ if (e.code !== 'ENOENT') throw e; }); },
  async list({prefix}) {
    return {blobs:(await readdir(join(base,prefix))).map(file => ({key:prefix+file}))};
  },
};
const rate = new Map();
async function api(req,res,next) {
  if (!req.url.startsWith('/api/')) return next();
  const end = status => {res.statusCode=status;res.end();};
  res.setHeader('Cache-Control','no-store');
  const local = 'http://127.0.0.1:5520';
  if (req.headers.origin !== local || req.headers.host !== '127.0.0.1:5520') return end(403);
  if (req.method !== 'POST') return end(405);
  const action = req.url.slice(5);
  if (!['session','enquiries','inbox'].includes(action)) return end(404);
  const now=Date.now();
  const recent=(rate.get(action)||[]).filter(t=>now-t<60000);
  if (recent.length >= {session:10,enquiries:6,inbox:45}[action]) return end(429);
  rate.set(action,[...recent,now]);
  try {
    let size=0;
    const chunks=[];
    for await (const chunk of req) {
      size += chunk.length;
      if (size>20000) return end(413);
      chunks.push(chunk);
    }
    // Same validation and authorisation handlers, separate local storage.
    const request = new Request(origin+req.url,{
      method:'POST', body:Buffer.concat(chunks),
      headers:{origin,'content-type':req.headers['content-type']||'',authorization:req.headers.authorization||''},
    });
    const result = action === 'session'
      ? await authenticate(request,verifier,JSON.parse(await readFile('admin-service/functions/inventory.json','utf8')),()=>issueSession(store))
      : await handleMail(request,()=>store,action === 'inbox'?'inbox':'submit');
    res.statusCode=result.status;
    for (const [key,value] of result.headers) if (!key.startsWith('access-control-')) res.setHeader(key,value);
    res.end(Buffer.from(await result.arrayBuffer()));
  } catch { end(503); }
}
const server = await preview({
  preview:{host:'127.0.0.1',port:5520,strictPort:true},
  plugins:[{name:'private-studio-preview',configurePreviewServer(server){server.middlewares.use(api);}}],
});
server.printUrls();
