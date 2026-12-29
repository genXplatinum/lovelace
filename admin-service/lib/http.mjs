// Common fail-closed request guard and bounded UTF-8 JSON parsing.
export const origin='https://lovelace.co.in';
export const headers={
  'Access-Control-Allow-Origin':origin,
  'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Access-Control-Allow-Headers':'Content-Type, Authorization',
  'Access-Control-Max-Age':'600',
  'Cache-Control':'private, no-store',
  'Netlify-CDN-Cache-Control':'no-store',
  'Strict-Transport-Security':'max-age=31536000',
  'X-Content-Type-Options':'nosniff',
  'X-Frame-Options':'DENY',
  'X-Robots-Tag':'noindex, nofollow, noarchive',
  'Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'Referrer-Policy':'no-referrer',
  'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Resource-Policy':'same-origin',
  Vary:'Origin',
};
export const reject=status=>new Response(null,{status,headers});
export function gate(request){
  if(request.headers.get('origin')!==origin)return reject(403);
  if(request.method==='OPTIONS')return reject(204);
  if(request.method!=='POST')return reject(405);
  if(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return reject(415);
  const encoding=request.headers.get('content-encoding');
  if(encoding&&encoding.toLowerCase()!=='identity')return reject(415);
}
export class BodyError extends Error{
  constructor(status){super('Invalid request body');this.status=status}
}
export function requestError(error){return reject(error instanceof BodyError?error.status:503)}
export async function readJson(request,limit){
  const length=request.headers.get('content-length');
  if(length!==null){
    if(!/^\d+$/.test(length))throw new BodyError(400);
    if(Number(length)>limit)throw new BodyError(413);
  }
  if(!request.body)throw new BodyError(400);
  const reader=request.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});
  let size=0,text='';
  try{
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      size+=value.byteLength;
      if(size>limit)throw new BodyError(413);
      text+=decoder.decode(value,{stream:true});
    }
    text+=decoder.decode();
  }catch(error){
    reader.cancel().catch(()=>{});
    throw error instanceof BodyError?error:new BodyError(400);
  }finally{reader.releaseLock()}
  let data;
  try{data=JSON.parse(text)}catch{throw new BodyError(400)}
  if(!data||typeof data!=='object'||Array.isArray(data))throw new BodyError(400);
  return data;
}
