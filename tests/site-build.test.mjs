import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { parse, elements, attr } from '../scripts/html-tree.mjs';
import { canonicalForPath, SEO_ROUTES } from '../src/data/seo.js';
import { analyticsFor, analyticsLoader, loaderIntegrity, beaconIntegrity } from '../scripts/analytics.mjs';

const html = (path) => readFileSync(join('dist', path), 'utf8');

test('each indexable route has static content, one canonical, and a sitemap entry', () => {
  const sitemap = html('sitemap.xml');
  assert.doesNotMatch(sitemap, /<lastmod>/, 'omit modification dates until accurately tracked per route');
  const canonicalUrls = new Set(SEO_ROUTES.map(({ path }) => canonicalForPath(path)));
  assert.deepEqual(new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1])), canonicalUrls);
  for (const { path } of SEO_ROUTES) {
    const page = html(join(path.slice(1), 'index.html'));
    assert.equal(page.match(/rel="canonical"/g)?.length, 1, path);
    assert.ok(page.includes('href="' + canonicalForPath(path) + '"'), path);
    assert.equal(page.match(/<h1(?:\s|>)/g)?.length, 1, path);
    assert.match(page, /<main[^>]*>[\s\S]*<h1[^>]*>[^<]+[\s\S]*<\/h1>/);
    assert.match(page, /<footer class="footer"/);
    assert.equal(page.match(/Udyam-registered micro enterprise/g)?.length, 1, path);
    assert.doesNotMatch(page, /Lovelace IT Solutions/, path);
    for(const el of elements(parse(page))){
      assert.ok(!el.attrs?.some(a=>a.name==='style'||a.name.startsWith('on')),path);
      if(el.tagName==='script')assert.ok(attr(el,'src')||(attr(el,'id')==='seo-structured-data'&&attr(el,'type')==='application/ld+json')||(attr(el,'id')==='studio-analytics'&&analyticsFor({path})&&el.childNodes[0].value===analyticsLoader),path);
      if(el.tagName==='template')assert.equal(attr(el,'data-msg'),undefined,path);
    }
  }
  assert.match(html('404.html'), /name="robots" content="noindex, nofollow"/);
});

test('business identity references the verified company page, not the founder profile', () => {
  const company = 'https://www.linkedin.com/company/lovelace-design-studio/';
  for (const { path } of SEO_ROUTES) {
    const page = html(join(path.slice(1), 'index.html'));
    const data = [...elements(parse(page))].find(n => attr(n,'id') === 'seo-structured-data');
    const graph = JSON.parse(data.childNodes[0].value)['@graph'];
    const business = graph.find(n => n['@type'] === 'LocalBusiness');
    const person = graph.find(n => n['@type'] === 'Person');
    assert.deepEqual(business.sameAs,[company],path);
    assert.ok(person.sameAs.includes('https://misterlove.in/'),path);
    assert.ok(!person.sameAs.includes(company),path);
  }
});

test('static documents ship a restricted browser policy before asset tags', () => {
  for (const name of ['index.html', 'contact/index.html', '404.html']) {
    const page = html(name);
    const policy = page.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/);
    assert.ok(policy && policy.index < page.indexOf('<link'), name);
    for (const directive of ["script-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"]) {
      const expected=name==='index.html'&&directive==="script-src 'self'" ? directive+" '"+loaderIntegrity+"' '"+beaconIntegrity+"'" : directive;
      assert.ok(policy[1].split('; ').includes(expected), expected);
    }
    assert.match(page, /name="referrer" content="strict-origin-when-cross-origin"/);
  }
});

test('homepage startup JavaScript and 1x artwork stay within budget', () => {
  const page = html('index.html');
  const direct = Array.from(page.matchAll(/(?:<script[^>]+src=|<link[^>]+rel="modulepreload"[^>]+href=)"([^"]+\.js)"/g), m => m[1]);
  assert.ok(direct.length > 0);
  const scriptBytes = [...new Set(direct)].reduce((total, url) => total + gzipSync(readFileSync(join('dist', url.replace(/^\//, '')))).length, 0);
  assert.ok(scriptBytes <= 15000, 'startup gzip bytes: ' + scriptBytes);
  const artwork = ['cover-tape-compact', 'cover-courtyard-compact', 'iris-480'];
  const artworkBytes = artwork.reduce((total, id) => total + statSync(join('dist', 'projects', id + '.webp')).size, 0);
  assert.ok(artworkBytes <= 76000, 'compact artwork bytes: ' + artworkBytes);
});

test('the homepage preloads only the first finish and ships the reel on demand', () => {
  const page = html('index.html');
  assert.match(page, /rel="preload" href="\/projects\/iris\.webp" as="image"/);
  assert.doesNotMatch(page, /projects\/(?:jade|solar)\.webp|studio-reel\.mp4/);
  assert.doesNotMatch(html('work/index.html'), /rel="preload" href="\/projects\/iris\.webp"/);
  for (const finish of ['iris', 'solar', 'jade']) {
    const bytes = statSync(join('dist', 'projects', finish + '.webp')).size;
    assert.ok(bytes > 1000 && bytes < 200000, finish + ' bytes: ' + bytes);
  }
  assert.match(page, /media-src 'self';/);
  const reel = readFileSync('dist/projects/studio-reel.mp4');
  assert.equal(reel.toString('ascii', 4, 8), 'ftyp');
  assert.ok(reel.length < 5000000);
});

test('native pages start with small controls and the same two variable font families', () => {
  for (const file of ['index.html', 'about/index.html', 'method/index.html', 'privacy/index.html', 'the-brief/index.html', 'notes/index.html']) {
    const page = html(file);
    assert.match(page, /<script [^>]*src="\/assets\/landing-[^"]+\.js"/, file);
    assert.doesNotMatch(page, /<script [^>]*src="\/assets\/index-/, file);
    for (const family of ['hanken','fraunces']) {
      assert.ok(page.includes('rel="preload" href="/fonts/' + family + '-core.woff2"'));
      assert.ok(page.includes('/fonts/' + family + '.woff2'), 'keep full character coverage');
    }
  }
  for (const file of ['contact/index.html','story/index.html','work/index.html','services/index.html']) {
    assert.match(html(file), /<script [^>]*src="\/assets\/index-/, file);
  }
  const bytes = ['hanken','fraunces'].reduce((sum,name)=>sum+statSync('dist/fonts/'+name+'-core.woff2').size,0);
  assert.ok(bytes < 74000);
});

test('the live scene stays small and out of the startup bundle', () => {
  const page = html('index.html');
  const assets = readdirSync('dist/assets');
  for (const prefix of ['scene.worker-', 'ChromeFlow-']) {
    const script = assets.find(name => name.startsWith(prefix) && name.endsWith('.js'));
    assert.ok(script, prefix);
    assert.ok(!page.includes(script));
    assert.ok(gzipSync(readFileSync(join('dist/assets', script))).length < 45000);
  }
  assert.match(page, /worker-src 'self';/);
  assert.match(page, /imagesrcset="[^"]*iris-480\.webp 480w[^"]*iris-800\.webp 800w/);
  assert.ok(statSync('dist/projects/iris-800.webp').size < 90000);
  assert.ok(statSync('dist/projects/reel-thumb.webp').size < 15000);
  assert.ok(statSync('dist/studio-type.svg').size < 18000);
  assert.ok(statSync('dist/fonts/fraunces.woff2').size + statSync('dist/fonts/hanken.woff2').size < 110000);
});

test('KERBOLT ships a real project page and an optimized card image', () => {
  const page = html('work/kerbolt/index.html');
  assert.match(page, /<h1[^>]*>KERBOLT<\/h1>/);
  assert.match(page, /https:\/\/lovelace\.co\.in\/work\/kerbolt\//);
  assert.ok(statSync('dist/projects/cover-kerbolt.webp').size > 1000);
  assert.ok(statSync('dist/projects/tile-kerbolt-medium.webp').size < 100000);
});

test('client options stay out of public navigation and privacy notice is linked', () => {
  for (const path of ['index.html', 'work/index.html']) {
    const page = html(path);
    const main = page.split('<footer')[0];
    assert.doesNotMatch(main, /client-preview|film studio|film concepts|film portfolios|film-picture/i);
    assert.doesNotMatch(page, /href="\/client-preview\//);
    assert.match(page, /<footer[\s\S]*href="\/privacy\/"/);
    for (const id of ['purani-dhun','petvet','digithrive','misterlove']) assert.ok(main.includes('href="/work/' + id + '/"'));
  }
  assert.match(html('work/index.html'), /Studio studies[\s\S]*KERBOLT/);
  assert.doesNotMatch(html('index.html'), /href="\/work\/kerbolt\/"/);
});

test('MisterLove has its own project page, responsive artwork and share card', () => {
  const page = html('work/misterlove/index.html');
  assert.match(page, /href="https:\/\/misterlove\.in\/"/);
  assert.match(page, /share-misterlove\.jpg/);
  for (const file of ['misterlove-screen.webp','misterlove-mobile.webp','cover-misterlove.webp','misterlove-816.avif']) {
    assert.ok(page.includes('/projects/' + file), file);
    assert.ok(statSync('dist/projects/' + file).size > 1000);
  }
});

test('the homepage press marks are local images with labelled source links', () => {
  const section = [...elements(parse(html('index.html')))].find(n => attr(n,'id') === 'press');
  assert.ok(section);
  const links = [...elements(section)].filter(n => n.tagName === 'a');
  assert.ok(links.length > 0);
  assert.equal(new Set(links.map(n => attr(n,'href'))).size, links.length);
  for (const link of links) {
    const href = attr(link,'href');
    assert.equal(new URL(href).protocol, 'https:');
    const img = [...elements(link)].find(n => n.tagName === 'img');
    assert.ok(attr(img,'alt'), href);
    const path = attr(img,'src');
    assert.match(path, /^\/press\/[a-z-]+\.png$/, href);
    assert.ok(statSync('dist' + path).size > 0, href);
  }
});

test('Purani Dhun shows the current tape player in the gallery, notes and project', () => {
  const project = html('work/purani-dhun/index.html');
  assert.match(project, /tape-screen\.webp/);
  assert.match(project, /tape-mobile\.webp/);
  assert.match(project, /share-purani-dhun\.jpg/);
  for (const path of ['index.html','work/index.html','work/purani-dhun/index.html','notes/index.html','notes/a-pattern-for-every-record/index.html']) {
    assert.match(html(path), /cover-tape/);
    assert.doesNotMatch(html(path), /rangoli|cover-sleeve|tile-sleeve|purani-screen|369 records/i);
  }
});

test('the studio timeline and its chapter links are available before JavaScript', () => {
  const home = html('index.html');
  const story = html('story/index.html');
  assert.match(home,/id="story"/);
  assert.match(home,/href="\/story\/"/);
  for (const id of ['first-page','college','mohali','today']) {
    assert.ok(home.includes('id="intro-' + id + '"'));
    assert.ok(story.includes('id="' + id + '"'));
    assert.ok(story.includes('href="#' + id + '"'));
  }
});

test('Petvet artwork and bilingual project screenshots are consistent throughout the studio', () => {
  for (const page of ['index.html','work/index.html','notes/index.html','work/petvet/index.html','services/index.html']) {
    assert.match(html(page),/cover-courtyard/);
    assert.doesNotMatch(html(page),/a blue bird|petvet-screen\.webp/i);
  }
  const project = html('work/petvet/index.html');
  assert.match(project,/Maithili/);
  assert.match(project,/courtyard-mobile\.webp/);
  assert.match(project,/courtyard-screen\.webp/);
});

test('the legacy Start Here alias works without scripts and has one non-indexable inventory entry',()=>{
  const alias=html('start-here/index.html'),nodes=[...elements(parse(alias))];
  assert.equal(html('start-here.html'),alias);
  assert.equal(attr(nodes.find(n=>attr(n,'http-equiv')==='refresh'),'content'),'0; url=/about/');
  assert.equal(attr(nodes.find(n=>attr(n,'rel')==='canonical'),'href'),canonicalForPath('/about/'));
  assert.match(attr(nodes.find(n=>attr(n,'name')==='robots'),'content'),/\bnoindex\b/);
  assert.ok(nodes.some(n=>n.tagName==='a'&&attr(n,'href')==='/about/'));
  assert.ok(!nodes.some(n=>n.tagName==='script'));
  assert.ok(!html('sitemap.xml').includes('start-here'));
  const {pages}=JSON.parse(readFileSync('admin-service/functions/inventory.json','utf8'));
  assert.deepEqual(pages.filter(p=>p.path.replace(/\/$/,'')==='/start-here'),
    [{path:'/start-here',label:'Start here',group:'System',redirect:'/about/',parent:null}]);
});

test('new service and privacy routes are complete public pages, with honest structured data', () => {
  const paths=['web-design-mohali','branding','3d-websites','shopify','product-launches','art-direction','product-finders'];
  for(const p of paths){
    const path='/services/'+p+'/';
    const page=html('services/'+p+'/index.html');
    assert.ok(html('services/index.html').includes('href="'+path+'"'));
    assert.ok(html('index.html').includes('href="'+path+'"'));
    assert.ok(page.includes('href="/contact/"'));
    const json=JSON.parse(page.match(/<script id="seo-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const current=json['@graph'].find(node=>node['@type']==='WebPage');
    assert.equal(current.mainEntity['@type'],'Service');
    assert.ok(json['@graph'].some(node=>node['@type']==='LocalBusiness'));
    assert.ok(statSync('dist/share/share-'+p+'.jpg').size>1000);
    assert.equal((page.match(/<summary>/g)||[]).length,5);
  }
  const privacy=html('privacy/index.html');
  assert.match(privacy,/project enquiries/i);
  assert.match(privacy,/GitHub Pages/);
  assert.match(privacy,/Netlify/);
  assert.match(privacy,/correction and deletion requests/i);
  const contact=html('contact/index.html');
  assert.match(contact,/<noscript>[\s\S]*mailto:ceo@lovelace.co.in[\s\S]*<\/noscript>/);
  assert.match(contact,/budget-suggestions/);
  assert.match(contact,/href="\/privacy\/"/);
  assert.doesNotMatch(html('about/index.html'),/30 crore|estimated net worth/i);
});

test('indexable links use canonical trailing slashes, and preview routes are kept unlisted',()=>{
  for(const {path} of SEO_ROUTES){
    const page=html(join(path.slice(1),'index.html'));
    const raw=[...elements(parse(page))].filter(n=>n.tagName==='a').map(n=>attr(n,'href')||'');
    for(const href of raw.filter(s=>/^\/[a-z0-9/-]+(?:[?#]|$)/.test(s))){
      const base=href.split(/[?#]/)[0];
      assert.ok(base.endsWith('/'),path+': '+href);
      assert.doesNotMatch(base,/^\/client-preview\//);
    }
  }
  assert.doesNotMatch(html('sitemap.xml'),/client-preview/);
  assert.match(html('client-preview/film-portfolios/index.html'),/noindex/);
});

test('studio photographs render responsively on the founder and process pages',()=>{
  const sections = {
    'index.html': ['portrait'],
    'about/index.html': ['listening', 'portrait', 'briefing', 'board-notes', 'proofs'],
    'method/index.html': ['team'],
    'story/index.html': ['team'],
  };
  for (const [file, shots] of Object.entries(sections)) {
    const images = [...elements(parse(html(file)))].filter(n => n.tagName === 'img');
    for (const shot of shots) {
      const src = '/media/studio-' + shot;
      const image = images.find(n => attr(n,'src') === src + '-480.webp');
      assert.ok(image, file + ' is missing ' + shot);
      for (const key of ['alt','width','height','sizes','srcset']) assert.ok(attr(image,key), shot + ' needs ' + key);
      const sources = attr(image,'srcset').split(', ');
      assert.ok(sources.length >= 3);
      assert.ok(sources.at(-1).endsWith(' ' + attr(image,'width') + 'w'));
      for (const item of sources) assert.ok(statSync('dist' + item.split(' ')[0]).size > 1000);
      assert.ok(statSync('dist' + attr(image,'src')).size < 35000);
    }
  }
});

test('the Studio gallery keeps all five earlier photos alongside the new work',()=>{
  const gallery = [...elements(parse(html('about/index.html')))].find(n=>attr(n,'id')==='studio-photos');
  assert.ok(gallery);
  const photos = [...elements(gallery)].filter(n=>n.tagName==='img');
  assert.equal(photos.length,8);
  const deferred = [...elements(gallery)].filter(n=>n.tagName==='source' && attr(n,'media')==='(scripting: enabled)');
  assert.equal(deferred.length, photos.length);
  for (const file of ['media/g-boardroom','media/g-desk','projects/studio-portrait','media/g-advisory','media/g-keynote']) {
    const photo = photos.find(n=>attr(n,'src')==='/'+file+'-480.webp');
    assert.ok(photo && attr(photo,'alt'), file);
    assert.equal(attr(photo,'loading'),'lazy');
    for(const source of attr(photo,'srcset').split(', ')) assert.ok(statSync('dist'+source.split(' ')[0]).size>1000);
  }
});

test('the About page exposes the Ada Lovelace origin in static content and metadata', () => {
  const page = html('about/index.html');
  assert.match(page, /<title>[^<]*Ada Lovelace[^<]*<\/title>/);
  assert.match(page, /<meta name="description" content="[^"]*Ada Lovelace[^"]*ISOEH Kolkata/);
  assert.match(page, /id="why-lovelace"[\s\S]*ISOEH[\s\S]*Ada Lovelace Day/);
  const data = [...elements(parse(page))].find(n => attr(n,'id') === 'seo-structured-data');
  const about = JSON.parse(data.childNodes[0].value)['@graph'].find(n => n['@type'] === 'AboutPage');
  assert.ok(about.mentions.some(n => n.name === 'Ada Lovelace'));
  assert.ok(about.mentions.some(n => n.name === 'Ada Lovelace Day'));
});

test('below-the-fold press and Editions artwork has static no-script fallbacks', () => {
  const home=html('index.html');
  assert.equal((home.match(/data-ribbon-placeholder=/g)||[]).length,11);
  assert.match(home,/media="\(scripting: enabled\)"/);
  assert.match(home,/\/press\/ribbon-1680\.avif/);
  const work=html('work/index.html');
  assert.match(work,/data-assets-pending=""/);
  assert.match(work,/\/editions\/exhibit\.css/);
  for (const slug of ['varro','nayira','lehra']) assert.match(work,new RegExp('/editions/'+slug+'/'));
});
