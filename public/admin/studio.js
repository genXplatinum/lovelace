'use strict';
const byId = id => document.getElementById(id);
const form = byId('credentials');
const submit = form.querySelector('.submit');
const password = byId('password');
const tree = byId('map');
const query = byId('query');
const toggle = byId('toggle');
const api = (['127.0.0.1','localhost'].includes(location.hostname) ? '' : 'https://lovelace-studio-admin.netlify.app') + '/api/';
const letters = byId('letters');
const inboxStatus = byId('inboxStatus');
const moreLetters = byId('moreLetters');
const refreshInbox = byId('refreshInbox');
let token = '', deadline = 0, mailRequest, resumeCheck, before, change = 0;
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
function signOut(message = '', confirmRemote = false) {
  const version = ++change;
  byId('resuming').hidden = true;
  request?.abort();
  resumeCheck?.abort();
  resumeCheck = null;
  clearInbox();
  if (token) {
    const revocation = fetch(api + 'inbox', {
      method:'POST', credentials:'omit', keepalive:true, redirect:'error',
      headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/json' },
      body:JSON.stringify({logout:true}),
    }).then(response => response.status === 204 || response.status === 401).catch(() => false);
    if (confirmRemote) revocation.then(confirmed => {
      if (change === version && !token) byId('message').textContent = confirmed
        ? 'You are signed out.'
        : 'Signed out on this device. Server sign-out was not confirmed. Signing in again ends the previous session.';
    });
  }
  token = '';
  deadline = 0;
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
  expireAt = Math.min(deadline, Date.now() + 20 * 60 * 1000);
  clearTimeout(clock);
  clock = setTimeout(timedOut, Math.max(0, expireAt - Date.now()));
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
function showView(id) {
  menu(false);
  if (id !== 'site') tree.replaceChildren();
  if (id !== 'inbox') clearInbox();
  byId('sections').hidden = id !== 'site';
  for (const [button,section] of [['sitemap','site'],['overview','dashboard'],['enquiries','inbox']]) {
    byId(section).hidden = id !== section;
    if (section === id) byId(button).setAttribute('aria-current','page');
    else byId(button).removeAttribute('aria-current');
  }
  const heading = byId(id).querySelector('h1');
  document.title = heading.textContent + ' ‹ Lovelace Design Studio';
  heading.focus();
  window.scrollTo(0,0);
}
function clearInbox() {
  mailRequest?.abort();
  mailRequest = null;
  letters.replaceChildren();
  inboxStatus.textContent = '';
  before = null;
  moreLetters.hidden = true;
  refreshInbox.disabled = false;
}
function letterCard(item) {
  const card = make('details','letter');
  const head = make('summary');
  const sender = make('span','sender');
  sender.append(make('strong','',item.name),make('span','',item.email));
  const received = new Date(item.received).toLocaleString('en-IN', {
    dateStyle:'medium', timeStyle:'short', timeZone:'Asia/Kolkata',
  });
  head.append(sender,make('span','',item.type || 'Still deciding'),
    make('span','',item.budget || 'Budget not specified'),make('time','',received + ' IST'));
  const body = make('div','letter-body');
  const reply = make('a','secondary','Reply by email');
  const address=typeof item.email==='string'?item.email.split('@'):[];
  if(address.length===2&&address.every(Boolean)){
    reply.href='mailto:'+address.map(encodeURIComponent).join('@')+'?subject='+
      encodeURIComponent('Lovelace Design Studio | '+(item.type||'Your project'));
  }else reply.hidden=true;
  body.append(make('p','',item.message),reply);
  card.append(head,body);
  return card;
}
async function loadInbox(older = false) {
  if (mailRequest || !token || portal.hidden || document.hidden || byId('inbox').hidden) return;
  const controller = new AbortController();
  mailRequest = controller;
  const timeout = setTimeout(() => controller.abort(), 20000);
  inboxStatus.textContent = 'Loading enquiries…';
  refreshInbox.disabled = moreLetters.disabled = true;
  try {
    const res = await fetch(api + 'inbox', {
      method:'POST', cache:'no-store', redirect:'error', credentials:'omit',
      headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/json' },
      body:JSON.stringify(older ? {before} : {}), signal:controller.signal,
    });
    if (mailRequest !== controller) return;
    if (res.status === 401) return timedOut();
    if (!res.ok) throw Error();
    const data = await res.json();
    if (mailRequest !== controller) return;
    const items = data.messages.map(letterCard);
    if (!older) letters.replaceChildren();
    letters.append(...items);
    before = data.before;
    moreLetters.hidden = !before;
    inboxStatus.textContent = data.total ? 'Showing ' + letters.childElementCount + ' of ' + data.total + ' · Newest first' : 'No enquiries yet.';
    if (older) items[0]?.querySelector('summary')?.focus();
  } catch {
    if (mailRequest === controller) inboxStatus.textContent = 'Could not load enquiries. Please try again.';
  } finally {
    clearTimeout(timeout);
    if (mailRequest === controller) {
      mailRequest = null;
      refreshInbox.disabled = moreLetters.disabled = false;
    }
  }
}
function select(group) {
  filter = group;
  query.value = '';
  collapsed.clear();
  render();
  showView('site');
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
    [pages.find(p=>p.path==='/brand-kit/'),'Brand kit'],
    [pages.find(p=>p.label==='Film portfolios'),'View film previews']]) {
    if (!page) continue;
    const a = make('a','',label + ' ↗');
    a.href = page.path;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    links.append(a);
  }
  byId('owner').textContent = 'Howdy, ' + byId('name').value.trim();
  showView('dashboard');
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
  if (window.self !== window.top || submit.disabled) return;
  change++;
  submit.disabled = true;
  byId('message').textContent = 'Signing in…';
  const controller = new AbortController();
  request = controller;
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const response = await fetch(api + 'session',{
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
    if (!/^[a-f0-9]{64}$/.test(data.token || '') || !Number.isFinite(data.expires) || data.expires <= Date.now()) throw Error();
    token = data.token;
    deadline = data.expires;
    pages = data.pages;
    byId('login').hidden = true;
    portal.hidden = false;
    expireAt = Date.now() + 20 * 60 * 1000;
    setup();
    touch();
    if (document.hidden) coverPrivateView();
  } catch {
    signOut('Could not reach the studio. Please try again in a minute.');
  } finally {
    password.value = '';
    hidePassword();
    clearTimeout(timeout);
    request = null;
    submit.disabled = window.self !== window.top;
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
byId('overview').onclick = () => showView('dashboard');
byId('enquiries').onclick = () => { showView('inbox'); loadInbox(); };
refreshInbox.onclick = () => loadInbox();
moreLetters.onclick = () => loadInbox(true);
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
byId('exit').onclick = () => { signOut('Signing out on this device.', true); byId('name').focus(); };
window.addEventListener('pagehide', () => signOut());
// Do not leave customer messages on a backgrounded tab. On return, verify
// the session without fetching any enquiry until the private view is unlocked.
function coverPrivateView() {
  if (!token) return;
  resumeCheck?.abort();
  resumeCheck = null;
  portal.hidden = true;
  byId('resuming').hidden = false;
  clearInbox();
}
async function uncoverPrivateView() {
  if (!token || resumeCheck || !portal.hidden || document.hidden) return;
  if (Date.now() >= deadline) return timedOut();
  const controller = new AbortController(), current = token;
  resumeCheck = controller;
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const result = await fetch(api + 'inbox', {
      method:'POST', credentials:'omit', cache:'no-store', redirect:'error',
      headers:{Authorization:'Bearer '+current,'Content-Type':'application/json'},
      body:JSON.stringify({check:true}), signal:controller.signal,
    });
    if (resumeCheck !== controller || token !== current || document.hidden) return;
    if (result.status === 401 || Date.now() >= deadline) return timedOut();
    if (result.status !== 204) throw Error();
    byId('resuming').hidden = true;
    portal.hidden = false;
    if (!byId('inbox').hidden) loadInbox();
  } catch {
    if (resumeCheck === controller && token === current && !document.hidden)
      signOut('Could not confirm your session. Please sign in again.');
  } finally {
    clearTimeout(timeout);
    if (resumeCheck === controller) resumeCheck = null;
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) coverPrivateView();
  else if (token) uncoverPrivateView();
});
for (const event of ['keydown','pointerdown','scroll']) window.addEventListener(event,touch,{passive:true});
if (window.self === window.top) {
  form.hidden = false;
  submit.disabled = false;
} else {
  form.hidden = true;
  submit.disabled = true;
  signOut('Open this page in its own tab.');
}
