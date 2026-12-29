import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleMail, issueSession } from '../admin-service/lib/enquiries.mjs';
import { readFileSync } from 'node:fs';

function fixture() {
  const items = new Map();
  const store = {
    get: async key => items.get(key),
    setJSON: async (key, item) => { items.set(key, item); return {modified:true}; },
    delete: async key => items.delete(key),
    list: async ({prefix}) => ({blobs:[...items.keys()].filter(k=>k.startsWith(prefix)).map(key=>({key}))}),
  };
  const post = (mode,body={},token='',options={}) => handleMail(new Request('https://example.org/',{
    method:'POST',headers:{origin:'https://lovelace.co.in','content-type':'application/json',
      authorization:'Bearer '+token,...options},body:JSON.stringify(body),
  }),()=>store,mode);
  return {items,store,post};
}
const valid = {name:'  Asha  ',email:'asha@example.org',type:'Website',budget:'₹50000',message:'नमस्ते\nA small school in Bihar.'};

test('a public submission only acknowledges a successful write', async()=>{
  const {post,store,items} = fixture();
  for (const edit of [{website:'spam'},{type:'Other'},{name:'  '},{message:' '},{email:'no@local'},{email:'x@y.org\r\nbcc:a@b.com'},{message:'a'.repeat(2501)}]) {
    assert.equal((await post('submit',{...valid,...edit})).status,400);
  }
  assert.equal((await post('submit',valid,'',{origin:'https://example.org'})).status,403);
  assert.equal(items.size,0);
  const ok=await post('submit',{...valid,token:'not for storage',received:'fake'});
  assert.equal(ok.status,201);
  assert.equal(await ok.text(),'');
  assert.equal(items.size,1);
  const [value]=items.values();
  assert.equal(value.name,'Asha');
  assert.equal(value.token,undefined);
  assert.equal(value.message,valid.message);
  assert.ok(Number.isFinite(Date.parse(value.received)));
  store.setJSON = async () => ({modified:false});
  assert.equal((await post('submit',valid)).status,503);
  store.setJSON = async () => { throw Error('Offline'); };
  assert.equal((await post('submit',valid)).status,503);
});

test('the inbox needs a valid session and logout and expiry invalidate it',async()=>{
  const {post,store,items} = fixture();
  assert.equal((await post('inbox')).status,401);
  assert.equal((await post('inbox',{},'f'.repeat(64))).status,401);
  const {token}=await issueSession(store);
  assert.equal((await post('inbox',{},token,{origin:'https://example.org'})).status,403);
  assert.equal((await post('inbox',{},token)).status,200);
  assert.equal((await post('inbox',{logout:true},token)).status,204);
  assert.equal((await post('inbox',{},token)).status,401);
  const second=await issueSession(store);
  const [record]=items.values();
  record.expires=Date.now()-1;
  assert.equal((await post('inbox',{},second.token)).status,401);
});

test('pagination shows every enquiry once and keeps private records out of the static site',async()=>{
  const {post,store} = fixture();
  for (let i=0;i<22;i++) await post('submit',{...valid,name:'Enquiry '+i});
  const {token}=await issueSession(store);
  const response=await post('inbox',{},token);
  assert.match(response.headers.get('cache-control'),/private, no-store/);
  const first=await response.json();
  const next=await (await post('inbox',{before:first.before},token)).json();
  assert.equal(first.total,22);
  assert.equal(first.messages.length,20);
  assert.equal(next.messages.length,2);
  assert.equal(next.before,null);
  const rows=[...first.messages,...next.messages];
  assert.equal(new Set(rows.map(m=>m.name)).size,22);
  assert.ok(rows.every((item,i)=>i===0||rows[i-1].received>=item.received));
  for(const path of ['admin/index.html','admin/studio.js','contact/index.html']){
    const text=readFileSync('dist/'+path,'utf8');
    assert.ok(!text.includes(valid.email) && !text.includes('STUDIO_VERIFIER'));
  }
});
