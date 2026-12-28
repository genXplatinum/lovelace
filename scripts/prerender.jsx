import { prerender } from 'react-dom/static';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from '../src/App';

export async function renderRoute(path) {
  const page = <StaticRouter location={path}><App /></StaticRouter>;
  // Resolve lazy routes before taking a synchronous snapshot. Streaming
  // Suspense boundary scripts cannot run under our self-only script policy.
  await prerender(page, { onError(error) { throw error; } });
  return renderToString(page);
}
