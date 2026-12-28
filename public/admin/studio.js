'use strict';
const byId = id => document.getElementById(id);
const form = byId('credentials');
const submit = form.querySelector('.submit');
const password = byId('password');
const tree = byId('map');
const query = byId('query');
const toggle = byId('toggle');
const api = 'https://lovelace-studio-admin.netlify.app/api/session';
const portal = byId('portal');
const categories = ['All', 'Studio website', 'Client previews', 'System'];
const collapsed = new Set();
let filter = 'All', pages = [], expireAt = 0, clock, notification, request;

function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}
function hidePassword() {
  password.type = 'password';
  byId('show').setAttribute('aria-label','Show password');
  byId('show').setAttribute('aria-pressed','false');
}
function signOut(message = '') {
  request?.abort();
  clearTimeout(clock);
  expireAt = 0;
  pages = [];
  form.reset();
  hidePassword();
  tree.replaceChildren();
  byId('notice').textContent = '';
  byId('count').textContent = '';
  query.value = '';
  for (const id of ['totals','filters','sections','owner','shortcuts']) byId(id).replaceChildren();
  collapsed.clear();
  filter = 'All';
  portal.hidden = true;
  menu(false);
  byId('login').hidden = false;
  document.title = 'Log In ‹ Lovelace Design Studio';
  byId('message').textContent = message;
}
const timedOut = () => signOut('Your session has ended. Please sign in again.');
function touch() {
  if (!pages.length) return;
  if (Date.now() >= expireAt) return timedOut();
  expireAt = Date.now() + 20 * 60 * 1000;
  clearTimeout(clock);
  clock = setTimeout(timedOut, 20 * 60 * 1000);
}
function notify(message) {
  byId('notice').textContent = message;
  clearTimeout(notification);
  notification = setTimeout(() => { byId('notice').textContent = ''; }, 2200);
}
function menu(open) {
  portal.classList.toggle('mobile-open',open);
  byId('shade').hidden = !open;
  byId('burger').setAttribute('aria-expanded',String(open));
}
function showView(isMap) {
  menu(false);
  if (!isMap) tree.replaceChildren();
  byId('dashboard').hidden = isMap;
  byId('site').hidden = byId('sections').hidden = !isMap;
  for (const id of ['sitemap','overview']) {
    if ((id === 'sitemap') === isMap) byId(id).setAttribute('aria-current','page');
    else byId(id).removeAttribute('aria-current');
  }
  document.title = (isMap ? 'Sitemap' : 'Dashboard') + ' ‹ Lovelace Design Studio';
  byId(isMap ? 'site' : 'dashboard').querySelector('h1').focus();
  window.scrollTo(0,0);
}
function select(group) {
  filter = group;
  query.value = '';
  collapsed.clear();
  render();
  showView(true);
}
function setup() {
  const totals = byId('totals');
  totals.replaceChildren();
  for (const group of categories) {
    const count = pages.filter(p => group === 'All' || p.group === group).length;
    const row = make('div','total-row');
    row.append(make('strong','',String(count)),make('span','',group === 'All' ? 'All pages' : group));
    totals.append(row);
  }
  for (const id of ['sections','filters']) {
    const buttons = categories.map(group => {
      const count = pages.filter(p => group === 'All' || p.group === group).length;
      const button = make('button','',group);
      if (id === 'filters') button.append(make('span','',' (' + count + ')'));
      if (id === 'sections' && group === 'All') button.textContent = 'All pages';
      button.dataset.group = group;
      button.onclick = () => select(group);
      return button;
    });
    byId(id).replaceChildren(...buttons);
  }
  const links = byId('shortcuts');
  links.replaceChildren();
  for (const [page,label] of [[pages.find(p=>p.path==='/'),'Visit website'],
    [pages.find(p=>p.path==='/work/'),'View portfolio'],
    [pages.find(p=>p.label==='Film portfolios'),'View film previews']]) {
    if (!page) continue;
    const a = make('a','',label + ' ↗');
    a.href = page.path;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    links.append(a);
  }
  byId('owner').textContent = 'Howdy, ' + byId('name').value.trim();
  showView(false);
}
function render() {
  for (const button of document.querySelectorAll('[data-group]')) {
    if (button.dataset.group === filter) button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  }
  const word = query.value.trim().toLowerCase();
  const matches = pages.filter(p => (filter === 'All' || filter === p.group) && (p.label + ' ' + p.path).toLowerCase().includes(word));
  const included = new Set(matches);
  for (const match of matches) {
    let parent = pages.find(page => page.path === match.parent);
    while (parent && !included.has(parent)) {
      included.add(parent);
      parent = pages.find(page => page.path === parent.parent);
    }
  }
  const items = pages.filter(p => included.has(p));
  const parents = new Set(items.map(p => p.parent).filter(Boolean));
  const expand = [...parents].some(path => collapsed.has(path));
  toggle.hidden = !parents.size;
  toggle.textContent = expand ? 'Expand all' : 'Collapse all';
  toggle.onclick = () => {
    collapsed.clear();
    if (!expand) parents.forEach(path => collapsed.add(path));
    render();
  };
  tree.replaceChildren();
  byId('count').textContent = matches.length + (matches.length === 1 ? ' item' : ' items');
  function draw(p,depth) {
    const entry = make('tr','depth' + Math.min(depth,3));
    const title = make('td');
    const wrap = make('div','link-name');
    if (parents.has(p.path)) {
      const btn = make('button','caret','›');
      btn.setAttribute('aria-expanded', String(!collapsed.has(p.path)));
      btn.setAttribute('aria-label', (collapsed.has(p.path) ? 'Expand ' : 'Collapse ') + p.label);
      btn.dataset.path = p.path;
      btn.onclick = () => {
        if (collapsed.has(p.path)) collapsed.delete(p.path);
        else collapsed.add(p.path);
        render();
        [...tree.querySelectorAll('.caret')].find(b => b.dataset.path === p.path)?.focus({preventScroll:true});
      };
      wrap.append(btn);
    } else wrap.append(make('span','leaf','—'));
    const link = make('a','open',p.label);
    link.href = p.path;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    wrap.append(link);
    title.append(wrap);
    const url = make('td','url',p.path + (p.redirect ? ' → ' + p.redirect : ''));
    const tools = make('td','tools');
    const view = link.cloneNode();
    view.className = 'view';
    view.textContent = 'View';
    view.setAttribute('aria-label','View ' + p.label);
    const copy = make('button','','Copy link');
    copy.setAttribute('aria-label','Copy link to ' + p.label);
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(link.href); notify('Link copied'); }
      catch { notify('Open the page to copy its address.'); }
    };
    tools.append(view,copy);
    entry.append(title,url,make('td','',p.group),tools);
    tree.append(entry);
    if (!collapsed.has(p.path)) items.filter(c => c.parent === p.path).forEach(c => draw(c,depth+1));
  }
  for (const group of categories.slice(1)) items.filter(p => p.group === group && !p.parent).forEach(p => draw(p,0));
  if (!matches.length) {
    const tr = make('tr'), td = make('td','', 'No pages found.');
    td.colSpan = 4;
    tr.append(td);
    tree.append(tr);
  }
}
form.onsubmit = async event => {
  event.preventDefault();
  if (submit.disabled) return;
  submit.disabled = true;
  byId('message').textContent = 'Signing in…';
  const controller = new AbortController();
  request = controller;
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch(api,{
      method:'POST', credentials:'omit', cache:'no-store', redirect:'error',
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ username: byId('name').value.trim(), password: password.value }),
      signal:controller.signal
    });
    if (response.status === 401) {
      byId('message').textContent = 'Check your username and password.';
      password.focus();
      return;
    }
    if (response.status === 429) {
      byId('message').textContent = 'Please wait a minute before signing in again.';
      return;
    }
    if (!response.ok) throw Error();
    const data = await response.json();
    if (!data.pages?.length || data.pages.some(p => !/^[/][a-z0-9./-]*$/i.test(p.path) || p.path.startsWith('//')) || controller.signal.aborted) throw Error();
    pages = data.pages;
    byId('login').hidden = true;
    portal.hidden = false;
    expireAt = Date.now() + 20 * 60 * 1000;
    setup();
    touch();
  } catch {
    signOut('Could not reach the studio. Please try again in a minute.');
  } finally {
    password.value = '';
    hidePassword();
    clearTimeout(timeout);
    request = null;
    submit.disabled = false;
  }
};
byId('show').onclick = () => {
  if (password.type === 'password') {
    password.type = 'text';
    byId('show').setAttribute('aria-label','Hide password');
    byId('show').setAttribute('aria-pressed','true');
  } else hidePassword();
};
query.oninput = () => { collapsed.clear(); render(); };
byId('search').onsubmit = e => { e.preventDefault(); query.oninput(); };
byId('overview').onclick = () => showView(false);
byId('sitemap').onclick = () => select('All');
byId('burger').onclick = () => menu(!portal.classList.contains('mobile-open'));
byId('shade').onclick = () => menu(false);
document.addEventListener('keydown',e=>{ if(e.key==='Escape') menu(false); });
matchMedia('(max-width:782px)').addEventListener('change',()=>menu(false));
byId('fold').onclick = () => {
  const folded = portal.classList.toggle('folded');
  byId('fold').setAttribute('aria-expanded',String(!folded));
  byId('fold').title = folded ? 'Expand menu' : 'Collapse menu';
  byId('fold').setAttribute('aria-label',byId('fold').title);
};
byId('exit').onclick = () => { signOut(); byId('name').focus(); };
window.addEventListener('pagehide', () => signOut());
document.addEventListener('visibilitychange', () => {
  if (expireAt && Date.now() >= expireAt) timedOut();
});
for (const event of ['keydown','pointerdown','scroll']) window.addEventListener(event,touch,{passive:true});
if (window.self === window.top) submit.disabled = false;
else signOut('Open this page in its own tab.');
