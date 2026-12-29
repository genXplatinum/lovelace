// Build-only WHATWG parser: removing nodes cannot splice malformed HTML into tags.
import { parse, serialize, defaultTreeAdapter as tree } from 'parse5';
export {parse,serialize};
export function* elements(root){
  if(root.tagName)yield root;
  for(const child of root.childNodes||[])yield* elements(child);
}
export const tag=(root,name)=>[...elements(root)].find(el=>el.tagName===name);
export const attr=(el,name)=>el?.attrs?.find(a=>a.name===name)?.value;
export const match=(el,name,value)=>attr(el,name)?.toLowerCase()===value.toLowerCase();
export const remove=el=>tree.detachNode(el);
export function add(head,name,attrs={},before){
  const node=tree.createElement(name,'http://www.w3.org/1999/xhtml',Object.entries(attrs).map(([name,value])=>({name,value:String(value)})));
  if(before)tree.insertBefore(head,node,before);else tree.appendChild(head,node);
  return node;
}
export const txt=el=>(el?.childNodes||[]).filter(n=>n.nodeName==='#text').map(n=>n.value).join('');
export function policyInsertionPoint(head){
  const charset=head.childNodes.find(el=>el.tagName==='meta'&&attr(el,'charset')!==undefined);
  return charset===undefined?head.childNodes[0]:head.childNodes[head.childNodes.indexOf(charset)+1];
}
