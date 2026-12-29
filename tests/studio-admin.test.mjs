import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scryptSync, randomBytes } from 'node:crypto';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { authenticate } from '../admin-service/lib/auth.mjs';
import { buildInventory } from '../scripts/portal-map.mjs';

test('portal data and verifier stay outside public files and sitemap', () => {
  const login = readFileSync('dist/admin/index.html','utf8');
  const script = readFileSync('dist/admin/studio.js','utf8');
  assert.match(login,/noindex, nofollow/);
  assert.doesNotMatch(login + script,/misterlove\.in|STUDIO_VERIFIER|film-portfolios|inventory\.json/);
  assert.doesNotMatch(readFileSync('dist/sitemap.xml','utf8'),/\/(?:admin|client-preview)\//);
  assert.ok(!existsSync('dist/admin-service'));
  assert.ok(!existsSync('dist/admin/inventory.json'));
  assert.doesNotMatch(readFileSync('dist/index.html','utf8'),/href="\/admin/);
});

test('portfolio, notes, film concepts and nested preview pages have working parents', () => {
  const {pages} = buildInventory('dist');
  const paths = new Map(pages.map(p=>[p.path,p]));
  assert.equal(paths.size,pages.length);
  assert.equal(paths.get('/work/purani-dhun/').parent,'/work/');
  assert.equal(paths.get('/notes/a-pattern-for-every-record/').parent,'/notes/');
  const source = existsSync('public/client-preview') ? globSync('**/*.html', {cwd:'public/client-preview'}) : [];
  const expected = source.map(file => '/client-preview/' + file.replaceAll('\\','/').replace(/(^|\/)index\.html$/, '$1')).sort();
  assert.deepEqual(pages.filter(p => p.group === 'Client previews').map(p => p.path).sort(), expected);
  for (let p of pages) {
    const seen = new Set();
    while (p?.parent) {
      assert.ok(!seen.has(p.path) && paths.has(p.parent));
      seen.add(p.path);
      p = paths.get(p.parent);
    }
  }
});

test('server rejects missing credentials and serves one uncached inventory to the owner',async()=>{
  const salt=randomBytes(24);
  const secret=randomBytes(20).toString('hex');
  const hash=scryptSync(secret,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024});
  const verifier=salt.toString('hex')+'.'+hash.toString('hex');
  const inventory={pages:[{path:'/'}]};
  function request(password,origin='https://lovelace.co.in') {
    return new Request('https://example.com/api/session',{method:'POST',
      headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({username:'misterlove.in',password})});
  }
  assert.equal((await authenticate(request(secret),null,inventory)).status,503);
  assert.equal((await authenticate(request(secret,'https://example.com'),verifier,inventory)).status,403);
  const error=await authenticate(request(secret+'!'),verifier,inventory);
  assert.equal(error.status,401);
  assert.equal(await error.text(),'');
  const ok=await authenticate(request(secret),verifier,inventory);
  assert.equal(ok.status,200);
  assert.match(ok.headers.get('cache-control'),/no-store/);
  assert.deepEqual(await ok.json(),inventory);
});
