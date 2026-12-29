import { authenticate } from '../lib/auth.mjs';
import inventory from './inventory.json' with { type: 'json' };
import { issueSession } from '../lib/enquiries.mjs';
import { openStore } from '../lib/store.mjs';

export default async function session(request, context) {
  return authenticate(request, Netlify.env.get('STUDIO_VERIFIER'), inventory, () => issueSession(openStore(context)));
}

export const config = {
  path: '/api/session',
  rateLimit: { action: 'rate_limit', windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
