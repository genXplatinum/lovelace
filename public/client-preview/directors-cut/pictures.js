const $ = selector => document.querySelector(selector);
const svg = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const asset = id => 'assets/'+id+'.webp';
const byId = id => films.find(f=>f.id===id);
const portfolio = $('.films'), dialog = $('#viewer');
const featured=films.slice(0,3);
let current=0, sequence=0;
function dots() {
 $('#steps').innerHTML=featured.map((f,i)=>'<button data-pick="'+i+'" aria-label="Show '+f.title+'" aria-pressed="'+(i===current)+'"></button>').join('');
}
dots();
async function feature(index) {
 const ticket=++sequence;
 current=(index+featured.length)%featured.length;
 const f=featured[current],next=new Image();
 next.className='arriving';
 next.alt=f.alt;
 next.src=asset(f.id);
 try {await next.decode()}catch{return}
 if(ticket!==sequence) return;
 const box=$('.scenery');
 const previous=Array.from(box.children);
 box.append(next);
 next.getBoundingClientRect();
 next.classList.remove('arriving');
 setTimeout(()=>previous.forEach(el=>el.remove()),700);
 $('.screen').dataset.id=f.id;
 const parts=f.title.split(' '),last=parts.pop();
 $('#feature h1').innerHTML=parts.join(' ')+'<br>'+last;
 $('.client').innerHTML=f.client+' <span></span> '+f.kind;
 $('#watch').dataset.watch=f.id;
 $('#watch small').textContent=f.duration;
 $('.location span').textContent=f.city;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  $('#feature').animate([{opacity:.15,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:435,easing:'ease-out'});
  $('.location').animate([{opacity:0},{opacity:1}],{duration:550});
 }
 [...$('#steps').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
}
$('#next').onclick=()=>feature(current+1);
$('#prev').onclick=()=>feature(current-1);
let start;
$('.screen').addEventListener('touchstart',e=>{start=e.changedTouches[0]}, {passive:true});
$('.screen').addEventListener('touchend',e=>{
 const end=e.changedTouches[0];if(!start)return;
 const dx=end.clientX-start.clientX;
 if(Math.abs(dx)>50&&Math.abs(dx)>1.4*Math.abs(end.clientY-start.clientY))feature(current-(Math.sign(dx)));
 start=null;
},{passive:true});
const order=['steel','palace','surgeon','monsoon','loom','runner','cargo','founder','tea'];
const thumbs = ['steel','palace','runner'];
function filter(n=0){
 const chosen=order.map(byId).filter(f=>n===0||f.type===n-1);
 portfolio.innerHTML=chosen.map(f=>`<a class="tile" href="#film-${f.id}" aria-label="Explore ${f.title}, ${f.client}">
  <span class="art"><img src="${asset(f.cover+(thumbs.includes(f.cover)?'-small':''))}" alt="" loading="lazy" decoding="async"><span class="playtip">${svg('upRight')}</span></span>
  <span class="heading"><strong>${f.title}</strong>${svg('upRight')}</span><span class="caption">${f.client} &nbsp; / &nbsp; ${f.kind}</span></a>`).join('');
 $('#count').textContent=chosen.length+' films';
 [...$('#filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
}
filter();
[...$('#filters').children].forEach((b,i)=>b.onclick=()=>filter(i));
function menu(open){
 $('#toggle').setAttribute('aria-expanded',String(open));
 $('#toggle').setAttribute('aria-label',open?'Close navigation':'Open navigation');
 $('#navigation').classList.toggle('shown',open);
}
$('#toggle').onclick=()=>menu($('#toggle').getAttribute('aria-expanded')==='false');
function present(type,title,html){
 dialog.className=type;
 dialog.setAttribute('aria-label',title);
 dialog.innerHTML='<button class="exit" aria-label="Close">'+svg('close')+'</button>'+html;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTo({top:0,behavior:'instant'});
 $('.exit').focus({preventScroll:true});
}
function watch(key){
 const film=byId(key);
 const title=film?film.title:'Studio showreel';
 const extra=film?'<button class="more" data-project="'+key+'">About the film '+svg('upRight')+'</button>':'';
 present('cinema',title,`<div class="cinemabar"><p>${title} &nbsp; <span>Silent preview</span></p>${extra}</div>
 <video controls autoplay muted playsinline aria-label="${title} — silent preview" src="assets/${key}.mp4"></video>`);
}
function project(f) {
 const next=films[(films.indexOf(f)+1)%films.length];
 present('project',f.title,`<div class="heroimage"><img src="${asset(f.id)}" alt="${f.alt}">
 ${f.duration?'<button class="explore" data-watch="'+f.id+'" aria-label="Watch preview"><span class="circle">'+svg('play')+'</span></button>':''}</div>
 <article class="story"><p class="label">${f.client} &nbsp; / &nbsp; ${f.city}</p><h2>${f.title}</h2>
 <div class="notes"><p>${f.story}</p><div><small>Director’s note</small>${f.note}</div></div>
 <dl><dt>Deliverables</dt><dd>${f.deliver}</dd></dl></article>
 <div class="strip">${f.stills.map(k=>'<img src="'+asset(k)+'" alt="Production still from '+f.title+'">').join('')}</div>
 <div class="nextline"><button data-enquire class="more">Discuss a film ${svg('upRight')}</button>
 <button data-project="${next.id}">Next film &nbsp; / &nbsp; ${next.title}</button></div>`);
}
function openProject(id) {
 const f=byId(id);
 if(!f)return;
 history.replaceState(null,'','#film-'+f.id);
 project(f);
}
function brief() {
 present('brief','Project brief',`<form><h2>Start a project</h2>
 <label>Company<input name="Company" autocomplete="organization" placeholder="Company name" required maxlength="95"></label>
 <label>Film type<select name="Film type"><option>Corporate film</option><option>Brand film</option><option>Documentary</option><option>Not sure yet</option></select></label>
 <label>Location and dates<input name="Location and dates" placeholder="Where and when?" maxlength="140"></label>
 <label>About the film<textarea required maxlength="1800" name="Brief" placeholder="Who will see the film? What should they take away?"></textarea></label>
 <div class="submit"><button class="cta">Save brief</button><button class="more" value="copy">Copy text</button></div>
 <p>This is a sample form. Save the brief on your device or copy it to share. Nothing is sent.</p>
 <p role="status" class="notice"></p></form>`);
 const form=$('.brief form');
 form.onsubmit=async e=>{
  e.preventDefault();
  const lines=[...new FormData(form)].filter(([,v])=>v.trim()).map(([k,v])=>k+' — '+v.trim());
  const text=['Film brief for Lovelace Pictures','',...lines].join('\n');
  const msg=form.querySelector('.notice');
  if(e.submitter?.value==='copy') {
   try{await navigator.clipboard.writeText(text);msg.textContent='Copied to your clipboard.'}catch{
    const manual=document.createElement('textarea');manual.value=text;manual.readOnly=true;
    msg.textContent='Select and copy your brief below.';msg.append(manual);manual.select();
   }
  }else{
   const link=document.createElement('a');link.download='Lovelace-Pictures-Brief.txt';
   link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));link.click();
   setTimeout(()=>URL.revokeObjectURL(link.href),8000);msg.textContent='Your brief is ready to download.';
  }
 };
}
document.addEventListener('click',e=>{
 const act=e.target.closest('a,button');
 if(!e.target.closest('#toggle'))menu(false);
 if(!act)return;
 if(act.hasAttribute('data-pick'))feature(Number(act.dataset.pick));
 else if(act.dataset.watch)watch(act.dataset.watch);
 else if(act.dataset.project)openProject(act.dataset.project);
 else if(act.hasAttribute('data-enquire'))brief();
 else if(act.classList.contains('exit'))dialog.close();
});
dialog.addEventListener('close',()=>{
 dialog.replaceChildren();
 if(location.hash.startsWith('#film-'))history.replaceState(null,'','#films');
});
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const b=dialog.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if(dialog.open||e.altKey||e.metaKey||e.ctrlKey||scrollY>innerHeight*.55)return;
 if(e.key==='ArrowLeft')feature(current-1);
 if(e.key==='ArrowRight')feature(current+1);
});
function route(){
 const f=location.hash.startsWith('#film-')?byId(location.hash.slice(6)):null;
 if(f)project(f);else if(dialog.open)dialog.close();
}
window.addEventListener('hashchange',route);
route();
