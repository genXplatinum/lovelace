import {handleMail} from '../lib/enquiries.mjs';
import {openStore} from '../lib/store.mjs';
import {origin,reject} from '../lib/http.mjs';
import {makeLimiter} from '../lib/throttle.mjs';

// The plan provides two edge rules. The inbox additionally has bounded
// process-local protection for requests that could access storage.
const allow=makeLimiter({limit:45,windowMs:60000});
export default (request,context)=>{
  if(request.method==='POST'&&request.headers.get('origin')===origin&&/^Bearer [a-f0-9]{64}$/.test(request.headers.get('authorization')||'')&&!allow(context?.ip||'unknown'))return reject(429);
  return handleMail(request,()=>openStore(context),'inbox',Netlify.env.get('STUDIO_VERIFIER'));
};
export const config={path:'/api/inbox'};
