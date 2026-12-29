import { authenticate } from '../lib/auth.mjs';
import inventory from './inventory.json' with { type: 'json' };
import { issueSession } from '../lib/sessions.mjs';
import { openStore } from '../lib/store.mjs';

export default async function session(request, context) {
  const verifier = Netlify.env.get('STUDIO_VERIFIER');
  return authenticate(request, verifier, inventory, () => issueSession(openStore(context), verifier));
}

export const config = {
  path: '/api/session',
  rateLimit: { action: 'rate_limit', windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
