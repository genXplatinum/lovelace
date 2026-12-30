import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse, elements, attr } from '../scripts/html-tree.mjs';
import { serviceDetails } from '../src/data/service-details.js';

const html = dir=>readFileSync(join('dist',dir,'index.html'),'utf8');
const sitemap = readFileSync('dist/sitemap.xml','utf8');
const inventory = JSON.parse(readFileSync('admin-service/functions/inventory.json','utf8')).pages;

test('Editions are labelled as fiction, excluded from search and linked to the matching services',()=>{
  const hub=html('editions');
  assert.match(hub,/fictional brands/i);
  assert.match(html('work'),/fictional brands/i);
  assert.ok(!sitemap.includes('/editions/'));
  assert.equal(inventory.find(p=>p.path==='/editions/').parent,'/work/');
  for(const [slug,id] of [['varro','product-launches'],['nayira','art-direction'],['lehra','product-finders']]){
    const href='/editions/'+slug+'/';
    assert.ok(hub.includes('href="'+slug+'/"'));
    assert.ok(html('work').includes(href));
    assert.ok(html('services').includes(href));
    assert.ok(html('services/'+id).includes(href));
    assert.equal(serviceDetails.find(s=>s.id===id).edition.slug,slug);
    assert.equal(inventory.find(p=>p.path===href).parent,'/editions/');
  }
});

test('concept sites ship local assets and no remote forms or analytics',()=>{
  for(const dir of ['editions','editions/varro','editions/nayira','editions/lehra']){
    const content=html(dir);
    assert.match(content,/noindex/);
    assert.match(content,/connect-src 'none'/);
    assert.match(content,/form-action 'none'/);
    assert.ok(existsSync(join('dist',dir,'share.jpg')));
    for(const node of elements(parse(content))){
      const src=attr(node,'src');
      const href=attr(node,'href');
      if(src) assert.ok(existsSync(join('dist',src.startsWith('/')?'':dir,src)),src);
      if(href && !href.startsWith('#')) assert.ok(existsSync(join('dist',href.startsWith('/')?'':dir,href.split(/[?#]/)[0])),href);
    }
  }
});

test('All three editions include a keyboard accessible viewer with local fallback views',()=>{
  const slugs=['varro','nayira','lehra'];
  const script=join('dist','editions','atelier.js');
  assert.ok(existsSync(script));
  for (const dir of ['work','editions',...slugs.map(s=>'editions/'+s)]){
    const nodes=[...elements(parse(html(dir)))];
    const models=nodes.filter(n=>attr(n,'data-model'));
    const names=dir.includes('/') ? [dir.split('/')[1]] : slugs;
    assert.deepEqual(models.map(n=>attr(n,'data-model')).sort(),[...names].sort());
    for (const n of models){
      assert.equal(attr(n,'tabindex'),'0');
      assert.match(attr(n,'aria-label'),/arrow keys/i);
    }
  }
  for(const [slug,count] of [['varro',2],['nayira',1],['lehra',3]]){
    for(let i=0;i<count;i++){
      for(const type of ['pose','angles']){
        assert.ok(existsSync(join('dist','editions',slug,type+(i||'')+'.webp')));
      }
    }
  }
});
