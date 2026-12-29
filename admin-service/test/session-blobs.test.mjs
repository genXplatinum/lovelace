import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {mkdtemp,realpath,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,dirname,basename} from 'node:path';
import {getStore} from '@netlify/blobs';
import {BlobsServer} from '@netlify/blobs/server';
import {issueSession,checkSession,sessionSlot} from '../lib/sessions.mjs';

test('real Netlify SDK and local emulator preserve the latest session on a stale conditional logout',async t=>{
  const temp=await realpath(tmpdir()), directory=await mkdtemp(join(temp,'lovelace-session-test-'));
  const key=randomBytes(32).toString('hex');
  const backend=new BlobsServer({directory,token:key,logger(){}});
  t.after(async()=>{
    await backend.stop();
    const resolved=await realpath(directory);
    assert.equal(dirname(resolved),temp);
    assert.match(basename(resolved),/^lovelace-session-test-[a-z0-9]+$/i);
    await rm(resolved,{recursive:true,force:true});
  });
  const {address}=await backend.start();
  const endpoint=new URL(address);
  assert.ok(['localhost','127.0.0.1','[::1]'].includes(endpoint.hostname));
  const store=getStore({
    name:'studio-fictional',siteID:'fictional-owner',token:key,
    edgeURL:address,uncachedEdgeURL:address,consistency:'strong',
    fetch(url,options){
      assert.equal(new URL(url).origin,endpoint.origin);
      return fetch(url,options);
    },
  });
  const verifier='a'.repeat(48)+'.'+'b'.repeat(128);
  const old=await issueSession(store,verifier);
  assert.equal(await checkSession(store,old.token,verifier),true);
  let next,conditionalResult;
  const interleaved={getWithMetadata:store.getWithMetadata.bind(store),
    async setJSON(name,value,options){
      assert.ok(options.onlyIfMatch);
      next=await issueSession(store,verifier);
      conditionalResult=await store.setJSON(name,value,options);
      return conditionalResult;
    },
  };
  assert.equal(await checkSession(interleaved,old.token,verifier,true),true);
  assert.equal(conditionalResult.modified,false);
  assert.equal(await checkSession(store,old.token,verifier),false);
  assert.equal(await checkSession(store,next.token,verifier),true);
  assert.equal(await checkSession(store,next.token,verifier,true),true);
  assert.equal(await checkSession(store,next.token,verifier),false);
  const {blobs}=await store.list({prefix:'sessions/'});
  assert.deepEqual(blobs.map(entry=>entry.key),[sessionSlot]);
});
