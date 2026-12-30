import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { caseStudies, notes } from '../src/data/edition.js';
import { serviceMeta } from '../src/data/service-meta.js';

// Use every built HTML document. The XML sitemap intentionally excludes client previews.
export function buildInventory(root) {
  const labels = new Map([
    ['/editions/', 'Lovelace Editions'],
    ['/', 'Lovelace Design Studio'], ['/work/', 'Work'], ['/about/', 'Studio'],
    ['/services/', 'Services'], ['/notes/', 'Notes'], ['/the-brief/', 'The brief'],
    ['/method/', 'How we work'], ['/contact/', 'Contact'], ['/admin/', 'Studio admin'],
    ['/brand-kit/', 'Brand kit'], ['/privacy/', 'Privacy notice'],
    ...serviceMeta.map(service => ['/services/' + service.id + '/', service.name]), ['/404.html', 'Page not found'], ['/client-preview/film-studio/', 'Earlier film studies'],
    ['/client-preview/film-portfolios/', 'Film portfolios'],
    ...caseStudies.map(p => ['/work/' + p.id + '/', p.name]),
    ...notes.map(n => ['/notes/' + n.id + '/', n.title]),
  ]);
  const rows = [];
  function walk(dir = '') {
    for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
      const file = dir + entry.name;
      if (entry.isDirectory()) walk(file + '/');
      if (!entry.isFile() || !file.endsWith('.html')) continue;
      const path = '/' + file.replace(/(^|\/)index\.html$/, '$1');
      // Normalize this legacy inbound link once; a static file now powers its redirect.
      if (path === '/start-here.html') continue;
      if (path === '/start-here/') {
        rows.push({path:'/start-here',label:'Start here',group:'System',redirect:'/about/'});
        continue;
      }
      const html = readFileSync(join(root, file), 'utf8');
      const title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] || entry.name;
      const label = labels.get(path) || title.split(/\s+[|·—]\s+/)[0].replaceAll('&amp;', '&');
      const group = path.startsWith('/client-preview/') ? 'Client previews'
        : ['/404.html','/admin/','/brand-kit/'].includes(path) ? 'System' : 'Studio website';
      rows.push({ label, path, group });
    }
  }
  walk();
  // The gallery links to two additional folders. Four designs keep their subpages in one flat directory.
  const gallery = '/client-preview/film-portfolios/';
  for (const row of rows) {
    const { path, group } = row;
    const parent = rows.filter(p => p !== row && p.group === group && p.path.endsWith('/') && path.startsWith(p.path))
      .sort((a,b) => b.path.length - a.path.length)[0];
    row.parent = path === '/editions/' ? '/work/' : parent?.path || null;
    if ((path === '/client-preview/directors-cut/' || path === '/client-preview/lovelight/') && rows.some(candidate => candidate.path === gallery)) row.parent = gallery;
    if (path.startsWith(gallery) && /-(about|work|services)\.html$/.test(path)) {
      const concept = path.replace(/-(about|work|services)\.html$/, '.html');
      if (rows.some(candidate => candidate.path === concept)) row.parent = concept;
    }
  }
  if (rows.some(row => row.parent && !rows.some(p => p.path === row.parent))) throw Error('Missing page in studio tree');
  return { pages: rows };
}

export function writeInventory() {
  const result = buildInventory('dist');
  writeFileSync('admin-service/functions/inventory.json', JSON.stringify(result));
  console.log('Portal inventory:', result.pages.length, 'routes');
}
