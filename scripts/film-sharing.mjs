import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const portfolios = ['index', 'lovelace', 'lace-and-light', 'misterlove', 'laceframe'];
const metaTag = /<!--[\s\S]*?-->|<(script|style|template|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>|<meta\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
const escapeAttr = value => String(value).replace(/&(?!(?:[a-z][\w.-]*|#\d+|#x[\da-f]+);)/gi, '&amp;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function attributes(tag) {
  const result = Object.create(null);
  for (const [, key, double, single, bare] of tag.matchAll(/\s+([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+))/g))
    result[key.toLowerCase()] = double ?? single ?? bare;
  return result;
}

function* htmlFiles(dir, prefix = '') {
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const file = prefix + entry.name;
    if (entry.isDirectory()) yield* htmlFiles(join(dir, entry.name), file + '/');
    else if (entry.isFile() && file.endsWith('.html')) yield file;
  }
}

function coverFor(root, file) {
  const [folder, name, extra] = file.split('/');
  if (!name || extra) return null;
  const slug = name.slice(0, -5);
  let id;
  if (folder === 'directors-cut') id = 'portfolio-5';
  if (folder === 'lovelight') id = 'portfolio-6';
  if (folder === 'film-studio') id = slug === 'index' ? 'directions' : slug;
  if (folder === 'film-portfolios') {
    const index = portfolios.indexOf(slug.replace(/-(about|services|work)$/, ''));
    if (index !== -1) id = 'portfolio-' + index;
  }
  return id && existsSync(join(root, 'share', id + '.jpg')) ? id : null;
}

// Review links remain unlisted. Do not require an old folder or a hand-authored
// cover for a new route. Unknown designs keep their own card, or use the studio card.
export function filmSharing(dist, origin) {
  const root = join(dist, 'client-preview');
  if (!existsSync(root)) return;
  for (const file of htmlFiles(root)) {
    const filename = join(root, file);
    let html = readFileSync(filename, 'utf8');
    const id = coverFor(root, file);
    const image = origin + (id ? '/client-preview/share/' + id + '.jpg' : '/share/share-studio.jpg');
    const url = origin + '/client-preview/' + file.split('/').map(encodeURIComponent).join('/').replace(/(^|\/)index\.html$/, '$1');
    const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i)?.[1].trim() || 'Lovelace Design Studio preview';
    if (!/<head\b[^>]*>/i.test(html)) html = html.replace(/^(\s*(?:<!doctype\b[^>]*>\s*)?(?:<html\b[^>]*>\s*)?)/i, '$1<head></head>');
    html = html.replace(/(<head\b[^>]*>)([\s\S]*?)(?=<\/head\s*>|<body\b|$)/i, (_, open, head) => {
      const tags = Array.from(head.matchAll(metaTag), m => m[0]).filter(tag => /^<meta\b/i.test(tag)).map(attributes);
      const key = attrs => (attrs.property || attrs.name || '').toLowerCase();
      const customCard = !id && tags.some(attrs => ['og:image', 'twitter:image'].includes(key(attrs)) && attrs.content);
      let robots = false;
      head = head.replace(metaTag, tag => {
        if (!/^<meta\b/i.test(tag)) return tag;
        const attrs = attributes(tag), name = key(attrs);
        if (['robots', 'googlebot', 'bingbot'].includes(name)) {
          if (name === 'robots') robots = true;
          const extra = (attrs.content || '').split(',').map(s => s.trim())
            .filter(s => s && !/^(?:all|index|follow|noindex|nofollow)$/i.test(s));
          return '<meta name="' + name + '" content="' + escapeAttr(['noindex', 'nofollow', ...extra].join(',')) + '">';
        }
        return !customCard && /^(?:og:|twitter:)/.test(name) ? '' : tag;
      });
      const add = [];
      if (!robots) add.push('<meta name="robots" content="noindex,nofollow">');
      if (!customCard) {
        const gallery = id === 'portfolio-0';
        const description = gallery ? 'Open the film studio websites, choose a favourite and leave a note for Lovelace Design Studio.'
          : tags.find(a => key(a) === 'description')?.content || (id ? 'A film studio website concept by Lovelace Design Studio.' : 'A private design preview by Lovelace Design Studio.');
        const alt = gallery ? 'Film portfolio designs by Lovelace Design Studio.' : (id ? 'Film studio design preview for ' + title : 'Lovelace Design Studio.');
        const fields = {
          'og:type':'website', 'og:site_name':'Lovelace Design Studio', 'og:url':url, 'og:title':title, 'og:description':description,
          'og:image':image, 'og:image:secure_url':image, 'og:image:type':'image/jpeg', 'og:image:width':'1200',
          'og:image:height':'630', 'og:image:alt':alt, 'twitter:card':'summary_large_image', 'twitter:title':title,
          'twitter:description':description, 'twitter:image':image, 'twitter:image:alt':alt,
        };
        for (const [name, value] of Object.entries(fields))
          add.push('<meta ' + (name.startsWith('og:') ? 'property' : 'name') + '="' + name + '" content="' + escapeAttr(value) + '">');
      }
      if (!/<link\b[^>]*\brel\s*=\s*["']icon["']/i.test(head)) add.push('<link rel="icon" type="image/svg+xml" href="/favicon.svg">');
      if (!/<link\b[^>]*\brel\s*=\s*["']apple-touch-icon["']/i.test(head)) add.push('<link rel="apple-touch-icon" href="/apple-touch-icon.png">');
      // Keep charset first and social/head policy tags ahead of large inline styles.
      const charset = head.match(/<meta\b[^>]*\bcharset\s*=[^>]*>/i);
      const at = charset ? charset.index + charset[0].length : 0;
      return open + head.slice(0, at) + '\n' + add.join('\n') + '\n' + head.slice(at);
    });
    writeFileSync(filename, html);
  }
}
