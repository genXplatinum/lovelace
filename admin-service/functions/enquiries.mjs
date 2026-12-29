import { handleMail } from '../lib/enquiries.mjs';
import { openStore } from '../lib/store.mjs';

export default (request, context) => handleMail(request, () => openStore(context), 'submit');
export const config = {
  path: '/api/enquiries',
  rateLimit: { action:'rate_limit', windowLimit:6, windowSize:60, aggregateBy:['ip','domain'] },
};
