import { handleMail } from '../lib/enquiries.mjs';
import { openStore } from '../lib/store.mjs';

export default (request, context) => handleMail(request, () => openStore(context), 'inbox');
export const config = {
  path: '/api/inbox',
  rateLimit: { action:'rate_limit', windowLimit:45, windowSize:60, aggregateBy:['ip','domain'] },
};
