import { getStore } from '@netlify/blobs';

// Private, site-wide collection. Preview deploys never use the production collection.
export function openStore(context) {
  const name = context.deploy.context === 'production' ? 'studio-mail' : 'studio-mail-preview';
  return getStore({ name, consistency:'strong' });
}
