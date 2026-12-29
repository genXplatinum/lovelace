import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { SEO_ROUTES } from '../src/data/seo.js';
import { parse,elements,attr } from '../scripts/html-tree.mjs';
const read=(p)=>readFileSync(join('dist',p),'utf8');
const kit=JSON.parse(read('brand-kit/brand.json'));
test('brand kit is derived from live design tokens and public routes',()=>{
  assert.equal(kit.identity.name,'Lovelace Design Studio');
  const source=readFileSync('src/index.css','utf8');
  for (const item of kit.palette.filter(x=>x.token)) assert.ok(source.includes(item.token+': '+item.hex+';'));
  assert.deepEqual(kit.assets.sharingCards.map(x=>x.url),SEO_ROUTES.map(x=>x.socialImage));
  assert.equal(new Set(kit.assets.sharingCards.map(x=>x.url)).size,SEO_ROUTES.length);
  assert.ok(kit.contrast.find(x=>x.name==='Ink on paper').normalTextAA);
  assert.match(read('brand-kit/tokens.css'),/@font-face/);
});
test('published brand asset URLs resolve to exact approved bytes and never private assets',()=>{
  const assets=[...kit.assets.marks,...kit.assets.artwork,...kit.assets.sharingCards,kit.assets.fallbackSocialImage,kit.typography.display.font,kit.typography.display.license,kit.typography.body.font,kit.typography.body.license];
  for(const a of assets){
    const u=new URL(a.url);assert.equal(u.origin,'https://lovelace.co.in');assert.doesNotMatch(u.pathname,/\/(?:admin|client-preview)\//);const file=join('dist',u.pathname.slice(1));
    const bytes=readFileSync(file);assert.equal(a.bytes,bytes.length);assert.equal(a.sha256,createHash('sha256').update(bytes).digest('hex'));
  }
  for(const f of ['brand-kit/brand.json','brand-kit/brand.md','brand-kit/index.html','llms.txt']) assert.doesNotMatch(read(f),/\/(?:admin|client-preview)\/|STUDIO_VERIFIER|\.netlify\.app|inventory\.json/);
});
test('brand guide is script-free, accessible via discovery and linked in the owner dashboard',()=>{
  const html=read('brand-kit/index.html'),nodes=[...elements(parse(html))];
  assert.equal(nodes.filter(n=>n.tagName==='h1').length,1);assert.ok(!nodes.some(n=>n.tagName==='script'||n.attrs?.some(a=>a.name.startsWith('on')||a.name==='style')));
  assert.match(attr(nodes.find(n=>attr(n,'http-equiv')==='Content-Security-Policy'),'content'),/default-src 'none'/);
  for(const n of nodes.filter(n=>n.tagName==='img')) assert.ok(existsSync(join('dist',attr(n,'src').slice(1))));
  for(const p of ['/brand-kit/brand.json','/brand-kit/brand.md','/brand-kit/tokens.css']) {assert.ok(read('llms.txt').includes(p));assert.ok(nodes.some(n=>n.tagName==='a'&&attr(n,'href')===p))}
  assert.doesNotMatch(read('sitemap.xml'),/brand-kit/);
  const {pages}=JSON.parse(readFileSync('admin-service/functions/inventory.json','utf8'));assert.deepEqual(pages.find(p=>p.path==='/brand-kit/'),{label:'Brand kit',path:'/brand-kit/',group:'System',parent:null});
  assert.match(read('admin/studio.js'),/p\.path==='\/brand-kit\/'/);
});
