import { Link, useLocation } from 'react-router-dom';
import { nav, site } from '../data/site';
import BusinessAddress from './BusinessAddress';
import Arrow from './Icon';
import Logo from './Logo';
import './Footer.css';

export default function Footer() {
  const { pathname } = useLocation();
  const fromContact = pathname.replace(/\/$/, '') === '/contact';
  return (
    <footer className="footer" data-theme="dark">
      <div className="container">
        {!pathname.startsWith('/contact') && (
          <div className="footer__hello">
            <p>Have a project in mind? We usually reply within two working days.</p>
            <a href={'mailto:' + site.email}>{site.email} <Arrow /></a>
            <Link className="footer__brief" to="/contact/" reloadDocument>Start a project <Arrow direction="right" /></Link>
          </div>
        )}
        <div className="footer__columns">
          <div>
            <Link to="/" reloadDocument={fromContact} aria-label="Lovelace home"><Logo /></Link>
            <BusinessAddress className="small" />
          </div>
          <nav aria-label="Explore">
            {nav.map(({ label, to }) => <Link key={to} to={to} reloadDocument={fromContact}>{label}</Link>)}
          </nav>
          <nav aria-label="Working together">
            <Link to="/story/" reloadDocument={fromContact}>Our story</Link>
            <Link to="/the-brief/" reloadDocument={fromContact}>The brief</Link>
            <Link to="/method/" reloadDocument={fromContact}>How we work</Link>
            <Link to="/contact/" reloadDocument>Contact</Link>
          </nav>
          <div>
            {site.social.map(({ label, href }) =>
              <a key={href} href={href} target="_blank" rel="noreferrer">{label} <Arrow /></a>
            )}
          </div>
        </div>
        <div className="footer__base small">
          <span suppressHydrationWarning>© {new Date().getFullYear()} Lovelace Design Studio</span>
          <Link className="footer__films" to="/privacy/" reloadDocument={fromContact}>Privacy notice <Arrow direction="right" /></Link>
          <button onClick={() => {
            document.getElementById('main')?.focus({ preventScroll: true });
            window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
          }}>Back to top <Arrow direction="up" /></button>
        </div>
      </div>
    </footer>
  );
}
