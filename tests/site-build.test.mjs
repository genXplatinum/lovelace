import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { canonicalForPath, SEO_ROUTES } from '../src/data/seo.js';

const html = (path) => readFileSync(join('dist', path), 'utf8');

test('each indexable route has static content, one canonical, and a sitemap entry', () => {
  const sitemap = html('sitemap.xml');
  const canonicalUrls = new Set(SEO_ROUTES.map(({ path }) => canonicalForPath(path)));
  assert.deepEqual(new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1])), canonicalUrls);
  for (const { path } of SEO_ROUTES) {
    const page = html(join(path.slice(1), 'index.html'));
    assert.equal(page.match(/rel="canonical"/g)?.length, 1, path);
    assert.ok(page.includes('href="' + canonicalForPath(path) + '"'), path);
    assert.equal(page.match(/<h1(?:\s|>)/g)?.length, 1, path);
    assert.match(page, /<main[^>]*>[\s\S]*<h1[^>]*>[^<]+[\s\S]*<\/h1>/);
    assert.match(page, /<footer class="footer"/);
    assert.doesNotMatch(page, /<script>| style="|<template data-msg=/, path);
  }
  assert.match(html('404.html'), /name="robots" content="noindex, nofollow"/);
});

test('static documents ship a restricted browser policy before asset tags', () => {
  for (const name of ['index.html', 'contact/index.html', '404.html']) {
    const page = html(name);
    const policy = page.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/);
    assert.ok(policy && policy.index < page.indexOf('<link'), name);
    for (const directive of ["script-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"]) {
      assert.ok(policy[1].split('; ').includes(directive), directive);
    }
    assert.match(page, /name="referrer" content="strict-origin-when-cross-origin"/);
  }
});

test('homepage startup JavaScript and 1x artwork stay within budget', () => {
  const page = html('index.html');
  const direct = Array.from(page.matchAll(/(?:<script[^>]+src=|<link[^>]+rel="modulepreload"[^>]+href=)"([^"]+\.js)"/g), m => m[1]);
  assert.ok(direct.length > 0);
  const scriptBytes = [...new Set(direct)].reduce((total, url) => total + gzipSync(readFileSync(join('dist', url.replace(/^\//, '')))).length, 0);
  assert.ok(scriptBytes <= 86500, 'startup gzip bytes: ' + scriptBytes);
  const hero = ['sleeve', 'field', 'cohort', 'disc', 'kerbolt', 'courtyard'];
  const artworkBytes = hero.reduce((total, id) => total + statSync(join('dist', 'projects', 'tile-' + id + '-compact.webp')).size, 0);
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
  assert.ok(statSync('dist/fonts/allison-studio.woff2').size < 8000);
});

test('KERBOLT ships a real project page and an optimized card image', () => {
  const page = html('work/kerbolt/index.html');
  assert.match(page, /<h1[^>]*>KERBOLT<\/h1>/);
  assert.match(page, /https:\/\/lovelace\.co\.in\/work\/kerbolt\//);
  assert.ok(statSync('dist/projects/cover-kerbolt.webp').size > 1000);
  assert.ok(statSync('dist/projects/tile-kerbolt-medium.webp').size < 100000);
});
