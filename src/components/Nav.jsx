import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Arrow from './Icon';
import Logo from './Logo';
import { nav, site } from '../data/site';
import './Nav.css';

const localTime = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata',
});

function StudioClock() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const update = () => setTime(localTime.format(new Date()));
    update();
    const clock = setInterval(update, 30000);
    return () => clearInterval(clock);
  }, []);
  return <span className="studio-clock">Mohali, IN <time>{time}</time></span>;
}

export default function Nav() {
  const { pathname } = useLocation();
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

  useEffect(() => setOpen(false), [pathname]);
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
  const links = nav.map(({ to, label }) => <NavLink to={to} key={to}>{label}</NavLink>);
  return (
    <header ref={header} className={'nav' + (scrolled ? ' nav--fixed' : '')}
      data-clear={clear} onClick={e => { if (e.target.closest('a')) setOpen(false); }}>
      <div className="container nav__inner">
        <Link to="/" aria-label="Lovelace home"><Logo /></Link>
        <StudioClock />
        <nav className="nav__links" aria-label="Primary">{links}</nav>
        <Link to="/contact" className="btn nav__cta">Start a project <Arrow /></Link>
        <button type="button" ref={toggle} className="nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
          aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <nav id="menu" className="nav__menu container" aria-label="Mobile" hidden={!open}>
        {links}
        <NavLink to="/contact">Contact</NavLink>
        <a className="link" href={'mailto:' + site.email}>{site.email} <Arrow /></a>
      </nav>
    </header>
  );
}
