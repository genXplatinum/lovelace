import { buildEditions } from './build-editions.mjs';
import { writeInventory } from './portal-map.mjs';
import { writeBrandKit } from './brand-kit.mjs';
import { filmSharing } from './film-sharing.mjs';
import { analyticsFor, analyticsPolicy, analyticsLoader } from './analytics.mjs';
// Runs automatically after `npm run build`.
// Emits a crawlable HTML entry for every public route and a noindex 404 fallback.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { build } from 'vite';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { artwork } from '../src/data/sculpture.js';
import { dirname, join, resolve } from 'node:path';
import {
  DEFAULT_SOCIAL_IMAGE,
  NOT_FOUND_SEO,
  SEO_ROUTES,
  SITE_URL,
  canonicalForPath,
  structuredDataForPath,
} from '../src/data/seo.js';

const DIST_DIR = 'dist';
const HEAD_PATTERN = /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/;
const ROOT_PATTERN = /<div id="root"><\/div>/;
const template = readFileSync(join(DIST_DIR, 'index.html'), 'utf8');

// Reuse the real components at build time. The server bundle stays outside dist.
const outDir = resolve('node_modules/.lovelace-render');
await build({
  logLevel: 'error', publicDir: false,
  build: {
    ssr: 'scripts/prerender.jsx', outDir, copyPublicDir: false, emptyOutDir: true,
    rolldownOptions: { output: { entryFileNames: 'render.mjs', chunkFileNames: '[name]-[hash].mjs' } },
  },
});
const { renderRoute } = await import(pathToFileURL(join(outDir, 'render.mjs')).href);
// Pages with no React-only interactions can use the existing native controls.
// Keep the allowlist explicit so new interactive routes still hydrate by default.
const nativePages = new Set(['/', '/about', '/method', '/the-brief', '/privacy', '/notes']);
// Inline the small shared stylesheet on native pages. Keep CSP limited to this exact stylesheet.
const cssTag = /<link rel="stylesheet" crossorigin href="\/([^"]+)">/;
const css = readFileSync(join(DIST_DIR, template.match(cssTag)[1]), 'utf8').replace(/\r\n?/g, '\n');
const cssHash = createHash('sha256').update(css).digest('base64');
await build({
  logLevel: 'error', publicDir: false,
  build: {
    outDir: DIST_DIR, emptyOutDir: false, copyPublicDir: false,
    rolldownOptions: { input: { landing: 'src/landing.js' } },
  },
});
const homeScript = readdirSync(join(DIST_DIR, 'assets')).find(file => /^landing-.*\.js$/.test(file));
if (!homeScript) throw Error('Missing homepage controls');
const policy = [
  "default-src 'none'", "script-src 'self'", "script-src-attr 'none'", `style-src 'self' 'sha256-${cssHash}'`,
  "img-src 'self' data:", "media-src 'self'", "worker-src 'self'", "font-src 'self'",
  "connect-src 'self' https://lovelace-studio-admin.netlify.app",
  "manifest-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-src 'none'",
].join('; ');
const securityMeta = page => '<meta http-equiv="Content-Security-Policy" content="' + (analyticsFor(page) ? analyticsPolicy(policy) : policy) + '" />\n' +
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
    <meta property="og:image" content="${page.socialImage || DEFAULT_SOCIAL_IMAGE}" />
    <meta property="og:image:secure_url" content="${page.socialImage || DEFAULT_SOCIAL_IMAGE}" />
    <meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.ogTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="twitter:image" content="${page.socialImage || DEFAULT_SOCIAL_IMAGE}" />
    <meta name="twitter:image:alt" content="${escapeHtml(page.imageAlt)}" />
    <script id="seo-structured-data" type="application/ld+json">
${jsonLd}
    </script>
    <!-- SEO:END -->`;
}

const hero = artwork('iris');
const preload = '<link rel="preload" href="' + hero.src + '" as="image" imagesrcset="' + hero.srcSet +
  '" imagesizes="' + hero.sizes + '" fetchpriority="high" />\n    ' +
  '<link rel="preload" href="/studio-type.svg" as="image" fetchpriority="high" />';

async function renderDocument(page) {
  if (!HEAD_PATTERN.test(template)) {
    throw new Error('SEO head markers were not found in the Vite output.');
  }
  if (!ROOT_PATTERN.test(template)) {
    throw new Error('The empty React root was not found in the Vite output.');
  }

  let markup = await renderRoute(page.path === "/" ? "/" : page.path + "/");
  let document = template;
  let hints = '';
  if (nativePages.has(page.path)) {
    // Canonical directory links avoid an extra redirect when following a project.
    markup = markup.replace(/href="(\/[a-z0-9/-]*[a-z0-9])(#[^"]*)?"/g, 'href="$1/$2"');
    document = template.replace(cssTag, () => '<style>' + css + '</style>')
      .replace(/src="\/assets\/index-[^"]+\.js"/, 'src="/assets/' + homeScript + '"');
    // Move React's image hints ahead of the inline style. Don't request a WebP
    // fallback for the AVIF portfolio cover, or preload the same image twice.
    markup = markup.replace(/<link rel="preload" as="image" [^>]*\/>/g, tag => {
      if (page.path !== '/' || tag.includes('reel-thumb')) hints += tag + '\n    ';
      return '';
    });
    if (page.path === '/') hints = preload + '\n    ' + hints;
    hints += '<link rel="modulepreload" href="/assets/' + homeScript + '" crossorigin />';
  }
  return document
    .replace('<!-- SECURITY:BUILD -->', securityMeta(page))
    .replace('</body>', () => analyticsFor(page) ? '<script id="studio-analytics">' + analyticsLoader + '</script>\n  </body>' : '</body>')
    .replace(HEAD_PATTERN, renderHead(page))
    .replace('<!-- HOME:PRELOAD -->', () => hints)
    .replace(ROOT_PATTERN, () => `<div id="root">${markup}</div>`);
}

function outputPathFor(page) {
  if (page.path === '/') return join(DIST_DIR, 'index.html');
  return join(DIST_DIR, page.path.replace(/^\//, ''), 'index.html');
}

for (const page of SEO_ROUTES) {
  const outputPath = outputPathFor(page);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, await renderDocument(page));
}

// Pages resolves directory indexes; Vite's extensionless fallback looks for a
// sibling .html. Use one source for both without a server redirect rule.
copyFileSync(join(DIST_DIR, 'start-here', 'index.html'), join(DIST_DIR, 'start-here.html'));
writeFileSync(join(DIST_DIR, '404.html'), await renderDocument(NOT_FOUND_SEO));
writeFileSync(join(DIST_DIR, '.nojekyll'), '');
filmSharing(DIST_DIR, SITE_URL);

// This release materially changes every public page's navigation/footer and schema.
const lastPublicUpdate = '2026-12-29';
const urls = SEO_ROUTES.filter(page => !page.noindex).map(({ path, socialImage }) => {
  const media = '<image:image><image:loc>' + escapeHtml(socialImage) + '</image:loc></image:image>';
  return '  <url><loc>' + escapeHtml(canonicalForPath(path)) + '</loc><lastmod>' + lastPublicUpdate + '</lastmod>' + media + '</url>';
});
writeFileSync(join(DIST_DIR, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  urls.join('\n') + '\n</urlset>\n');


console.log(
  `postbuild: created ${SEO_ROUTES.length} crawlable route documents, 404.html and .nojekyll`,
);
await buildEditions();
writeBrandKit();
writeInventory();
