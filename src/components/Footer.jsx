import { Link, useLocation } from 'react-router-dom';
import { nav, site } from '../data/site';
import BusinessAddress from './BusinessAddress';
import Arrow from './Icon';
import Logo from './Logo';
import './Footer.css';

export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="footer" data-theme="dark">
      <div className="container">
        {!pathname.startsWith('/contact') && <img alt="" className="footer__art" loading="lazy"
          src="/projects/iris-800.webp" width="800" height="800" />}
        {!pathname.startsWith('/contact') && (
          <div className="footer__hello">
            <p>Project enquiries</p>
            <a href={'mailto:' + site.email}>{site.email} <Arrow /></a>
            <Link className="footer__brief" to="/contact">Start a brief <Arrow direction="right" /></Link>
          </div>
        )}
        <div className="footer__columns">
          <div>
            <Link to="/" aria-label="Lovelace home"><Logo /></Link>
            <BusinessAddress className="small" />
          </div>
          <nav aria-label="Explore">
            {nav.map(({ label, to }) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
          <nav aria-label="Working together">
            <Link to="/the-brief">The brief</Link>
            <Link to="/method">How we work</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <div>
            {site.social.map(({ label, href }) =>
              <a key={href} href={href} target="_blank" rel="noreferrer">{label} <Arrow /></a>
            )}
          </div>
        </div>
        <div className="footer__base small">
          <span suppressHydrationWarning>© {new Date().getFullYear()} Lovelace Design Studio</span>
          <a className="footer__films" href={import.meta.env.BASE_URL + 'client-preview/film-portfolios/'}>
            Film portfolios <Arrow />
          </a>
          <button onClick={() => {
            document.getElementById('main')?.focus({ preventScroll: true });
            window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
          }}>Back to top <Arrow direction="up" /></button>
        </div>
      </div>
    </footer>
  );
}
