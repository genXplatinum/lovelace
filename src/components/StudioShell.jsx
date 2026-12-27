import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Seo from './Seo';
import { menu } from '../data/edition';
import { site } from '../data/site';

const logoUrl = import.meta.env.BASE_URL + 'lovelace-wordmark.svg';
export function RollLabel({ children }) {
  return (
    <span className="roll">
      <span className="roll-track">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}
export function Wordmark() {
  return (
    <img
      className="wordmark"
      src={logoUrl}
      alt="Lovelace"
      width="540"
      height="82"
    />
  );
}
export function Action({ to, children, light = false }) {
  return (
    <Link to={to} className={'action' + (light ? ' action-light' : '')}>
      {children}
    </Link>
  );
}
function SiteHeader() {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null),
    panel = useRef(null);
  const close = () => setOpen(false);
  useEffect(() => {
    if (!open) return;
    const backgrounds = Array.from(document.querySelectorAll('main,footer'));
    const oldInert = backgrounds.map((node) => node.inert);
    backgrounds.forEach((node) => {
      node.inert = true;
    });
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector('a')?.focus();
    function key(e) {
      if (e.key === 'Escape') {
        close();
        trigger.current?.focus();
      }
      if (e.key === 'Tab') {
        const els = [trigger.current, ...panel.current.querySelectorAll('a')];
        const i = els.indexOf(document.activeElement);
        if (e.shiftKey && i === 0) {
          e.preventDefault();
          els.at(-1).focus();
        } else if (!e.shiftKey && i === els.length - 1) {
          e.preventDefault();
          els[0].focus();
        }
      }
    }
    const wide = matchMedia('(min-width: 861px)');
    wide.addEventListener('change', close);
    document.addEventListener('keydown', key);
    return () => {
      backgrounds.forEach((node, i) => {
        node.inert = oldInert[i];
      });
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', key);
      wide.removeEventListener('change', close);
    };
  }, [open]);
  return (
    <header className={'mast' + (open ? ' expanded' : '')}>
      <Link className="brand" to="/" aria-label="Lovelace home" onClick={close}>
        <Wordmark />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {menu.map(([name, path]) => (
          <NavLink key={path} to={path}>
            <RollLabel>{name}</RollLabel>
          </NavLink>
        ))}
      </nav>
      <Link className="head-contact" to="/contact">
        <RollLabel>Start a project</RollLabel>
      </Link>
      <button
        ref={trigger}
        className="menu-switch"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      {open && (
        <nav
          ref={panel}
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {[['Home', '/'], ...menu, ['Start a project', '/contact']].map(
            ([name, path]) => (
              <NavLink end key={path} to={path} onClick={close}>
                {name}
              </NavLink>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
function SiteFooter() {
  const { pathname } = useLocation();
  return (
    <footer className="end">
      {!['/contact', '/contact/'].includes(pathname) && (
        <div className="footer-invite">
          <h2>
            Have a project
            <br />
            in mind?
          </h2>
          <div>
            <Action to="/contact" light>
              Start a conversation
            </Action>
            <a className="email-inline" href={'mailto:' + site.email}>
              {site.email}
            </a>
          </div>
        </div>
      )}
      <div className="footer-meta">
        <span>Lovelace IT Solutions · Mohali, India</span>
        <a className="film-portfolios" href={import.meta.env.BASE_URL + 'client-preview/film-portfolios/'}>
          Film portfolios
        </a>
        <div>
          {site.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
        <span>© {new Date().getFullYear()} Lovelace</span>
      </div>
      <Link to="/" className="footer-brand" aria-label="Lovelace home">
        <Wordmark />
      </Link>
    </footer>
  );
}
export default function StudioShell() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo({ top: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <>
      <Seo pathname={pathname} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader key={pathname} />
      <main ref={main} id="main" tabIndex="-1">
        <Suspense fallback={<p className="page content" role="status">Loading page...</p>}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
