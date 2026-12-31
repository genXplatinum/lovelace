import { createHash } from 'node:crypto';

// Cloudflare's public site identifier is not an administrative credential.
// Pin the immutable vendor build and integrity value. Review both together
// before upgrading; never add a whole script host to the policy.
export const beaconUrl = 'https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092';
export const beaconIntegrity = 'sha512-UKNk8GbxkABxKcXYuLkO16EleLGUkcvJWtpSNmExE0Too3ZaFAxTscNWEc1OdAv5/BikHawapSCaiD2XCmp+Bw==';
export const beaconEndpoint = 'https://cloudflareinsights.com/cdn-cgi/rum';
const token = '5774182b9e3c45d99101d56ecefd2845';

// The server emits this only for indexed studio pages, never the enquiry form,
// admin, client previews, separate editions or fallback documents.
export const analyticsLoader = `(()=>{const allowed=()=>location.origin==='https://lovelace.co.in'&&!location.search&&(/^\\/(?:$|(?:work|services|notes)(?:\\/[a-z0-9-]+)?\\/?$|(?:about|method|the-brief|story|privacy)\\/?$)/).test(location.pathname);if(!allowed())return;
const start=()=>{if(document.getElementById('lovelace-rum')||!allowed())return;
const script=document.createElement('script');script.id='lovelace-rum';
script.type='module';script.async=true;script.src='${beaconUrl}';
script.integrity='${beaconIntegrity}';script.crossOrigin='anonymous';script.referrerPolicy='no-referrer';
script.setAttribute('data-cf-beacon',JSON.stringify({token:'${token}',spa:false}));
document.body.append(script);};
const idle=()=>{'requestIdleCallback' in window?window.requestIdleCallback(start,{timeout:2000}):setTimeout(start,0);};
document.readyState==='complete'?idle():window.addEventListener('load',idle,{once:true});})();`;
export const loaderIntegrity = 'sha256-' + createHash('sha256').update(analyticsLoader).digest('base64');

export function analyticsFor(page) {
  return !page.noindex && /^\/(?:$|(?:work|services|notes)(?:\/[a-z0-9-]+)?$|(?:about|method|the-brief|story|privacy)$)/.test(page.path);
}
export function analyticsPolicy(policy) {
  return policy.replace("script-src 'self';", "script-src 'self' '" + loaderIntegrity + "' '" + beaconIntegrity + "';")
    .replace("connect-src 'self' https://lovelace-studio-admin.netlify.app;", "connect-src 'self' https://lovelace-studio-admin.netlify.app " + beaconEndpoint + ";");
}
