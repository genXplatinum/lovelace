import { mountOpening } from './components/opening';
import { mountPress } from './components/press-ticker';

// The static pages share the same navigation. Only Home has a live sculpture.
const opening = document.querySelector('.opening');
if (opening) mountOpening(opening);
const press = document.querySelector('#press');
if (press) mountPress(press);

const photos = document.querySelectorAll('.album-photo img');
if (photos.length) {
  const reveal = img => img.parentElement.querySelector('source')?.remove();
  if ('IntersectionObserver' in window) {
    const nearby = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        nearby.unobserve(entry.target);
        reveal(entry.target);
      }
    }, { rootMargin: '760px 0px' });
    photos.forEach(img => nearby.observe(img));
    window.addEventListener('beforeprint', () => photos.forEach(reveal), { once:true });
  } else photos.forEach(reveal);
}
const header = document.querySelector('.nav');
const menu = header.querySelector('#menu');
const button = header.querySelector('.nav__burger');
const desktop = matchMedia('(min-width: 761px)');
let scrolled;
function updateHeader() {
  const next = window.scrollY > 20;
  if (scrolled === next) return;
  scrolled = next;
  header.classList.toggle('nav--fixed', scrolled);
  header.dataset.clear = String(!scrolled && menu.hidden);
}
function setOpen(open) {
  menu.hidden = !open;
  header.dataset.clear = String(!scrolled && !open);
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.style.overflow = open ? 'hidden' : '';
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive:true });
button.addEventListener('click', () => setOpen(menu.hidden));
header.addEventListener('click', e => { if (e.target.closest('a') && !menu.hidden) setOpen(false); });
desktop.addEventListener('change', () => { if (!menu.hidden) setOpen(false); });
document.addEventListener('keydown', e => {
  if (menu.hidden) return;
  if (e.key === 'Escape') { setOpen(false); button.focus(); }
  if (e.key !== 'Tab') return;
  const links = header.querySelectorAll('a,button');
  const first = links[0], last = links[links.length - 1];
  if (document.activeElement === (e.shiftKey ? first : last)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
});
document.querySelector('.footer__base button').addEventListener('click', () => {
  document.getElementById('main').focus({ preventScroll:true });
  window.scrollTo({ top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});
