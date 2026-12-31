import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, globSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { createHash } from 'node:crypto';
import { parse, elements, attr } from '../scripts/html-tree.mjs';
import { SEO_ROUTES } from '../src/data/seo.js';
import { analyticsFor, analyticsLoader, beaconUrl, beaconIntegrity, beaconEndpoint, loaderIntegrity } from '../scripts/analytics.mjs';

function inspect(name) {
  const doc = parse(readFileSync(join('dist', name), 'utf8'));
  const nodes = [...elements(doc)];
  const csp = attr(nodes.find(e => attr(e,'http-equiv') === 'Content-Security-Policy'), 'content');
  const loader = nodes.find(e => attr(e,'id') === 'studio-analytics');
  return { csp, loader, nodes };
}

test('analytics is pinned and restricted to public studio documents', () => {
  let n = 0;
  for (const page of SEO_ROUTES) {
    const { csp, loader } = inspect(join(page.path.slice(1), 'index.html'));
    if (analyticsFor(page)) {
      n++;
      assert.equal(loader.childNodes[0].value, analyticsLoader, page.path);
      assert.equal('sha256-' + createHash('sha256').update(loader.childNodes[0].value).digest('base64'), loaderIntegrity);
      assert.ok(csp.split('; ').includes("script-src 'self' '" + loaderIntegrity + "' '" + beaconIntegrity + "'"));
      assert.ok(csp.split('; ').includes("connect-src 'self' https://lovelace-studio-admin.netlify.app " + beaconEndpoint));
      assert.doesNotMatch(csp, /script-src[^;]*(?:unsafe-inline|unsafe-eval|cloudflareinsights\.com)/);
    } else {
      assert.equal(loader, undefined, page.path);
      assert.doesNotMatch(csp || '', /cloudflareinsights|sha512-/);
    }
  }
  assert.ok(n > 20);
  for (const name of ['admin/index.html','contact/index.html','404.html','start-here/index.html', ...globSync('**/*.html',{cwd:'dist/client-preview'}).map(p=>join('client-preview',p)),...globSync('**/*.html',{cwd:'dist/editions'}).map(p=>join('editions',p))]) {
    const { csp, loader, nodes } = inspect(name);
    assert.equal(loader, undefined, name);
    assert.doesNotMatch(csp || '', /cloudflareinsights|sha512-/);
    assert.ok(!nodes.some(e=>e.tagName==='script'&&(attr(e,'src')||'').includes('cloudflareinsights')), name);
  }
});

function execute({origin='https://lovelace.co.in',search='',pathname='/',readyState='loading',existing=false}={}) {
  const appended=[],events=[],idle=[];
  const location={origin,search,pathname};
  const document={readyState,getElementById:()=>existing||appended.length,createElement:()=>({setAttribute(key,value){this[key]=value;}}),body:{append:s=>appended.push(s)}};
  const window={requestIdleCallback:fn=>idle.push(fn),addEventListener:(type,fn,options)=>events.push({type,fn,options})};
  runInNewContext(analyticsLoader,{location,document,window});
  return {appended,events,idle,location};
}
test('loader waits for load and idle, rejects preview, contact and query URLs, attaches SRI', () => {
  for(const opts of [{origin:'http://127.0.0.1:5530'},{origin:'https://www.lovelace.co.in'},{search:'?secret=not-collected'},{pathname:'/contact/'},{pathname:'/admin/'},{pathname:'/client-preview/test/'}]){
    const {events,idle,appended}=execute(opts);
    assert.equal(events.length+idle.length+appended.length,0);
  }
  const {events,idle,appended}=execute();
  assert.equal(events.length,1);assert.equal(events[0].type,'load');assert.equal(events[0].options.once,true);
  assert.equal(appended.length,0);events[0].fn();assert.equal(idle.length,1);assert.equal(appended.length,0);
  idle[0]();idle[0]();assert.equal(appended.length,1);
  const s=appended[0];assert.equal(s.src,beaconUrl);assert.equal(s.integrity,beaconIntegrity);
  assert.equal(s.type,'module');assert.equal(s.async,true);assert.equal(s.crossOrigin,'anonymous');assert.equal(s.referrerPolicy,'no-referrer');
  const config=JSON.parse(s['data-cf-beacon']);assert.match(config.token,/^[a-f0-9]{32}$/);assert.equal(config.spa,false);
  const deferred=execute({readyState:'complete'});deferred.location.pathname='/contact/';deferred.idle[0]();assert.equal(deferred.appended.length,0);
});
