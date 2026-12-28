const $ = selector=>document.querySelector(selector);
const icon = id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const base = '../directors-cut/assets/';
const order = ['palace','steel','cargo','founder','tea','runner','loom','surgeon','monsoon'];
const groups = ['Hospitality','Industry','Industry','People','Environment','Sport','People','Health','Environment'];
const items = order.map((id,i)=>({
 ...films.find(f=>f.id===id), subject:groups[i],
 thumb:base+id+(['palace','steel','monsoon','runner'].includes(id)?'-small':'')+'.webp'
}));
items[2].duration='00:12';
const film = id=>items.find(f=>f.id===id);
const dialog=$('#view');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const save=!!navigator.connection?.saveData;
let still=reduce.matches||save;
const visible=new Set();
function feature(f,index){
 $('.readout').innerHTML='<strong>'+f.title+'</strong><small>'+f.client+' &nbsp; / &nbsp; '+f.kind+'</small>';
 $('.counter b').textContent=String(index+1).padStart(2,'0');
 $('.feature .round').innerHTML=icon(f.duration?'play':'ne');
 $('.feature').setAttribute('aria-label',(f.duration?'Play preview of ':'View ')+f.title);
 $('.feature').onclick=()=>showFilm(f);
}
function showFilm(f){
 if(f.duration)screening(f.id);
 else details(f);
}
const strip=createProjection($('#projection'),items,feature,showFilm);
$('#left').onclick=()=>strip.step(-1);
$('#right').onclick=()=>strip.step(1);
function setMenu(open){
 $('#burger').setAttribute('aria-expanded',String(open));
 $('#menu').classList.toggle('open',open);
}
$('#burger').onclick=()=>setMenu(!$('#menu').classList.contains('open'));
function motion(){
 const active=!document.hidden&&!dialog.open;
 strip.show(active&&visible.has($('#top')));
 strip.pause(still);
 document.body.classList.toggle('still',still);
 for(const button of [$('#motion'),$('#pauseIntro')]){
  button.innerHTML=icon(still?'play':'pause');
  button.setAttribute('aria-label',still?'Resume motion':'Pause motion');
 }
 for(const video of document.querySelectorAll('[data-src]')){
  if(active&&!still&&visible.has(video.closest('section'))){
   if(!video.hasAttribute('src'))video.src=video.dataset.src;
   video.muted=true;video.play().then(()=>video.classList.add('running')).catch(()=>{});
  }else video.pause();
 }
}
const observer=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target);
 motion();
});
observer.observe($('#opening'));observer.observe($('#top'));
$('#pauseIntro').onclick=$('#motion').onclick=()=>{still=!still;motion()};
reduce.addEventListener('change',()=>{still=reduce.matches;motion()});
document.addEventListener('visibilitychange',motion);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')setMenu(false);
 if(dialog.open||!visible.has($('#top'))||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowLeft')strip.step(-1);
 if(e.key==='ArrowRight')strip.step(1);
});
let format=0;
const input=$('#query'),subject=$('#subject'), grid=$('#grid');
for(const group of [...new Set(groups)].sort())subject.add(new Option(group,group));
function render(){
 const term=input.value.trim().toLowerCase();
 const results=items.filter(f=>(!format||format===f.type+1)&&(!subject.value||f.subject===subject.value)
  &&[f.title,f.client,f.kind,f.subject,f.city].join(' ').toLowerCase().includes(term));
 grid.innerHTML=results.map(f=>`<a class="tile" href="#film/${f.id}">
  <figure><img src="${f.thumb}" alt="${f.alt}" loading="lazy" decoding="async">${f.duration?'<span>'+icon('play')+f.duration+'</span>':''}</figure>
  <h3>${f.title}</h3><p>${f.client}</p><p>${f.kind}</p>${icon('ne')}
 </a>`).join('');
 $('#empty').hidden=!!results.length;
 $('#results').textContent=results.length+(results.length===1?' film':' films');
 $('#work sup').textContent=String(results.length).padStart(2,'0');
 [...$('#types').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===format)));
}
[...$('#types').children].forEach((b,i)=>b.onclick=()=>{format=i;render()});
input.oninput=render;subject.onchange=render;
$('#empty button').onclick=()=>{format=0;input.value=subject.value='';render();input.focus()};
grid.addEventListener('pointermove',e=>{
 const el=e.target.closest('.tile');
 if(still||!el||e.pointerType!=='mouse')return;
 const box=el.getBoundingClientRect();
 el.style.setProperty('--rx',(0.5-(e.clientY-box.top)/box.height)*7+'deg');
 el.style.setProperty('--ry',((e.clientX-box.left)/box.width-.5)*8+'deg');
});
grid.addEventListener('pointerout',e=>{
 const el=e.target.closest('.tile');
 if(el&&!el.contains(e.relatedTarget))el.removeAttribute('style');
});
render();
function present(type,title,content){
 dialog.className=type;
 dialog.setAttribute('aria-label',title);
 dialog.innerHTML='<button id="exit" class="round" aria-label="Close">'+icon('close')+'</button>'+content;
 if(!dialog.open)dialog.showModal();
 $('#exit').focus({preventScroll:true});dialog.scrollTop=0;
 motion();
}
function screening(id){
 const f=film(id);
 const path=['cargo','reel'].includes(id)?'':base;
 const name=f?f.title:'Lovelight Films';
 const more=f?'<button data-film="'+id+'">About the film '+icon('ne')+'</button>':'';
 present('screening',name,`<video controls autoplay muted playsinline aria-label="${name}, silent preview" src="${path+id}.mp4"></video>
 <div class="bar"><p>${name} <small>Silent ${f?'preview':'showreel'}</small></p>${more}</div>`);
}
function details(f){
 const next=items[(items.indexOf(f)+1)%items.length];
 history.replaceState(null,'','#film/'+f.id);
 present('project',f.title,`<div class="frame"><img alt="${f.alt}" src="${base+f.id}.webp">
 ${f.duration?'<button data-play="'+f.id+'"><span class="round">'+icon('play')+'</span> Watch preview</button>':''}</div>
 <article><p class="caps">${f.client}<i></i>${f.kind}</p>
 <h2>${f.title}</h2><p class="location">${f.city}</p>
 <div class="pair"><div><p>${f.story}</p><h3>What we made</h3><p>${f.deliver}</p></div>
 <aside>Director’s note<p>${f.note}</p></aside></div></article>
 <div class="rushes">${f.stills.map(k=>'<img src="'+base+k+'.webp" alt="Still from '+f.title+'">').join('')}</div>
 <div class="bar"><button data-brief>Plan a film ${icon('ne')}</button><button data-film="${next.id}">Next film &nbsp; ${icon('arrow')}</button></div>`);
}
function brief(){
 present('brief','Start a project',`<form><h2>Start a project</h2>
 <label>Your company<input name="Company" maxlength="100" autocomplete="organization" required></label>
 <label>Who will watch the film?<input name="Audience" maxlength="180" placeholder="Investors, customers, new recruits" required></label>
 <label>Where and when do you want to shoot?<input name="Shoot" maxlength="140" placeholder="Location and dates"></label>
 <label>What do you want to film?<textarea name="Brief" maxlength="2000" placeholder="Tell us what you have in mind." required></textarea></label>
 <p>This demo saves the brief on your device. Nothing gets sent.</p>
 <div class="pair"><button class="enquire">Save brief</button><button value="copy">Copy text</button></div><p role="status"></p></form>`);
 const form=$('dialog form');
 form.onsubmit=async e=>{
  e.preventDefault();
  const note=form.querySelector('[role=status]');
  const body=['Lovelight Films',...[...new FormData(form)].filter(([,v])=>v.trim()).map(([k,v])=>k+'\n'+v.trim())].join('\n\n');
  if(e.submitter?.value==='copy'){
   try{await navigator.clipboard.writeText(body);note.textContent='Copied.'}catch{
    const field=document.createElement('textarea');field.value=body;field.readOnly=true;
    note.textContent='Select and copy your brief.';note.append(field);field.select();
   }
  }else{
   const link=document.createElement('a');
   link.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
   link.download='Lovelight Films Brief.txt';link.click();
   setTimeout(()=>URL.revokeObjectURL(link.href),8000);note.textContent='Your download has started.';
  }
 };
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!e.target.closest('#burger'))setMenu(false);
 if(!b)return;
 if(b.id==='exit')dialog.close();
 else if(b.dataset.play)screening(b.dataset.play);
 else if(b.dataset.film)details(film(b.dataset.film));
 else if(b.hasAttribute('data-brief'))brief();
});
dialog.addEventListener('close',()=>{
 dialog.replaceChildren();
 if(location.hash.startsWith('#film/'))history.replaceState(null,'',location.pathname+location.search+(scrollY>=$('#work').offsetTop-innerHeight*.4?'#work':scrollY>innerHeight*.4?'#top':''));
 motion();
});
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
function route(){
 const f=location.hash.startsWith('#film/')?film(location.hash.slice(6)):null;
 if(f)details(f);else if(dialog.open)dialog.close();
}
window.addEventListener('hashchange',route);route();
