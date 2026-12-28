import { authenticate } from '../lib/auth.mjs';
import inventory from './inventory.json' with { type: 'json' };

export default async function session(request) {
  return authenticate(request, Netlify.env.get('STUDIO_VERIFIER'), inventory);
}

export const config = {
  path: '/api/session',
  rateLimit: { action: 'rate_limit', windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
