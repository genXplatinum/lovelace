import { Suspense, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Nav from './Nav';
import Footer from './Footer';
import SocialLinks from './SocialLinks';
import Seo from './Seo';
import './Layout.css';
import '../pages/Details.css';

function Page({ children }) {
  const { hash } = useLocation();
  const type = useNavigationType();

  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'instant'});
    } else if (type !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash, type]);

  return children;
}

export default function Layout() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previous = useRef(pathname);
  useLayoutEffect(() => {
    if (previous.current !== pathname) main.current.focus({ preventScroll: true });
    previous.current = pathname;
  }, [pathname]);

  return (
    <>
      <Seo pathname={pathname} />
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main ref={main} tabIndex={-1} id="main" className={pathname === '/' ? 'page page--home' : 'page'}>
        <Suspense fallback={<div role="status" className="loading" aria-label="Loading page" />}>
          <Page key={pathname}><Outlet /></Page>
        </Suspense>
        <div className="social-margin"><SocialLinks variant="rail" /></div>
      </main>
      <Footer />
    </>
  );
}
