import { mountOpening } from './components/opening';

// The homepage is already complete HTML. Only the controls need JavaScript.
mountOpening(document.querySelector('.opening'));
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
