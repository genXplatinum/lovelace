import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, unlinkSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { buildInventory } from '../scripts/portal-map.mjs';

test('a changed build adds and removes every public or unlisted HTML page from the private inventory', () => {
  const root = mkdtempSync(join(tmpdir(), 'lovelace-inventory-'));
  try {
    const page = file => {
      const path = join(root, file);
      mkdirSync(dirname(path), {recursive:true});
      writeFileSync(path, '<title>Test route</title>');
    };
    page('index.html');
    page('fresh/index.html');
    page('fresh/subpage/index.html');
    page('client-preview/film-portfolios/index.html');
    page('client-preview/film-portfolios/new-concept.html');
    page('client-preview/directors-cut/index.html');
    assert.ok(buildInventory(root).pages.some(p => p.path === '/fresh/subpage/' && p.parent === '/fresh/'));
    assert.ok(buildInventory(root).pages.some(p => p.path === '/client-preview/film-portfolios/new-concept.html'));
    unlinkSync(join(root,'fresh/subpage/index.html'));
    unlinkSync(join(root,'client-preview/film-portfolios/index.html'));
    page('fresh/another/index.html');
    const after = buildInventory(root).pages;
    assert.ok(!after.some(p => p.path === '/fresh/subpage/'));
    assert.ok(!after.some(p => p.path === '/client-preview/film-portfolios/'));
    assert.ok(after.some(p => p.path === '/fresh/another/' && p.parent === '/fresh/'));
    assert.ok(after.some(p => p.path === '/client-preview/directors-cut/' && !p.parent));
  } finally {
    rmSync(root,{recursive:true,force:true});
  }
});
