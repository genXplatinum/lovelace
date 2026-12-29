import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// These are unlisted review links. Keep them out of search and the public sitemap.
// A concept's subpages share its cover while retaining the page title and URL.
export function filmSharing(dist, origin) {
  const root = join(dist, 'client-preview');
  const names = ['index','lovelace','lace-and-light','misterlove','laceframe'];
  for (const folder of ['film-portfolios','directors-cut','lovelight','film-studio']) {
    for (const file of readdirSync(join(root,folder)).filter(name => name.endsWith('.html'))) {
      const filename = join(root,folder,file);
      const input = readFileSync(filename,'utf8');
      const slug = file.slice(0,-5);
      const project = slug.replace(/-(about|services|work)$/,'');
      const id = folder==='film-studio' ? (slug==='index' ? 'directions' : slug)
        : 'portfolio-' + (folder==='lovelight' ? 6 : folder==='directors-cut' ? 5 : names.indexOf(project));
      if (!existsSync(join(root,'share',id+'.jpg'))) throw Error('Missing link preview for '+filename);
      const url = origin+'/client-preview/'+folder+'/'+(slug==='index'?'':file);
      const image = origin+'/client-preview/share/'+id+'.jpg';
      const title = input.match(/<title>(.*?)<\/title>/i)[1].replaceAll('"','&quot;');
      const gallery = id==='portfolio-0';
      const text = gallery ? 'Open all six film studio websites, choose a favourite and leave a note for Lovelace Design Studio.'
        : input.match(/<meta name="description" content="([^"]+)"/i)?.[1] || 'A film studio website concept by Lovelace Design Studio.';
      const alt = gallery ? 'All six film portfolio designs by Lovelace Design Studio.' : 'Film studio design preview for '+title;
      const assets = input.includes('rel="icon"') ? '' : '<link rel="icon" type="image/svg+xml" href="/favicon.svg">';
      const fields = {
        'og:type':'website', 'og:site_name':'Lovelace Design Studio', 'og:url':url, 'og:title':title, 'og:description':text,
        'og:image':image, 'og:image:secure_url':image, 'og:image:type':'image/jpeg', 'og:image:width':'1200',
        'og:image:height':'630', 'og:image:alt':alt, 'twitter:card':'summary_large_image', 'twitter:title':title,
        'twitter:description':text, 'twitter:image':image, 'twitter:image:alt':alt,
      };
      const tags = Object.entries(fields).map(([key,value]) =>
        '<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+value+'">').join('\n');
      const html = input.replace(/<meta (?:property|name)="(?:og:|twitter:)[^>]*>/gi,'')
        .replace('</title>',()=>'</title>\n'+assets+'<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'+tags+'\n');
      if (!html.includes('noindex') || !html.includes(image)) throw Error('Check preview metadata for '+filename);
      writeFileSync(filename,html);
    }
  }
}
