import {existsSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {parse,serialize,tag,attr,match,remove,add,txt,policyInsertionPoint} from './html-tree.mjs';
import {securePreviewDocument} from './security.mjs';
const portfolios=['index','lovelace','lace-and-light','misterlove','laceframe'];
function* htmlFiles(dir,prefix=''){
  for(const e of readdirSync(dir,{withFileTypes:true})){
    const file=prefix+e.name;
    if(e.isDirectory())yield* htmlFiles(join(dir,e.name),file+'/');
    else if(e.isFile()&&file.endsWith('.html'))yield file;
  }
}
function coverFor(root,file){
  const [folder,name,extra]=file.split('/');
  if(!name||extra)return null;
  const slug=name.slice(0,-5);
  let id;
  if(folder==='directors-cut')id='portfolio-5';
  if(folder==='lovelight')id='portfolio-6';
  if(folder==='film-studio')id=slug==='index'?'directions':slug;
  if(folder==='film-portfolios'){
    const index=portfolios.indexOf(slug.replace(/-(about|services|work)$/,''));
    if(index!==-1)id='portfolio-'+index;
  }
  return id&&existsSync(join(root,'share',id+'.jpg'))?id:null;
}
// Metadata is emitted using parsed elements and HTML serialization, not
// regex-based filtering or interpolated markup.
export function filmSharing(dist,origin){
  const root=join(dist,'client-preview');
  if(!existsSync(root))return;
  for(const file of htmlFiles(root)){
    const filename=join(root,file),document=parse(readFileSync(filename,'utf8')),head=tag(document,'head');
    const meta=head.childNodes.filter(el=>el.tagName==='meta');
    const key=el=>(attr(el,'property')||attr(el,'name')||'').toLowerCase();
    const id=coverFor(root,file),image=origin+(id?'/client-preview/share/'+id+'.jpg':'/share/share-studio.jpg');
    const url=origin+'/client-preview/'+file.split('/').map(encodeURIComponent).join('/').replace(/(^|\/)index\.html$/,'$1');
    const title=txt(tag(head,'title')).trim()||'Lovelace Design Studio preview';
    const description=attr(meta.find(el=>key(el)==='description'),'content');
    const customCard=!id&&meta.some(el=>['og:image','twitter:image'].includes(key(el))&&attr(el,'content'));
    const robots=[];
    for(const el of meta){
      const name=key(el);
      if(['robots','googlebot','bingbot'].includes(name)){
        const extra=(attr(el,'content')||'').split(',').map(s=>s.trim()).filter(s=>s&&!/^(?:all|index|follow|noindex|nofollow)$/i.test(s));
        robots.push([name,['noindex','nofollow',...extra].join(',')]);remove(el);
      }else if(!customCard&&/^(?:og:|twitter:)/.test(name))remove(el);
    }
    if(!robots.some(([name])=>name==='robots'))robots.push(['robots','noindex,nofollow']);
    const before=policyInsertionPoint(head);
    for(const [name,content] of robots)add(head,'meta',{name,content},before);
    if(!customCard){
      const gallery=id==='portfolio-0';
      const text=gallery?'Open the film studio websites, choose a favourite and leave a note for Lovelace Design Studio.':
        description||(id?'A film studio website concept by Lovelace Design Studio.':'A design preview by Lovelace Design Studio.');
      const alt=gallery?'Film portfolio designs by Lovelace Design Studio.':(id?'Film studio design preview for '+title:'Lovelace Design Studio.');
      const fields={
        'og:type':'website','og:site_name':'Lovelace Design Studio','og:url':url,'og:title':title,'og:description':text,
        'og:image':image,'og:image:secure_url':image,'og:image:type':'image/jpeg','og:image:width':'1200',
        'og:image:height':'630','og:image:alt':alt,'twitter:card':'summary_large_image','twitter:title':title,
        'twitter:description':text,'twitter:image':image,'twitter:image:alt':alt,
      };
      for(const [name,content]of Object.entries(fields))add(head,'meta',{[name.startsWith('og:')?'property':'name']:name,content},before);
    }
    const links=head.childNodes.filter(el=>el.tagName==='link');
    if(!links.some(el=>match(el,'rel','icon')))add(head,'link',{rel:'icon',type:'image/svg+xml',href:'/favicon.svg'},before);
    if(!links.some(el=>match(el,'rel','apple-touch-icon')))add(head,'link',{rel:'apple-touch-icon',href:'/apple-touch-icon.png'},before);
    securePreviewDocument(document);
    writeFileSync(filename,serialize(document));
  }
}
