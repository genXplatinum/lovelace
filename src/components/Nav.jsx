import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Arrow from './Icon';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import { nav, site } from '../data/site';
import './Nav.css';

export default function Nav() {
  const { key, pathname } = useLocation();
  const fromContact = pathname.replace(/\/$/, '') === '/contact';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [key]);
  useEffect(() => {
    if (!open) return;
    const wide = matchMedia('(min-width: 761px)');
    const close = () => setOpen(false);
    const trap = event => {
      if (event.key === 'Escape') {
        close();
        toggle.current.focus();
      }
      if (event.key !== 'Tab') return;
      const links = header.current.querySelectorAll('a,button');
      const start = links[0];
      const end = links[links.length - 1];
      if (document.activeElement === (event.shiftKey ? start : end)) {
        event.preventDefault();
        (event.shiftKey ? end : start).focus();
      }
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', trap);
    wide.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', trap);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  const clear = !scrolled && !open;
  const links = nav.map(({ to, label }, i) => (
    <NavLink to={to} key={to} reloadDocument={fromContact}>
      <span className="nav__number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{label}
    </NavLink>
  ));
  return (
    <header ref={header} className={'nav' + (scrolled ? ' nav--fixed' : '')}
      data-clear={clear} onClick={e => { if (e.target.closest('a')) setOpen(false); }}>
      <div className="container nav__inner">
        <Link to="/" reloadDocument={fromContact} aria-label="Lovelace home"><Logo /></Link>
        <nav className="nav__links" aria-label="Primary">{links}</nav>
        <Link to="/contact/" reloadDocument className="nav__cta">Get in touch <Arrow /></Link>
        <button type="button" ref={toggle} className="nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <nav id="menu" className="nav__menu container" aria-label="Mobile" hidden={!open}>
        {links}
        <NavLink to="/contact/" reloadDocument>
          <span className="nav__number" aria-hidden="true">{String(nav.length + 1).padStart(2, '0')}</span>Contact
        </NavLink>
        <div className="nav__contact">
          <a className="link" href={'mailto:' + site.email}>{site.email} <Arrow /></a>
          <SocialLinks variant="menu" />
        </div>
      </nav>
    </header>
  );
}
