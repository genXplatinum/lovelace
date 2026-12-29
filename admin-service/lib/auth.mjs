import {scrypt,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
import {gate,readJson,reject,requestError,headers} from './http.mjs';
export {headers,origin} from './http.mjs';
import { validVerifier } from './sessions.mjs';
const derive=promisify(scrypt);
// Bound simultaneous expensive password derivations per process; edge limit
// remains the distributed first line of defence.
let activeDerivations=0;
export async function authenticate(request,verifier,inventory,issueSession){
  const denied=gate(request);
  if(denied)return denied;
  if(!validVerifier(verifier))return reject(503);
  try{
    const data=await readJson(request,4096);
    if(typeof data.username!=='string'||typeof data.password!=='string'||!data.username||!data.password||data.username.length>128||data.password.length>512)return reject(400);
    // Keep one generic invalid-credentials response. The fixed owner name is
    // not treated as a second secret; no KDF work for unrelated names.
    if(data.username!=='misterlove.in')return reject(401);
    if(activeDerivations>=2)return reject(429);
    const [salt,expected]=verifier.split('.');
    let supplied;
    activeDerivations++;
    try{
      supplied=await derive(data.password,Buffer.from(salt,'hex'),64,{N:131072,r:8,p:1,maxmem:192*1024*1024});
    }finally{activeDerivations--}
    if(!timingSafeEqual(supplied,Buffer.from(expected,'hex')))return reject(401);
    const session=issueSession?await issueSession():{};
    return Response.json({...inventory,...session},{headers});
  }catch(error){return requestError(error)}
}
