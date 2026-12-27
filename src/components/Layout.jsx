import { Suspense, lazy, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Nav from './Nav';
import Footer from './Footer';
import Seo from './Seo';
import { useLenis } from './SmoothScroll';
import './Layout.css';
import '../pages/Details.css';

const Scene = lazy(() => import('./three/Scene'));

export default function Layout() {
  const location = useLocation();
  const main = useRef(null);
  const lenis = useLenis();
  const previousPath = useRef(location.pathname);
  const isHome = location.pathname === '/';

  useEffect(() => {
    if (previousPath.current === location.pathname) return;
    previousPath.current = location.pathname;
    if (main.current) {
      main.current.focus({ preventScroll: true });
    }
    // Reset scroll to top on navigation
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    lenis?.resize();
  }, [location.pathname, lenis]);

  return (
    <>
      <Seo pathname={location.pathname} />
      <a href="#main" className="skip-link">Skip to content</a>

      {isHome && (
        <div className="canvas-layer" aria-hidden="true">
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </div>
      )}

      <Nav />

      <main ref={main} tabIndex={-1} id="main" key={location.pathname} className={`page ${isHome ? 'page--home' : ''}`}>
        <Suspense fallback={<p className="container section" role="status">Loading…</p>}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}
