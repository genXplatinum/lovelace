import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { serviceDetails } from '../src/data/service-details.js';
import { notes } from '../src/data/edition.js';

const main = route => readFileSync(join('dist', route, 'index.html'), 'utf8').match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];

test('each service in the index has a visible example when opened and a matching detail route', () => {
  const index = main('services');
  const rows = [...index.matchAll(/<details[^>]+id="([^"]+)"[^>]*>([\s\S]*?)<\/details>/g)];
  assert.equal(rows.length, serviceDetails.length);
  for (const service of serviceDetails) {
    const url = '/services/' + service.id + '/';
    const match = rows.find(([, , content]) => content.includes('href="' + url + '"'));
    assert.ok(match, url);
    const [, anchor, row] = match;
    assert.match(row, /<img [^>]+alt="[^"]+"/);
    const page = main(url);
    assert.ok(page.includes('href="/services/#' + anchor + '"'));
    assert.match(page.replaceAll('<!-- -->', ''), /<blockquote>[^<]+<\/blockquote>/);
    assert.match(page, /<details[^>]+name="scope"/);
  }
});

test('each studio note has a cover, an example and a route to the project', () => {
  const library = main('notes');
  for (const note of notes) {
    const url = '/notes/' + note.id + '/';
    assert.ok(library.includes('href="' + url + '"'));
    const article = main(url);
    assert.ok(article.includes('href="/work/' + note.project + '/"'));
    assert.ok((article.match(/<img /g) || []).length >= 2);
  }
});

test('shortcuts on the work and privacy pages point to sections present before hydration', () => {
  for (const [route, ids] of Object.entries({
    work: ['projects', 'studies', 'editions'],
    privacy: ['studio', 'enquiries', 'hosting', 'requests'],
  })) {
    const page = main(route);
    for (const id of ids) {
      assert.ok(page.includes('href="#' + id + '"'), id);
      assert.ok(page.includes('id="' + id + '"'), id);
    }
  }
});
