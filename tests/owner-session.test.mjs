import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes,scryptSync} from 'node:crypto';
import {authenticate} from '../admin-service/lib/auth.mjs';
import {handleMail} from '../admin-service/lib/enquiries.mjs';
import {issueSession,sessionSlot,sessionLifetime} from '../admin-service/lib/sessions.mjs';
import {memoryStore} from '../scripts/local-memory-store.mjs';

const origin='https://lovelace.co.in', salts=[randomBytes(24),randomBytes(24)];
const password=randomBytes(24).toString('base64url');
const [verifier,rotated]=salts.map(salt=>salt.toString('hex')+'.'+scryptSync(password,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024}).toString('hex'));
const inventory={pages:[{label:'Home',path:'/'}]};
const req=(body,token)=>new Request(origin+'/api/',{method:'POST',headers:{
  origin,'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{}),
},body:JSON.stringify(body)});
const mail=(store,token,body={},v=verifier)=>handleMail(req(body,token),()=>store,'inbox',v);
const signIn=(store,v=verifier)=>authenticate(req({username:'misterlove.in',password}),v,inventory,()=>issueSession(store,v));
const validate=(store,token,v)=>mail(store,token,{check:true},v);

test('a new genuine sign-in revokes previous access, and rechecking never lists enquiries',async()=>{
  const {items,store}=memoryStore();
  store.list=()=>assert.fail('session status must never list enquiries');
  const first=await (await signIn(store)).json();
  assert.equal((await validate(store,first.token)).status,204);
  const second=await (await signIn(store)).json();
  assert.notEqual(first.token,second.token);
  assert.equal((await validate(store,first.token)).status,401);
  assert.equal((await mail(store,first.token,{logout:true})).status,401);
  assert.equal((await validate(store,second.token)).status,204);
  assert.equal(items.size,1);
  assert.deepEqual(Object.keys(items.get(sessionSlot)).sort(),['expires','issued','proof']);
  assert.equal((await mail(store,second.token,{logout:true})).status,204);
  assert.deepEqual(items.get(sessionSlot),{revoked:true});
  assert.equal((await validate(store,second.token)).status,401);
});

test('rotated or unavailable verifier and legacy or corrupt state fail closed; new owner sign-in still works',async()=>{
  const {items,store}=memoryStore();
  const first=await issueSession(store,verifier);
  assert.equal((await validate(store,first.token,rotated)).status,401);
  assert.equal((await validate(store,first.token,null)).status,503);
  const next=await (await signIn(store,rotated)).json();
  assert.equal((await validate(store,next.token,rotated)).status,204);
  assert.equal((await validate(store,next.token,verifier)).status,401);
  const good=items.get(sessionSlot),now=Date.now();
  for(const patch of [{expires:good.expires+1},{proof:'00'},{proof:42},{issued:'bad'},
    {issued:now+90000,expires:now+90000+sessionLifetime},{issued:now-sessionLifetime,expires:now}]){
    items.set(sessionSlot,{...good,...patch});
    assert.equal((await validate(store,next.token,rotated)).status,401);
  }
  items.delete(sessionSlot);
  items.set('sessions/'+'a'.repeat(64),{expires:Date.now()+sessionLifetime});
  assert.equal((await validate(store,next.token,rotated)).status,401);
  await assert.rejects(issueSession(store,'not-configured'));
});

test('concurrent sign-ins leave exactly one token accepted and one record',async()=>{
  const {items,store}=memoryStore();
  await store.setJSON('messages/synthetic',{name:'synthetic'});
  const replies=await Promise.all([issueSession(store,verifier),issueSession(store,verifier)]);
  const statuses=await Promise.all(replies.map(async ({token})=>(await validate(store,token)).status));
  assert.deepEqual(statuses.sort(),[204,401]);
  assert.equal(items.size,2);
  assert.deepEqual(items.get('messages/synthetic'),{name:'synthetic'});
});

test('a sign-in between logout read/write cannot be cleared by the old token',async()=>{
  const {items,store}=memoryStore();
  const first=await issueSession(store,verifier);
  const set=store.setJSON;
  let nextToken,expectedTag;
  store.setJSON=async(key,value,options)=>{
    if (options?.onlyIfMatch) {
      expectedTag=options.onlyIfMatch;
      nextToken=(await issueSession(store,verifier)).token;
    }
    return set(key,value,options);
  };
  assert.equal((await mail(store,first.token,{logout:true})).status,204);
  assert.ok(expectedTag && nextToken && nextToken!==first.token);
  assert.equal((await validate(store,nextToken)).status,204);
  assert.equal((await validate(store,first.token)).status,401);
  assert.equal(items.size,1);
});

test('unconfirmed storage responses do not claim sign-out success',async()=>{
  const {store}=memoryStore();
  const {token}=await issueSession(store,verifier);
  const get=store.getWithMetadata;
  store.getWithMetadata=async(...args)=>({...await get(...args),etag:undefined});
  assert.equal((await mail(store,token,{logout:true})).status,503);
  store.getWithMetadata=get;
  store.setJSON=async()=>undefined;
  assert.equal((await mail(store,token,{logout:true})).status,503);
});
