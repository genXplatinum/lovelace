// Runs automatically after `npm run build`.
// Emits a crawlable HTML entry for every public route and a noindex 404 fallback.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import {
  DEFAULT_SOCIAL_IMAGE,
  NOT_FOUND_SEO,
  SEO_ROUTES,
  SITE_NAME,
  canonicalForPath,
  structuredDataForPath,
} from '../src/data/seo.js';

const DIST_DIR = 'dist';
const HEAD_PATTERN = /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/;
const ROOT_PATTERN = /<div id="root"><\/div>/;
const template = readFileSync(join(DIST_DIR, 'index.html'), 'utf8');

const fallbackCss = template.match(/<style id="seo-fallback-styles">([\s\S]+?)<\/style>/)?.[1];
if (!fallbackCss) throw new Error('Missing fallback stylesheet.');
const hash = createHash('sha256').update(fallbackCss.replace(/\r\n?/g, '\n')).digest('base64');
const policy = [
  "default-src 'none'", "script-src 'self'", "style-src 'self' 'sha256-" + hash + "'",
  "img-src 'self' data:", "media-src 'self'", "font-src 'self'", "connect-src 'self'",
  "object-src 'none'", "base-uri 'none'", "form-action 'none'",
].join('; ');
const securityMeta = '<meta http-equiv="Content-Security-Policy" content="' + policy + '" />\n' +
  '    <meta name="referrer" content="strict-origin-when-cross-origin" />';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderHead(page) {
  const canonical = page.noindex
    ? 'https://lovelace.co.in/404.html'
    : canonicalForPath(page.path);
  const robots = page.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const jsonLd = JSON.stringify(structuredDataForPath(page.path), null, 2)
    .replaceAll('<', '\\u003c');

  return `<!-- SEO:START -->
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="author" content="Lovepreet Singh" />
    <meta name="robots" content="${robots}" />
    <meta name="googlebot" content="${robots}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${escapeHtml(page.ogTitle)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:type" content="${page.type}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${DEFAULT_SOCIAL_IMAGE}" />
    <meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.ogTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${DEFAULT_SOCIAL_IMAGE}" />
    <meta name="twitter:image:alt" content="${escapeHtml(page.imageAlt)}" />
    <script id="seo-structured-data" type="application/ld+json">
${jsonLd}
    </script>
    <!-- SEO:END -->`;
}

function renderFallback(page) {
  const links = page.fallback.links
    .map(({ label, href }) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`)
    .join('');
  const highlights = page.fallback.highlights
    .map(
      ({ heading, text }) => `<article>
          <h2>${escapeHtml(heading)}</h2>
          <p>${escapeHtml(text)}</p>
        </article>`,
    )
    .join('');

  return `<div class="seo-fallback"${page.path === '/' ? ' data-home' : ''}>
      <a class="seo-fallback__brand" href="/">${SITE_NAME}</a>
      <nav class="seo-fallback__nav" aria-label="Primary">${links}</nav>
      <main>
        <p class="seo-fallback__eyebrow">${escapeHtml(page.fallback.eyebrow)}</p>
        <h1>${escapeHtml(page.fallback.heading)}</h1>
        <p class="seo-fallback__intro">${escapeHtml(page.fallback.intro)}</p>
        ${highlights ? `<section class="seo-fallback__highlights">${highlights}</section>` : ''}
        <nav class="seo-fallback__links" aria-label="Continue browsing">${links}</nav>
      </main>
    </div>`;
}

function renderDocument(page) {
  if (!HEAD_PATTERN.test(template)) {
    throw new Error('SEO head markers were not found in the Vite output.');
  }
  if (!ROOT_PATTERN.test(template)) {
    throw new Error('The empty React root was not found in the Vite output.');
  }

  return template
    .replace('<!-- SECURITY:BUILD -->', securityMeta)
    .replace(HEAD_PATTERN, renderHead(page))
    .replace('<!-- HOME:PRELOAD -->', page.path === '/' ? '<link rel="preload" href="/projects/iris.webp" as="image" fetchpriority="high" />\n    <link rel="preload" href="/fonts/allison.woff2" as="font" type="font/woff2" crossorigin />' : '')
    .replace(ROOT_PATTERN, `<div id="root">${renderFallback(page)}</div>`);
}

function outputPathFor(page) {
  if (page.path === '/') return join(DIST_DIR, 'index.html');
  return join(DIST_DIR, page.path.replace(/^\//, ''), 'index.html');
}

for (const page of SEO_ROUTES) {
  const outputPath = outputPathFor(page);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, renderDocument(page));
}

writeFileSync(join(DIST_DIR, '404.html'), renderDocument(NOT_FOUND_SEO));
writeFileSync(join(DIST_DIR, '.nojekyll'), '');

const sitemapImages = {
  '/': [DEFAULT_SOCIAL_IMAGE, 'Lovelace web design and development studio'],
  '/about': ['https://lovelace.co.in/founder.jpg', 'Lovepreet Singh, founder of Lovelace'],
};
const urls = SEO_ROUTES.filter(page => !page.noindex).map(({ path }) => {
  const image = sitemapImages[path];
  const media = image ? '<image:image><image:loc>' + escapeHtml(image[0]) +
    '</image:loc><image:title>' + escapeHtml(image[1]) + '</image:title></image:image>' : '';
  return '  <url><loc>' + escapeHtml(canonicalForPath(path)) + '</loc>' + media + '</url>';
});
writeFileSync(join(DIST_DIR, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  urls.join('\n') + '\n</urlset>\n');


console.log(
  `postbuild: created ${SEO_ROUTES.length} crawlable route documents, 404.html and .nojekyll`,
);
