import { createHash } from 'node:crypto';
import {parse,serialize,elements,tag,attr,match,remove,add,txt,policyInsertionPoint} from './html-tree.mjs';
const hash=body=>"'sha256-"+createHash('sha256').update(body).digest('base64')+"'";
const unique=xs=>[...new Set(xs)];
export function securePreviewDocument(document){
  const head=tag(document,'head'),code=[],css=[];
  for(const el of elements(document)){
    if(el.tagName==='script'&&attr(el,'src')===undefined&&txt(el).trim())code.push(hash(txt(el)));
    if(el.tagName==='style')css.push(hash(txt(el)));
  }
  const csp=[
    "default-src 'none'","script-src 'self'"+(code.length?' '+unique(code).join(' '):''),"script-src-attr 'none'",
    "style-src 'self'"+(css.length?' '+unique(css).join(' '):''),"style-src-attr 'unsafe-inline'",
    "img-src 'self' data: blob:","font-src 'self' data:","media-src 'self' blob:",
    "connect-src 'none'","base-uri 'none'","object-src 'none'","form-action 'none'",
    "frame-src 'none'","worker-src 'none'","manifest-src 'self'",
  ].join('; ');
  for(const el of [...head.childNodes]){
    if(el.tagName==='meta'&&(match(el,'http-equiv','content-security-policy')||match(el,'name','referrer')))remove(el);
  }
  const before=policyInsertionPoint(head);
  add(head,'meta',{'http-equiv':'Content-Security-Policy',content:csp},before);
  add(head,'meta',{name:'referrer',content:'no-referrer'},before);
}
export function hardenPreview(html){
  const document=parse(html);securePreviewDocument(document);return serialize(document);
}
