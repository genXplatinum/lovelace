(()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const id=+document.body.dataset.profile,p=profiles[id-1],page=document.body.dataset.page;
 const local='../directors-cut/assets/',movie=key=>key==='cargo'?'../lovelight/cargo.mp4':local+key+'.mp4';
 const assets=key=>key==='car'?'../film-portfolios/assets/car.webp':locationStill(key);
 const image=(key,alt='',lazy=true)=>`<img src="${assets(key)}" alt="${alt}" ${lazy?'loading="lazy"':'fetchpriority="high"'} decoding="async">`;
 const projects=films.concat([{id:'car',title:'Last Light',client:'Vela Motors',type:1,kind:'Commercial',city:'Jaisalmer, Rajasthan',stills:['lens','crew'],alt:'A dark car against the last light in Jaisalmer',story:'The driver had one stretch of open road and a few minutes of evening light. We filmed the rehearsal in the afternoon and saved the wide shot for sunset.',note:'Stay with the car until the last reflection goes.',deliver:'Launch commercial and showroom loop'}]);
 const find=key=>projects.find(f=>f.id===key);
 const list=p.keys.map(find);
 find('cargo').duration='00:12';
 const url=name=>name==='home'?p.home:p.pages+name+'.html';
 const svg=(d,v='0 0 24 24')=>`<svg aria-hidden="true" viewBox="${v}">${d}</svg>`;
 const arrow=svg('<path d="M2 12h19m-8-8 8 8-8 8"/>');
 const up=svg('<path d="M4 20 20 4M4 4h16v16"/>');
 const tri=svg('<path d="M5 2v20l17-10z" fill="currentColor" stroke="none"/>');
 const x=svg('<path d="M4 4l16 16M20 4 4 20"/>');
 const menu=svg('<path d="M1 8h22M1 16h22"/>');
 const logo=[
  svg('<path d="M3 2v29h25M10 2v22h25M17 19V4h21M24 19v-8h11" stroke="currentColor" stroke-width="4" fill="none"/>','0 0 40 34')+'Lovelace Films',
  svg('<g transform="translate(24 24)">'+Array.from({length:12},(_,i)=>`<path d="M0 0C-7 -5 -4 -16 0 -22C5 -16 6 -6 0 0Z" transform="rotate(${30*i})"/>`).join('')+'</g>','0 0 48 48')+'Lace &amp; Light',
  svg('<path d="M1 30 12 2h10l1 13L33 2h10L32 30h-9l5-13-10 13h-3l-1-13-5 13zM38 30 49 2h6L44 30Z" stroke="none" fill="currentColor"/>','0 0 56 32')+'Misterlove Motion',
  svg('<path d="M4 16V4h18M34 14v12H16M13 10h12v10H13Z" stroke-width="4"/>','0 0 38 30')+'Laceframe',
  '<img src="mark.svg?v=4" alt="">Lovelace Pictures',
  '<img src="mark.svg" alt="">Lovelight Films'
 ][id-1];
 const brand=`<a class="brand" href="${p.home}" aria-label="${p.title} home">${logo}</a>`;
 const navLinks=['work','about','services'].map(k=>`<a href="${url(k)}"${page===k?' aria-current="page"':''}>${k[0].toUpperCase()+k.slice(1)}</a>`).join('');
 const header=`<header class="sitebar">${brand}<nav id="links">${navLinks}<button data-reel>Showreel ${tri}</button></nav><button class="write" data-brief>Contact ${up}</button><button id="open-nav" aria-expanded="false" aria-label="Menu" aria-controls="links">${menu}</button></header>`;
 const gallery='../film-portfolios/';
 const footer=`<footer class="outro"><div class="outtop"><a class="footerbrand" href="${p.home}">${p.title}</a><button data-brief>Start a project ${up}</button></div>
 <div class="outlinks"><span>${p.place}, India</span>${navLinks}<a href="${p.home}#journey">Our story</a><button data-reel>Play showreel</button></div>
 <div class="study"><span>Fictional studio, projects and timeline by Lovelace Design Studio</span><a href="../chapters/credits.txt">Credits</a><a href="${gallery}">All designs</a><a href="${gallery}#choose${id}">Choose this design ${up}</a></div></footer>`;
 const number=n=>String(n).padStart(2,'0');
 const tab=(f,large=false)=>`<a class="piece ${large?'wide':''}" href="#film/${f.id}"><figure>${image(f.id,f.alt)}${f.duration?`<span>${tri} ${f.duration}</span>`:''}</figure><div><h3>${f.title}</h3>${up}</div><p>${f.client} &nbsp; / &nbsp; ${f.kind}</p></a>`;
 const reel=(txt='Studio reel')=>`<button data-reel class="reel-link"><i>${tri}</i>${txt}<span>${p.duration}</span></button>`;
 const controls=`<div class="choose"><button aria-label="Previous film" data-move="-1">${arrow}</button><span class="count"></span><button aria-label="Next film" data-move="1">${arrow}</button></div>`;
 function cards(arr){return arr.map(f=>tab(f)).join('')}
 const homeWork=`<section class="homework"><div class="rowhead"><h2>${['Recent work','From the archive','More work','Other films'][id-1]}</h2><a href="${url('work')}">All work ${arrow}</a></div><div class="homegrid">${cards(list.slice(1,id===2||id===3?3:4))}</div></section>`;
 const hero={
  1:`<section class="cinema stage" aria-label="Featured projects">
   <div class="cover"></div><div class="filmdata"><p class="job"></p><h1 aria-live="polite"></h1><button class="view-clip"></button></div>
   <div class="cinema-bottom"><a class="read" href="#film/steel">About the film ${up}</a><div class="reelshots"></div>${controls}</div>
   </section>`,
  2:`<section class="courtyard">
   <div class="lighthead"><span>Films from Jaipur</span><h1>Lace &amp; Light</h1><span>Brand films &amp; documentaries</span></div>
   <figure>${image('palace',find('palace').alt,false)}
    <button class="palace-watch" aria-label="Play A House of Light" data-watch="palace">${tri}</button>
   </figure>
   <div class="palace-caption"><a href="#film/palace"><h2>A House of Light ${up}</h2><span>Aroha Hotels &nbsp; / &nbsp; Brand film</span></a><span class="pen">Jodhpur, Rajasthan</span></div></section>
   <section class="letter"><div>${image('arches','The arches on the hotel terrace')} ${image('pool','The pool in the early light')}</div><div><h2>From the courtyard</h2><p>We sat on the steps before breakfast and watched a patch of light cross the courtyard. By the time it reached the pool, we knew where to put the camera.</p><a href="${url('about')}">Arun Mehra, director ${up}</a></div></section>`,
  3:`<section class="kinetic stage" aria-label="Director’s selection">
   <div class="sportbody"><div class="tracktitle"><p class="job"></p><h1 aria-live="polite"></h1><a class="read" href="#film/runner">View project ${up}</a></div><div class="sportpic"><div class="cover"></div><button data-reel class="trackplay">${tri} Director’s reel <span>${p.duration}</span></button></div></div>
   <div class="sportfoot"><span>Directed by ${p.director}</span><div class="traces"></div>${controls}</div></section>`,
  4:`<section class="nautical stage" aria-label="Featured work"><div class="deck">
   <div class="copy"><p class="job"></p><h1 aria-live="polite"></h1><p class="decktext"></p><button class="view-clip"></button></div>
   <a class="cover read" href="#film/cargo" aria-label="Open project"></a></div>
   <div class="deckfoot">${controls}<div class="decklist"></div></div></section>
   <section class="intro4"><p>Bengaluru, India</p><div><h2>A day on site with our crew.</h2><p>We film on factory floors, hospital wards and ships. Before we schedule a shoot, we ask your team when we can work without getting in the way.</p><a href="${url('services')}">Our services ${arrow}</a></div></section>`
 };
 function about(){
  return `<section class="inside about-head"><h1>${id===4?'About Laceframe':'About'}</h1><p>${p.mission}</p></section>
   <section class="biography"><figure>${image(p.about,'A still from the studio’s work',false)}</figure><div><h2>${p.director}</h2><small>Director, ${p.place}</small><p>${p.bio}</p><p>${p.focus}</p>${reel('Showreel')}</div></section>
   <section class="notebook"><div><h2>Director’s note</h2><p>${p.note}</p><a href="${p.home}#journey">Read our story ${arrow}</a></div><figure>${image(p.image,find(p.image).alt)}</figure></section>
   <section class="crosslinks"><a href="${url('work')}">See our work ${arrow}</a><a href="${url('services')}">Our services ${arrow}</a></section>`;
 }
 function services(){
  return `<section class="inside"><h1>${id===4?'Film services':'Services'}</h1><p>${p.what}</p></section>
   <div class="offers">${p.services.map((i,j)=>{
    const [name,desc,result,key]=serviceList[i];return `<article><figure>${image(key,find(key).alt,j>1)}</figure><div><h2>${name}</h2><p>${desc}</p><details><summary>What you get</summary><p>${result}</p></details><a href="${url('work')}#film/${key}">See ${find(key).title} ${up}</a></div></article>`
   }).join('')}</div>
   <section class="brief-info"><h2>Before we quote</h2><div><p>Tell us who will watch the film, where we can shoot and when you need the final cut. If you have a budget in mind, include it. We’ll work out crew, travel and edit costs separately.</p><button class="text-link" data-brief>Write a brief ${up}</button></div></section>`;
 }
 function work(){
  return `<section class="inside"><h1>${id===4?'Our work':'Work'}</h1>${reel('Play showreel')}</section>
   <section class="archive"><div class="filter" role="group" aria-label="Filter work">${['All films','Corporate','Brand','Documentary'].map((n,i)=>`<button data-filter="${i}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
   <div class="items">${cards(list)}</div><p class="visually" aria-live="polite"></p></section>`;
 }
 const home=page==='home';
 $('#film-site').innerHTML=`${header}<main>${home?hero[id]+homeWork+'<div id="journey"></div>':({work,services,about})[page]()}</main>${footer}`;
 if(home)tellJourney();
 const dialog=$('#watch-room');
 function show(cls,name,html){
  dialog.className=cls;dialog.setAttribute('aria-label',name);
  dialog.innerHTML=`<button aria-label="Close" class="exit">${x}</button>`+html;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;$('.exit').focus({preventScroll:true});
 }
 function watch(key){
  const f=find(key);const title=f?f.title:p.title+' showreel';
  show('video-box',title,`<video controls muted autoplay playsinline aria-label="${title}, silent sample" src="${f?movie(key):p.reel}"></video><div><span>${title}</span><small>Silent sample</small>${f?`<button data-info="${key}">Film details ${up}</button>`:''}</div>`);
 }
 function detail(f){
  const next=list[(list.indexOf(f)+1)%list.length];
  show('case',f.title,`<figure>${image(f.id,f.alt,false)}${f.duration?`<button class="playcase" aria-label="Play preview" data-watch="${f.id}">${tri}</button>`:''}</figure><article>
  <span>${f.client} &nbsp; / &nbsp; ${f.city}</span><h2>${f.title}</h2>
  <div><div><p>${f.story}</p><h3>What we made</h3><p>${f.deliver}</p></div><aside>Director’s note<p>${f.note}</p></aside></div></article>
  <div class="rush">${f.stills.map(k=>image(k,'Still from '+f.title)).join('')}</div><div class="nextbar"><button data-brief>Plan a film ${up}</button><button data-info="${next.id}">Next project ${arrow}</button></div>`);
 }
 function brief(){
  show('enquiry','Start a project',`<form><h2>Start a project</h2><label>Company<input name="Company" autocomplete="organization" required maxlength="105"></label><label>Type of film<select name="Film">${p.services.map(n=>`<option>${serviceList[n][0]}</option>`).join('')}<option>Something else</option></select></label>
  <label>Location and dates<input name="Shoot" maxlength="145" placeholder="Where and when?"></label>
  <label>What would you like to film?<textarea name="Brief" maxlength="1900" required placeholder="Who will watch it? What should they know by the end?"></textarea></label>
  <p>This demo saves your brief on this device. Nothing is sent.</p><button>Save brief ${arrow}</button><span role="status"></span></form>`);
  $('dialog form').onsubmit=e=>{
   e.preventDefault();
   const body=[p.title,...[...new FormData(e.target)].filter(([,v])=>v.trim()).map(([k,v])=>k+'\n'+v.trim())].join('\n\n');
   const a=document.createElement('a');a.download=p.title+' brief.txt';a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),8000);$('form [role=status]').textContent='Your download has started.';
  };
 }
 const slides=id===4?['cargo','surgeon','monsoon'].map(find):list.slice(0,4);
 let active=0;
 const stage=$('.stage');
 function choose(index){
  active=(index+slides.length)%slides.length;
  const f=slides[active];
  stage.dataset.film=f.id;
  $('.job').textContent=f.client+'   /   '+f.kind;
  $('h1').textContent=f.title;
  if(id===3){
   const lines=[['Off the','Mark'],['Last','Light'],['Made of','Steel'],['The last','thread']][active];
   $('h1').innerHTML=lines.map(word=>'<span>'+word+'</span>').join(' ');
  }
  $('.cover').innerHTML=image(f.id,f.alt,false);
  $('.read').href='#film/'+f.id;
  $('.read').setAttribute('aria-label','About '+f.title);
  $('.count').textContent=number(active+1)+' / '+number(slides.length);
  if($('.view-clip')){
   const b=$('.view-clip');
   b.innerHTML=f.duration?`<i>${tri}</i> Watch preview <small>${f.duration}</small>`:id===1?`<i>${tri}</i> Studio reel <small>${p.duration}</small>`:`View project ${up}`;
   b.onclick=()=>{if(f.duration)watch(f.id);else if(id===1)watch();else location.hash='film/'+f.id};
  }
  if(id===4){
   $('.decktext').textContent=['A ship has one tide to clear Mundra. We follow the people who get it out of port.','A registrar walks new recruits through the first few minutes of a shift in Bengaluru.','Two engineers take us up to the turbines in Kutch before the first rains close the road.'][active];
  }
  const row=$('.reelshots,.traces,.decklist');
  if(!row.children.length)row.innerHTML=slides.map((entry,i)=>`<button data-slide="${i}" aria-label="Show ${entry.title}">${id===3?'':image(entry.id,'',false)}${id===4?`<span>${entry.client}</span>`:''}</button>`).join('');
  [...row.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(active===i)));
 }
 if(stage){
  choose(0);
  let start;
  stage.addEventListener('touchstart',e=>{start=e.changedTouches[0]},{passive:true});
  stage.addEventListener('touchend',e=>{
   if(!start)return;
   const end=e.changedTouches[0],dx=end.clientX-start.clientX;
   if(Math.abs(dx)>50&&Math.abs(dx)>1.4*Math.abs(end.clientY-start.clientY))choose(active-Math.sign(dx));
   start=null;
  },{passive:true});
 }
 function openMenu(state){
  $('#open-nav').setAttribute('aria-expanded',String(state));$('#open-nav').innerHTML=state?x:menu;
  $('.sitebar').classList.toggle('expanded',state);
 }
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')openMenu(false);
  if(!stage||dialog.open||e.altKey||e.ctrlKey||e.metaKey||scrollY>innerHeight*.55)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft')choose(active+(e.key==='ArrowLeft'?-1:1));
 });
 document.addEventListener('click',e=>{
  const a=e.target.closest('a,button');
  if(a?.id==='open-nav')return openMenu(!$('.sitebar').classList.contains('expanded'));
  if($('.sitebar').classList.contains('expanded'))openMenu(false);
  if(!a)return;
  const d=a.dataset;
  if(a.classList.contains('exit'))dialog.close();
  else if('reel'in d)watch();
  else if('watch'in d)watch(d.watch);
  else if('brief'in d)brief();
  else if('info'in d){
   history.replaceState(null,'','#film/'+d.info);detail(find(d.info));
  }
  else if('move'in d)choose(active+Number(d.move));
  else if('slide'in d)choose(+d.slide);
  else if('filter'in d){
   all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===a)));
   const matches=list.filter(f=>+d.filter===0||f.type===+d.filter-1);
   $('.items').innerHTML=cards(matches);$('.visually').textContent=matches.length+' films';
  }
 });
 dialog.onclose=()=>{
  dialog.replaceChildren();
  if(location.hash.startsWith('#film/'))history.replaceState(null,'',location.pathname+location.search);
 };
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dialog.close();
 });
 function route(){
  const f=location.hash.startsWith('#film/')?find(location.hash.slice(6)):null;
  if(f)detail(f);
  else if(dialog.open)dialog.close();
 }
 window.addEventListener('hashchange',route);route();
})();
