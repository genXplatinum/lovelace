import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { filmSharing } from '../scripts/film-sharing.mjs';
import { buildInventory } from '../scripts/portal-map.mjs';

const origin = 'https://example.test';
test('the real preview processor and inventory follow additions and removals without editing a manifest', t => {
  const root = mkdtempSync(join(tmpdir(), 'lovelace-review-routes-'));
  t.after(() => rmSync(root, {recursive:true, force:true}));
  const preview = join(root, 'client-preview');
  const put = (file, text) => {
    const path = join(preview, file);
    mkdirSync(dirname(path), {recursive:true});
    writeFileSync(path, text);
  };
  const get = file => readFileSync(join(preview, file), 'utf8');
  const document = '<!doctype html><html><head><title>A &amp; B</title></head><body></body></html>';
  // A site need not have any preview folders, let alone every historical one.
  assert.doesNotThrow(() => filmSharing(root, origin));
  for (const id of ['portfolio-0','portfolio-1','portfolio-2','portfolio-3','portfolio-4','portfolio-5','portfolio-6','directions','blue-grid'])
    put('share/' + id + '.jpg', 'fixture');
  const covers = {
    'film-portfolios/index.html':'portfolio-0',
    'film-portfolios/lovelace.html':'portfolio-1',
    'film-portfolios/lace-and-light-about.html':'portfolio-2',
    'film-portfolios/misterlove.html':'portfolio-3',
    'film-portfolios/misterlove-services.html':'portfolio-3',
    'film-portfolios/laceframe.html':'portfolio-4',
    'directors-cut/index.html':'portfolio-5', 'lovelight/index.html':'portfolio-6', 'lovelight/work.html':'portfolio-6',
    'film-studio/index.html':'directions', 'film-studio/blue-grid.html':'blue-grid',
  };
  for (const route of Object.keys(covers)) put(route, document);
  filmSharing(root, origin);
  for (const [route, id] of Object.entries(covers)) {
    assert.ok(get(route).includes('property="og:image" content="' + origin + '/client-preview/share/' + id + '.jpg"'), route);
    assert.ok(get(route).includes('name="robots" content="noindex,nofollow"'), route);
    assert.ok(get(route).includes('property="og:title" content="A &amp; B"'), route);
  }
  const pages = () => new Map(buildInventory(root).pages.map(page => [page.path, page]));
  assert.equal(pages().get('/client-preview/lovelight/work.html').parent, '/client-preview/lovelight/');
  assert.equal(pages().get('/client-preview/film-portfolios/misterlove-services.html').parent, '/client-preview/film-portfolios/misterlove.html');

  unlinkSync(join(preview, 'film-portfolios/index.html'));
  rmSync(join(preview, 'directors-cut'), {recursive:true});
  put('film-portfolios/new-concept.html', document);
  put('film-studio/future.html', '<!doctype html><html><body>Untitled review</body></html>');
  put('new-client/nested/draft.html', '<!doctype html><html><head><title>New draft</title>' +
    '<meta content="index,follow,noarchive" name="robots"><meta name="googlebot" content="index,follow">' +
    '<meta content="/custom.jpg" property="og:image"></head><body>Review</body></html>');
  filmSharing(root, origin);
  const actual = pages();
  for (const route of ['/client-preview/film-portfolios/', '/client-preview/directors-cut/']) assert.ok(!actual.has(route), route);
  assert.equal(actual.get('/client-preview/lovelight/').parent, null);
  for (const route of ['film-portfolios/new-concept.html','film-studio/future.html','new-client/nested/draft.html']) {
    assert.equal(actual.get('/client-preview/' + route).group, 'Client previews');
    assert.match(get(route), /<meta name="robots" content="noindex,nofollow/);
  }
  assert.match(get('film-portfolios/new-concept.html'), /property="og:image" content="https:\/\/example.test\/share\/share-studio.jpg"/);
  assert.match(get('film-studio/future.html'), /<html><head>[\s\S]+<\/head><body>Untitled review/);
  const custom = get('new-client/nested/draft.html');
  assert.match(custom, /name="robots" content="noindex,nofollow,noarchive"/);
  assert.match(custom, /name="googlebot" content="noindex,nofollow"/);
  assert.match(custom, /content="\/custom.jpg" property="og:image"/);
  assert.doesNotMatch(custom, /share-studio\.jpg/);
});
