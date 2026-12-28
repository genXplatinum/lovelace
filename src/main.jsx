import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './fonts.css';
import './index.css';
import App from './App.jsx';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Work filters are URL fragments, so they are unknown at build time.
const filtered = /^\/work\/?$/.test(location.pathname) && location.hash;
if (container.hasChildNodes() && !filtered) hydrateRoot(container, app);
else createRoot(container).render(app);
