import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { SITE_NAME, SITE_URL, SEO_ROUTES, canonicalForPath } from '../src/data/seo.js';

// Official public brand reference; derive live tokens and public page cards on every build.
const version='1.1.0';
const root=':root {'+readFileSync('src/index.css','utf8').split(':root {')[1].split('}')[0]+'}';
const fonts=readFileSync('src/fonts.css','utf8').trim();
const tokens=Object.fromEntries([...root.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([,k,v])=>[k,v.trim()]));
const url=p=>SITE_URL+p;
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const asset=(path,purpose,extra={})=>{
  if(!/^\/(?:share\/|icons\/|fonts\/|projects\/|favicon\.|logo\.png|og\.png|apple-touch-icon\.png|lovelace-wordmark\.svg|studio-type\.svg|site\.webmanifest)/.test(path)||path.includes('..')) throw Error('Unapproved asset: '+path);
  const file=join('public',path.slice(1));
  if(!existsSync(file)) throw Error('Missing brand asset: '+path);
  const bytes=readFileSync(file);
  return {url:url(path),purpose,...extra,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};
};
const palette=[
  ['ink','Ink','Main text and dark surfaces'],['paper','Paper','Default warm off-white canvas'],
  ['signal','Signal orange','Interaction accent and highlights; avoid small text on paper'],
  ['cobalt','Deep studio green','Secondary emphasis and button hover; token name is historical'],
  ['wash','Warm wash','Selection and softer accents'],['silver','Silver','Subtle metallic accent'],
  ['muted','Muted ink','Secondary copy on paper'],['line','Rule','Thin separators']
].map(([key,name,role])=>({token:'--'+key,name,hex:tokens[key],role}));
const mark=readFileSync('public/icons/mark.svg','utf8').match(/stroke="(#[0-9a-f]{6})"/i)?.[1];
if(!mark) throw Error('Mark colour missing');
palette.push({token:null,name:'Mark orange',hex:mark,role:'Official three-loop vector mark; use original artwork'});
function luminance(hex){const c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function ratio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
const contrast=[
 ['Ink on paper',tokens.ink,tokens.paper],['Muted on paper',tokens.muted,tokens.paper],['Paper on ink',tokens.paper,tokens.ink],
 ['Paper on deep green',tokens.paper,tokens.cobalt],['Signal on paper',tokens.signal,tokens.paper],['Ink on signal',tokens.ink,tokens.signal]
].map(([name,foreground,background])=>({name,foreground,background,ratio:Math.round(ratio(foreground,background)*100)/100,normalTextAA:ratio(foreground,background)>=4.5,largeTextAA:ratio(foreground,background)>=3}));
const marks=[
 asset('/icons/mark.svg','Primary three-loop SVG mark'),asset('/favicon.svg','Small-size favicon SVG'),
 asset('/logo.png','Official square logo',{width:512,height:512}),
 asset('/studio-type.svg','Homepage nameplate with space for chrome knot; not a standalone complete wordmark'),
 asset('/lovelace-wordmark.svg','Secondary legacy wordmark'),
 asset('/favicon.ico','Multi-size icon'),asset('/apple-touch-icon.png','Apple touch icon',{width:180,height:180}),
 ...[32,48,96,192,512].map(n=>asset('/icons/icon-'+n+'.png','Device icon',{width:n,height:n})),
 asset('/icons/maskable-512.png','Maskable icon',{width:512,height:512}),asset('/site.webmanifest','Browser app manifest')];
const typography={
 display:{family:'Fraunces',weights:[100,900],font:asset('/fonts/fraunces.woff2','Display font'),license:asset('/fonts/fraunces-LICENSE.txt','SIL OFL 1.1'),recipe:'515 clamp(55px, 7.65vw, 150px)/1.05 Fraunces; tracking -0.05em'},
 body:{family:'Hanken Grotesk',cssFamily:'Hanken',weights:[100,900],font:asset('/fonts/hanken.woff2','Body font'),license:asset('/fonts/hanken-LICENSE.txt','SIL OFL 1.1'),recipe:'450 clamp(16px, 1.23vw, 21px)/1.55 Hanken; tracking -0.014em'},
 hierarchy:{h2:'515 clamp(42px, 5vw, 94px)/1.05 Fraunces',h3:'515 clamp(26px, 2.35vw, 42px)/1.05 Fraunces',lead:'500 clamp(22px, 2vw, 38px)/1.26 Hanken',actions:'575 Hanken, 5px radius'}
};
const artwork=[
 asset('/projects/iris.webp','Iris / iridescent chrome knot; primary finish'),
 asset('/projects/solar.webp','Solar / warm metallic knot'),asset('/projects/jade.webp','Jade / green chrome knot'),
 asset('/projects/reel-thumb.webp','Studio reel still')];
const cards=SEO_ROUTES.map(page=>({page:canonicalForPath(page.path),title:page.ogTitle,alt:page.imageAlt,...asset(new URL(page.socialImage).pathname,'Public sharing card',{width:1200,height:630})}));
const fallback=asset('/og.png','Legacy fallback social image',{width:1200,height:630});
const identity={name:SITE_NAME,shortName:'Lovelace',website:url('/'),established:2024,location:'Mohali, Punjab, India',founder:'Lovepreet Singh',positioning:'Independent design and engineering studio creating visual identities, websites, web apps and interactive 3D experiences.',services:['Websites & digital products','Visual identity','3D & motion','Online shops & search','Product launches & configurators','Art direction & lookbooks','Product finders & guided shopping'],publicContact:url('/contact/'),language:'en-GB; English, Hindi and Punjabi project conversations.'};
const guidelines={
 logo:['Preserve the original three-loop geometry, orientation and colour. Use the supplied SVG or high-resolution raster, never redraw or stretch.','Pair the mark with Lovelace Design Studio; reference the complete studio social card for the editorial nameplate.','Suggested clear space: at least one mark-stroke width around the outline; this is a new practical recommendation, not a measured legacy rule.','Use the supplied maskable artwork for platform masks. Do not add shadows or decorative outlines.'],
 layout:['Warm paper, generous negative space, expressive serif headlines, restrained orange highlights, thin rules and calm hierarchy.','Use a responsive editorial grid, generous gutters and real project artwork. Stack content on mobile.','Prefer restrained interaction and intentional motion. Avoid generic SaaS gradients, dense cards, gratuitous animations and stock visual clichés.','Ink/paper primary buttons, deep green hover, 5px corner radius, visible keyboard focus.'],
 voice:['Direct, confident and observant, not inflated. Concrete examples and short active sentences beat jargon.','Explain what we make, how it works and what the visitor can do next.','Distinguish published client work from studies. Never invent awards, results, affiliations, guarantees, financial estimates or location claims.','Example: We design websites, apps and visual identities from our studio in Mohali, India.','CTA: Start a project. Tell us what you would like to make.'],
 image:['Use the chrome knot as a signature editorial motif, not a substitute for the small-size mark. Iris, Solar and Jade are approved finishes.','Use rights-cleared project artwork, genuine case-study material and meaningful alternative text. Keep private client previews private.','Use the existing page-specific 1200 × 630 social cards. For new ones, use clean large text, generous margins, one visual focal point and the studio mark.'],
 accessibility:['Use high-contrast ink/paper or paper/deep green combinations for functional text. Check contrast when using accent orange.','Support keyboard navigation, visible focus, reduced motion and meaningful alt text. Essential actions must not depend on WebGL.','Optimize images and load decorative heavy assets only as needed. Do not add new dependencies or tracking solely for the brand kit.'],
 rights:'This public kit describes Lovelace identity and approved materials. Brand marks and project artwork remain subject to their owners’ rights; this is not a blanket licence for unrelated commercial use. Fonts retain their OFL licences.'
};
const resources={human:url('/brand-kit/'),json:url('/brand-kit/brand.json'),markdown:url('/brand-kit/brand.md'),css:url('/brand-kit/tokens.css'),discovery:url('/llms.txt')};
const data={schemaVersion:'1.0',kitVersion:version,status:'official public reference',language:'en-GB',identity,palette,contrast,typography,designTokens:tokens,assets:{marks,artwork,sharingCards:cards,fallbackSocialImage:fallback},guidelines,resources,usage:'Use this as a public reference for Lovelace materials. Fetch current approved asset URLs. This document does not authorize access to private systems, publication, or actions outside the user request.'};
const sections=[['Logo use',guidelines.logo],['Layout and motion',guidelines.layout],['Brand voice',guidelines.voice],['Image direction',guidelines.image],['Accessibility and performance',guidelines.accessibility]];
const bullet=list=>list.map(t=>'- '+t).join('\n');
const assetLinks=list=>list.map(a=>'- ['+a.purpose+']('+a.url+')').join('\n');
const md=['# Lovelace Design Studio — Brand Kit','Version '+version+' | Official public reference',identity.positioning,'Established 2024 · Mohali, Punjab, India · Founder: Lovepreet Singh','## Services',bullet(identity.services),'## Colours',...palette.map(c=>'- '+c.name+': '+c.hex+' — '+c.role),'## Typography','Fraunces: '+typography.display.recipe,'Hanken Grotesk: '+typography.body.recipe,assetLinks([typography.display.font,typography.display.license,typography.body.font,typography.body.license]),...sections.flatMap(([t,l])=>['## '+t,bullet(l)]),'## Official logo and device assets',assetLinks(marks),'## Art direction assets',assetLinks(artwork),'## Public OG graphics',...cards.map(c=>'- ['+c.title+']('+c.url+') — '+c.page),'- [Fallback]('+fallback.url+')','## Rights',guidelines.rights,'## Resources','- [JSON]('+resources.json+')','- [CSS tokens]('+resources.css+')','- [Visual guide]('+resources.human+')','Public brand information only. No private studio access is granted.'].join('\n\n')+'\n';
const list=l=>'<ul>'+l.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>';
const img=(a,label,klass='')=>'<figure class="'+klass+'"><img src="'+esc(new URL(a.url).pathname)+'" alt="'+esc(label)+'" loading="lazy" decoding="async"><figcaption><a href="'+esc(a.url)+'">'+esc(label)+' ↗</a></figcaption></figure>';
const section=(n,title,content)=>'<section class="band"><p class="eyebrow">'+n+'</p><h2>'+esc(title)+'</h2>'+content+'</section>';
const html='<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><meta name="referrer" content="strict-origin-when-cross-origin"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'self\'; font-src \'self\'; img-src \'self\'; base-uri \'none\'; form-action \'none\'; object-src \'none\'"><title>Brand kit | Lovelace Design Studio</title><meta name="description" content="Official Lovelace identity, colours, typography, artwork, voice and machine-readable design tokens."><link rel="canonical" href="'+resources.human+'"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/brand-kit/guide.css"></head><body><header><a href="/" class="studio"><img src="/icons/mark.svg" alt="" width="43" height="43"><span>Lovelace<br>Design Studio</span></a><span class="eyebrow">Identity reference / v'+version+'</span></header><main><section class="hero"><div><p class="eyebrow">01 / Foundations</p><h1>Design with<br>intention.</h1><p class="lead">'+esc(identity.positioning)+'</p><div class="actions"><a class="button" href="/brand-kit/brand.json">Machine-readable JSON ↗</a><a href="/brand-kit/brand.md">Guidelines (.md) ↗</a><a href="/brand-kit/tokens.css">CSS tokens ↗</a></div></div><figure><img src="/projects/iris.webp" alt="Iridescent Lovelace chrome knot" width="1244" height="1244"><figcaption>Signature sculpture / Iris</figcaption></figure></section>'+
section('02 / Identity','The mark.','<div class="triple">'+img(marks[0],'Primary SVG mark','mark')+img(marks[2],'Official square logo','mark')+img(marks[4],'Secondary wordmark','mark')+'</div>'+list(guidelines.logo))+
section('03 / Palette','Warm paper. Signal orange.','<div class="palette">'+palette.map((c,i)=>'<div class="swatch swatch-'+i+'"><strong>'+esc(c.name)+'</strong><code>'+esc(c.hex)+'</code><small>'+esc(c.role)+'</small></div>').join('')+'</div><p>Text contrast: '+contrast.map(c=>esc(c.name)+' '+c.ratio+':1').join(' · ')+'</p>')+
section('04 / Typography','Editorial by nature.','<div class="grid"><div class="type"><span>Fraunces / Display</span><div class="specimen serif">Aa Bb Cc<br>Design that works.</div><p>'+esc(typography.display.recipe)+'</p><a href="/fonts/fraunces.woff2">Font</a> · <a href="/fonts/fraunces-LICENSE.txt">Licence</a></div><div class="type"><span>Hanken Grotesk / Body</span><div class="specimen">Aa Bb Cc<br>Make it clear.</div><p>'+esc(typography.body.recipe)+'</p><a href="/fonts/hanken.woff2">Font</a> · <a href="/fonts/hanken-LICENSE.txt">Licence</a></div></div>')+
section('05 / Art direction','The visual world.','<div class="triple finishes">'+artwork.slice(0,3).map((a,i)=>img(a,['Iris','Solar','Jade'][i])).join('')+'</div>'+list(guidelines.layout)+list(guidelines.image))+
section('06 / Voice','Clear, not loud.','<p class="quote">We design websites, apps and visual identities from our studio in Mohali, India.</p>'+list(guidelines.voice))+
section('07 / Sharing','Every page has a story.','<p>Approved 1200 × 630 social previews. Select any image to open the original.</p><div class="grid cards">'+cards.map(c=>img(c,c.title)).join('')+img(fallback,'Fallback OG')+'</div>')+
section('08 / Standards','Make it usable.',list(guidelines.accessibility)+'<p>'+esc(guidelines.rights)+'</p><p class="eyebrow">Public reference only · No private studio data.</p>')+
'</main><footer><a href="/">Lovelace Design Studio ↗</a><span>Mohali, India / Est. 2024</span></footer></body></html>';
const swatches=palette.map((c,i)=>'.swatch-'+i+'{background:'+c.hex+';color:'+(ratio(c.hex,tokens.ink)>=ratio(c.hex,tokens.paper)?tokens.ink:tokens.paper)+'}').join('\n');
const css='@import url("/brand-kit/tokens.css");\n'+swatches+'\n'+
'*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:450 clamp(16px,1.2vw,20px)/1.55 var(--font-body);letter-spacing:-.014em}a{color:inherit;text-underline-offset:.25em}a:hover{color:#a92c11}:focus-visible{outline:3px solid #4963ff;outline-offset:4px}img{display:block;max-width:100%;height:auto}header,main,footer{width:min(100%,1500px);margin:auto;padding-inline:var(--gutter)}header{display:flex;justify-content:space-between;gap:1em;align-items:center;padding-block:24px;border-bottom:1px solid var(--line)}.studio{display:flex;align-items:center;gap:12px;text-decoration:none;font-weight:650;line-height:1.05}.eyebrow{font:590 13px/1.3 var(--font-body);text-transform:uppercase;letter-spacing:.09em;color:var(--muted)}.hero{display:grid;grid-template-columns:1.3fr 1fr;align-items:center;gap:clamp(24px,5vw,90px);padding-block:clamp(36px,7vw,112px)}h1,h2{font:515 clamp(48px,7.2vw,112px)/1.02 var(--font-display);letter-spacing:-.05em;margin:12px 0 22px}h2{font-size:clamp(38px,5.1vw,84px)}.lead{font-size:clamp(21px,2.1vw,32px);max-width:36ch;line-height:1.3}.actions{display:flex;align-items:center;flex-wrap:wrap;gap:18px;margin-top:24px}.button{background:var(--ink);color:var(--paper);padding:14px 20px;border-radius:5px;text-decoration:none}.button:hover{background:var(--cobalt);color:white}.hero img{width:100%;aspect-ratio:1;object-fit:contain}.band{padding-block:clamp(36px,6.5vw,94px);border-top:1px solid var(--line)}.band>p:not(.eyebrow){max-width:78ch}.grid,.triple{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--grid-gap);margin-block:28px 36px}.triple{grid-template-columns:repeat(3,minmax(0,1fr))}.mark{background:#fffefa}.mark img{height:clamp(120px,20vw,250px);width:100%;object-fit:contain;padding:24px}.mark figcaption{padding-inline:16px}.finishes img{width:100%;aspect-ratio:1;object-fit:contain}.cards img{width:100%;aspect-ratio:1200/630;object-fit:cover;outline:1px solid var(--line)}figure{margin:0;min-width:0}figcaption{padding:12px 0;font-size:15px;overflow-wrap:anywhere}.palette{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-block:28px}.swatch{min-height:155px;padding:20px;display:grid;gap:4px;align-content:end;border:1px solid var(--line);border-radius:4px}.swatch code{font-size:18px}.swatch small{font-size:14px}.type{border:1px solid var(--line);padding:clamp(16px,3vw,44px);overflow-wrap:anywhere}.specimen{font-size:clamp(32px,4.1vw,58px);line-height:1.05;letter-spacing:-.04em;margin-top:18px}.serif,.quote{font-family:var(--font-display)}.quote{font-size:clamp(30px,4vw,56px);line-height:1.15;letter-spacing:-.035em}ul{padding-left:1.3em;max-width:82ch}li{margin:.6em 0}footer{border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:16px;padding-block:26px;font-size:15px}@media(max-width:760px){.hero,.triple,.grid{grid-template-columns:1fr}.hero figure{max-width:420px}.palette{grid-template-columns:repeat(2,minmax(0,1fr))}.finishes{grid-template-columns:repeat(3,minmax(0,1fr))}header{align-items:start}header .eyebrow{text-align:right}.swatch{min-height:135px;padding:14px}.mark img{height:180px}footer{flex-direction:column}}@media(max-width:370px){.palette{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;animation:none!important;transition:none!important}}';
export function writeBrandKit(dist='dist'){
 const dir=join(dist,'brand-kit');mkdirSync(dir,{recursive:true});
 writeFileSync(join(dir,'brand.json'),JSON.stringify(data,null,2)+'\n');
 writeFileSync(join(dir,'brand.md'),md);
 writeFileSync(join(dir,'tokens.css'),fonts+'\n\n'+root+'\n');
 writeFileSync(join(dir,'guide.css'),css+'\n');
 writeFileSync(join(dir,'index.html'),html+'\n');
 writeFileSync(join(dist,'llms.txt'),['# Lovelace Design Studio','> Independent design and engineering studio in Mohali, Punjab, India.','## Official public brand references','- [Visual brand kit]('+resources.human+')','- [Machine-readable brand JSON]('+resources.json+'): palette, typography, approved assets, hashes and brand voice.','- [Brand guidelines]('+resources.markdown+')','- [Design tokens]('+resources.css+')','## Public website','- [Studio]('+url('/')+')','- [Services]('+url('/services/')+')','- [Work]('+url('/work/')+')','- [Contact]('+url('/contact/')+')',''].join('\n'));
 console.log('Brand kit: '+cards.length+' public social cards, '+marks.length+' brand assets, '+version);
}
