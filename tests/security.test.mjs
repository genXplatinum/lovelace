import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync,globSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {authenticate} from '../admin-service/lib/auth.mjs';
import {handleMail,issueSession} from '../admin-service/lib/enquiries.mjs';
import {readJson,headers} from '../admin-service/lib/http.mjs';
import {hardenPreview} from '../scripts/security.mjs';
import {filmSharing} from '../scripts/film-sharing.mjs';
import {parse,elements,tag,attr} from '../scripts/html-tree.mjs';

const origin='https://lovelace.co.in',verifier='a'.repeat(48)+'.'+'b'.repeat(128);
const request=(body,options={})=>new Request(origin+'/api/session',{
  method:'POST',body,duplex:'half',headers:{origin,'content-type':'application/json',...options}
});
const big=()=>new ReadableStream({start(c){c.enqueue(new Uint8Array(1024));c.enqueue(new Uint8Array(24000));c.close()}});
const neverOpen=()=>assert.fail('Rejected requests must not open storage');
test('JSON limits enforced while reading even if Content-Length lies or is absent',async()=>{
  assert.deepEqual(await readJson(request('{"name":"पंजाबी"}'),64),{name:'पंजाबी'});
  for(const length of ['-1','oops','2,3'])await assert.rejects(readJson(request('{}',{'content-length':length}),64),{status:400});
  await assert.rejects(readJson(request(big()),10000),{status:413});
  await assert.rejects(readJson(request(big(),{'content-length':'3'}),10000),{status:413});
  await assert.rejects(readJson(request('{}',{'content-length':'40000'}),10000),{status:413});
  await assert.rejects(readJson(request(Uint8Array.from([123,34,255,34,58,48,125])),10000),{status:400});
  for(const payload of ['null','[]','true','{"bad":',''])await assert.rejects(readJson(request(payload),64),{status:400});
  assert.equal((await authenticate(request(big()),verifier,{})).status,413);
  assert.equal((await handleMail(request(big()),neverOpen,'submit')).status,413);
});
test('origin, media, credentials, headers and unauthenticated inbox fail closed',async()=>{
  assert.equal((await authenticate(request('{}',{'content-encoding':'gzip'}),verifier,{})).status,415);
  assert.equal((await handleMail(request('{}',{'content-type':'text/plain'}),neverOpen,'submit')).status,415);
  assert.equal((await handleMail(request('{}',{origin:'https://example.invalid'}),neverOpen,'submit')).status,403);
  assert.equal((await handleMail(request('{'),neverOpen,'inbox')).status,401);
  assert.equal((await handleMail(request('{}',{authorization:'Bearer invalid'}),neverOpen,'inbox')).status,401);
  const reply=await handleMail(request('{}'),neverOpen,'inbox');
  for(const [key,value]of Object.entries(headers))assert.equal(reply.headers.get(key),value);
  assert.match(headers['Content-Security-Policy'],/frame-ancestors 'none'/);
  assert.equal(headers['X-Frame-Options'],'DENY');
  assert.equal(headers['Referrer-Policy'],'no-referrer');
  assert.equal(headers['X-Content-Type-Options'],'nosniff');
  assert.equal((await authenticate(request('{"username":"not-owner","password":"test"}'),verifier,{})).status,401);
});
test('sessions require unique confirmed write; invalid stored expiry fails closed',async()=>{
  await assert.rejects(issueSession({setJSON:async()=>({modified:false})}));
  const writes=new Map(),store={
    async setJSON(key,value,options){
      assert.match(key,/^sessions\/[a-f0-9]{64}$/);
      assert.deepEqual(options,{onlyIfNew:true});
      writes.set(key,value);return {modified:true};
    },
    get:async key=>writes.get(key),delete:async key=>writes.delete(key),
    list:()=>assert.fail('Invalid sessions must never read messages'),
  };
  const {token,expires}=await issueSession(store);
  assert.match(token,/^[a-f0-9]{64}$/);
  const key='sessions/'+createHash('sha256').update(token).digest('hex');
  assert.deepEqual(writes.get(key),{expires});
  writes.set(key,{expires:'not-a-date'});
  assert.equal((await handleMail(request('{}',{authorization:'Bearer '+token}),()=>store,'inbox')).status,401);
  assert.equal(writes.has(key),false);
});
test('preview CSP hashes actual trusted inline assets and restricts script, network and submission',()=>{
  const source='<head><meta charset="utf-8"><style>body{color:black}</style><script>const test=1;</script></head>';
  const html=hardenPreview(source),hash=code=>createHash('sha256').update(code).digest('base64');
  const policy=attr([...elements(parse(html))].find(e=>attr(e,'http-equiv')==='Content-Security-Policy'),'content');
  assert.ok(policy.includes("script-src 'self' 'sha256-"+hash('const test=1;')+"'"));
  assert.ok(policy.includes("style-src 'self' 'sha256-"+hash('body{color:black}')+"'"));
  for(const directive of ["connect-src 'none'","script-src-attr 'none'","form-action 'none'","frame-src 'none'"])assert.ok(policy.includes(directive));
  assert.doesNotMatch(policy,/script-src[^;]*'unsafe-(?:inline|eval)'/);
  assert.ok(html.indexOf('Content-Security-Policy')<html.indexOf('<script>'));
  assert.ok(html.indexOf('Content-Security-Policy')<html.indexOf('<style>'));
  assert.equal((hardenPreview(html).match(/http-equiv="Content-Security-Policy"/g)||[]).length,1);
  if(existsSync('dist/client-preview'))for(const file of globSync('**/*.html',{cwd:'dist/client-preview'})){
    const text=readFileSync(join('dist/client-preview',file),'utf8');
    const document=parse(text),head=tag(document,'head');
    const csp=head.childNodes.find(e=>attr(e,'http-equiv')==='Content-Security-Policy');
    assert.ok(attr(csp,'content').includes("connect-src 'none'"),file);
    assert.doesNotMatch(attr(csp,'content'),/script-src[^;]*'unsafe-inline'/i,file);
    assert.ok(head.childNodes.some(e=>attr(e,'name')==='referrer'&&attr(e,'content')==='no-referrer'),file);
  }
});
test('metadata hostile quote/tag-like text remains only an attribute value after parsing and serialization',t=>{
  const root=mkdtempSync(join(tmpdir(),'lovelace-metadata-'));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  const dir=join(root,'client-preview','film-portfolios');
  mkdirSync(dir,{recursive:true});
  const malicious='A " > <img src=x onerror=alert(1)> & B';
  const escaped='A &quot; &gt; &lt;img src=x onerror=alert(1)&gt; &amp; B';
  const file=join(dir,'new.html');
  writeFileSync(file,'<!doctype html><html><head><title>'+escaped+'</title><meta name="description" content="'+escaped+'"><meta property="og:title" content="old"></head><body></body></html>');
  filmSharing(root,origin);
  const doc=parse(readFileSync(file,'utf8')),nodes=[...elements(doc)];
  assert.equal(nodes.filter(el=>attr(el,'property')==='og:title').length,1);
  assert.equal(attr(nodes.find(el=>attr(el,'property')==='og:title'),'content'),malicious);
  assert.equal(attr(nodes.find(el=>attr(el,'property')==='og:description'),'content'),malicious);
  assert.equal(nodes.some(el=>el.tagName==='img'||el.attrs?.some(a=>a.name.startsWith('on'))),false);
});

test('the process-local inbox limiter stays bounded and resets instead of locking accounts',async()=>{
  const {makeLimiter}=await import('../admin-service/lib/throttle.mjs');
  let clock=1000;
  const allow=makeLimiter({limit:2,windowMs:60000,maxKeys:2,now:()=>clock});
  assert.equal(allow('client-a'),true);
  assert.equal(allow('client-a'),true);
  assert.equal(allow('client-a'),false);
  assert.equal(allow('client-b'),true);
  clock+=60000;
  assert.equal(allow('client-a'),true);
  assert.equal(allow('client-c'),true);
  assert.equal(allow('client-d'),true);
});
