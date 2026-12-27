const work={
 steel:['Made of Steel','Vardhan Metals','Industrial film','Jamshedpur','The crew coming off the night shift meets the team starting at six. Between them, a single pour goes from furnace to rolling mill.','Plant film and induction cut','fire','Industry'],
 wind:['Where the Wind Turns','Aira Power','Corporate film','Kutch','At the start of the monsoon, the maintenance team has a short window to reach the ridge. We follow two engineers on the climb.','Investor film and field interviews','hills','Energy'],
 palace:['A House of Light','Aroha Hotels','Brand film','Jodhpur','The staff at Aroha know the hour by the shadows on the courtyard wall. We filmed the same stretch of sandstone from the first walk to breakfast until the pool went still.','Launch film and three short portraits','arches','Hospitality'],
 surgeon:['Before the First Call','Savera Health','Recruitment film','Bengaluru','A registrar talks through the first few minutes of her shift. The film follows the small exchanges between nurses and surgeons before the first patient arrives.','Careers film and vertical edits','glass','Healthcare'],
 runner:['Off the Mark','Relay Athletics','Commercial','Patiala','A sprinter gets ten seconds of attention and spends most of the year practising the start. We built the campaign around the first three steps.','Launch spot and six-second cut','track','Sport'],
 founder:['The Second Office','Meridian Works','Founder portrait','Gurugram','A founder walks through the new office before the desks arrive. She remembers the first room she rented and the people who took a chance on it.','Founder interview and town hall edit','glass','Finance'],
 loom:['The Last Thread','Kora Textiles','Short documentary','Varanasi','When a length of silk comes off the loom, the last thread is cut by hand. We spent a week with a father and daughter preparing their first collection together.','Exhibition film and artisan portrait','threads','Design'],
 tea:['First Flush','Cloudbank Estates','Estate film','Munnar','The morning begins with a walk up the hill. Pickers and tasters explain what they look for in the first leaves of the season.','Estate film and retail loop','loom','Agriculture'],
 cargo:['A Tide to Keep','Sealine Freight','Corporate film','Mundra','One vessel, a narrow tide window and two crews working from opposite ends of the port. The story follows the handover from land to sea.','Trade show loop and corporate film','glass','Logistics'],
 car:['Last Light','Vela Motors','Commercial','Jaisalmer','We had a short run of open road and the last light of the day. The camera stayed beside the car until its outline disappeared into the dunes.','Launch commercial and showroom loop','lens','Automotive']
}
const sets=[[],['steel','wind','surgeon','cargo','founder','runner'],['palace','loom','tea','founder'],['runner','car','steel','loom','founder'],['wind','surgeon','cargo','founder','steel','tea']]
const works=sets[id],studio=names[id],dur=['','00:16','00:22','00:13','00:17'][id]
const marks=[null,
svg('<path fill="currentColor" d="M0 0h10v27h24v10H0zM15 0h10v12h13v10H15z"/>','0 0 38 37'),
svg('<g stroke="currentColor" fill="none" stroke-width="1.1"><path d="M20 0Q21 19 35 20Q21 21 20 40Q19 21 5 20Q19 19 20 0Z"/><circle cx="20" cy="20" r="12"/></g>','0 0 40 40'),
svg('<path d="M0 28V0h8l7 14 7-14h8v28h-8V14l-7 13L8 14v14zM33 0h8v28h-8z" fill="currentColor"/>','0 0 41 28'),
svg('<path fill="currentColor" d="m0 31 10-28h8L8 31zm12 0L22 3h8L20 31zm12 0 6-17h9l-6 17z"/>','0 0 39 34')]
const mark=`<a class="brand" href="#top">${marks[id]}${['','Lovelace Films','Lace <i>&amp;</i> Light','Misterlove Motion','laceframe'][id]}</a>`
const nav=(worklabel,info,btn)=>`<header>${mark}<nav id="menu"><a href="#work">${worklabel}</a><a href="#studio">${info}</a><button data-action="reel">Showreel</button></nav><button class="enquire" data-action="brief">${btn}</button><button aria-label="Menu" class="menu icon" aria-controls="menu" aria-expanded="false">${line('M2 8h20M2 16h20')}</button></header>`
const reel=(label='Play showreel')=>`<button class="reel" data-action="reel"><span>${play}</span>${label}<small>${dur}</small></button>`
const chooser=()=>`<div class="choose">${icon(prev,'Previous film','back')}<span id="count"></span>${icon(next,'Next film','fwd')}</div>`
const card=k=>{let [n,c,t,l]=work[k];return `<button class="card" data-film="${k}"><span class="frame">${img(k,n)}<span class="peek">View project</span></span><span class="meta"><strong>${n}</strong><span>${c}</span><small>${id===2?l:t}</small></span></button>`}
const largeCTA=(s)=>`<button class="cta" data-action="brief">${s}</button>`
const sign=s=>`<span class="sign">${s}${svg('<path d="M2 12Q90 -1 240 5Q147 4 76 15" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"/>','0 0 242 17')}</span>`
function cinema(){return `<section class="theatre">${nav('Films','Studio','Start a project')}
<div class="visual" id="visual"></div><div class="movie"><p id="line"></p><h1 id="feature"></h1><div class="actions">${reel()}<button id="story">Project details</button></div></div>
<div class="cinemaTools"><div class="strip"></div>${chooser()}</div></section>
<section id="work" class="pad"><div class="heading"><h2>Selected films</h2><p>Corporate films, commercials and documentaries.<br>Produced in Mumbai, filmed across India.</p></div><div class="collection">${works.map(card).join('')}</div></section>
<section id="studio" class="unit">${img('crew','Crew setting lights on location')}<div><h2>On location</h2><p>Our producer visits the site with your team before we plan a shot. At a steel plant that means learning where a camera can stand. In a hospital it means knowing when to put it down.</p><p>One producer stays with the film through the shoot, edit, sound mix and delivery.</p>${largeCTA('Discuss a film')}</div></section>`}
function light(){return `${nav('Films','Director','Enquire')}
<section class="spread"><div class="copy"><p>Brand films &amp; documentaries</p><h1>A House <br>of <i>Light</i></h1><div class="caption">A film for Aroha Hotels</div>
<button data-film="palace" class="see">Explore the film</button></div>
<figure><button data-film="palace" class="frame">${img('palace','Sunlight and a red sari in a sandstone courtyard')}</button><figcaption>${sign('Jodhpur, Rajasthan')}${reel('Studio reel')}</figcaption></figure></section>
<section id="work" class="pad"><div class="heading"><h2>Other films</h2><span>From the studio archive</span></div><div class="collection">${works.slice(1).map(card).join('')}</div></section>
<section id="studio" class="unit">${img('director','Arun beside the camera')}<div>${sign('A note from Arun')}<p>“On our first morning in Jodhpur, we spent an hour watching the shadow of an arch cross the courtyard. It gave us the opening shot.”</p><small>Arun Mehra, director at Lace &amp; Light</small><p class="bio">I direct short documentaries and brand films from Jaipur. My producer and I work with hotels, design houses and family businesses across India.</p>${largeCTA('Write to the studio')}</div></section>`}
function motion(){return `${nav('Film index','Director','Contact')}
<section class="sports"><div class="mast"><h1>Misterlove</h1><div>Commercials &amp; <br>corporate films<br><b>Mumbai, India</b></div></div>
<div class="screen"><div id="visual"></div><button class="stamp" data-action="reel" aria-label="Play director’s reel">${svg('<defs><path id="ring" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0"/></defs><text font-size="10.7" font-weight="700" letter-spacing="1.95" fill="currentColor"><textPath href="#ring" textLength="231">PLAY REEL · PLAY REEL · PLAY REEL · </textPath></text>','0 0 100 100')}${play}</button></div>
<div class="controls"><button id="story"><b id="feature"></b><span id="line"></span></button>${chooser()}</div></section>
<section class="pad" id="work"><h2>Film index</h2><div class="index">${works.map(k=>`<button data-film="${k}">${img(k)}<strong>${work[k][0]}</strong><span>${work[k][1]}</span><span>${work[k][2]}</span>${next}</button>`).join('')}</div></section>
<section id="studio" class="unit">${img('director','Kabir at the camera')}<div><h2>Kabir Lal</h2><p>I direct films about people at work. The sprinter on the starting line. The engineer on nights. The weaver who can hear a missed stitch.</p><p>Misterlove Motion is my production company in Mumbai. We take commissions from brands and agencies.</p>${reel('Director’s reel')}</div></section>`}
function cloud(){return `${nav('Our work','About us','Get in touch')}
<section class="clean"><h1>Corporate films <br>made in India.</h1><div><p>We film the people behind Indian companies, from the factory floor to the boardroom.</p>${reel('Watch showreel')}</div></section>
<section id="work" class="library"><div class="bar"><h2>Selected work</h2><div class="filters">${['All films','Industry','Healthcare','Energy','More sectors'].map((s,i)=>`<button aria-pressed="${i===0}" data-filter="${i}">${s}</button>`).join('')}</div></div><div class="collection">${works.map(card).join('')}</div></section>
<section id="studio"><div><h2>Inside Laceframe</h2><p>We’re a production team based in Bengaluru. We make films for hiring, investor meetings and product launches.</p></div><div>${[['Planning a shoot','We visit your site, meet the people on camera and agree a schedule around the working day.'],['Filming on location','A director, producer and camera crew handle interviews, location sound and aerial footage.'],['Editing and delivery','Review a first cut, then receive the master film, subtitled versions and shorter edits for social channels.']].map(a=>`<details><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join('')}</div></section>`}
const cities=['','Mumbai','Jaipur','Mumbai','Bengaluru']
app.innerHTML=`<main id="top">${[null,cinema,light,motion,cloud][id]()}</main>
<footer><div><h2>${['','Have a brief?','Tell us about your film.','Get in touch','Planning a film?'][id]}</h2>${largeCTA(id===2?'Make an enquiry':'Start a project')}</div><div>${mark}<span>${cities[id]}, India</span><a href="#top">Back to top</a></div><small>Fictional portfolio by <a href="index.html">Lovelace Design Studio</a></small></footer>
<aside><a href="index.html">${grid}All designs</a><button class="fave" aria-label="Choose ${studio}">${heart}</button></aside>`
function syncFav(){$('.fave').setAttribute('aria-pressed',read('pick')==id)}
syncFav();window.addEventListener('pageshow',syncFav)
$('.fave').onclick=()=>{keep('pick',id);syncFav();location.href='index.html#selection'}
let pos=0
function change(n){
 const slides=works.slice(0,id===1?4:5)
 pos=(n+slides.length)%slides.length
 const k=slides[pos],a=work[k]
 $('#visual').innerHTML=img(k,a[0],'hero-'+k)
 $('#feature').textContent=a[0]
 $('#line').textContent=a[1]+(id===1?'  /  '+a[2]:'')
 $('#story').dataset.film=k
 $('#count').textContent='0'+(pos+1)+' / 0'+slides.length
 if($('.strip'))$('.strip').innerHTML=slides.map((v,j)=>`<button aria-label="Show ${work[v][0]}" data-slide="${j}" aria-pressed="${pos===j}">${img(v)}</button>`).join('')
}
if($('#visual')){
 change(0);$('.back').onclick=()=>change(pos-1);$('.fwd').onclick=()=>change(pos+1)
 let start
 const area=id===1?$('.theatre'):$('.screen')
 area.addEventListener('touchstart',e=>{start=e.changedTouches[0]},{passive:true})
 area.addEventListener('touchend',e=>{let end=e.changedTouches[0],d=end.clientX-start.clientX;if(Math.abs(d)>65&&Math.abs(d)>Math.abs(end.clientY-start.clientY)*1.4)change(pos+(d<0?1:-1))},{passive:true})
}
function menu(open){$('.menu').setAttribute('aria-expanded',open);$('header').classList.toggle('open',open);$('.menu').innerHTML=open?cross:line('M2 8h20M2 16h20')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if(!modal.open&&$('#visual')&&scrollY<innerHeight*.6){if(e.key==='ArrowLeft')change(pos-1);if(e.key==='ArrowRight')change(pos+1)}})
function project(k){
 const [n,c,t,l,d,f,b]=work[k],it=works[(works.indexOf(k)+1)%works.length]
 show(`${img(k,n)}<article><small>${c} &nbsp; / &nbsp; ${l}</small><h2>${n}</h2><p>${d}</p><dl><dt>Commission</dt><dd>${t}</dd><dt>Delivery</dt><dd>${f}</dd></dl>${reel('Studio reel')}</article>${img(b,'Production detail')}<button data-film="${it}" class="following">Next project &nbsp; / &nbsp; ${work[it][0]} ${next}</button>`,'project',n)
}
function brief(){
 show(`<form><h2>Project enquiry</h2><p>Prepare a short brief for ${studio}. This sample saves a copy to your device.</p><label>Company<input name="Company" required maxlength="90" placeholder="Your company"></label><label>Type of film<select name="Format">${['Corporate film','Commercial','Documentary','Founder portrait','Other'].map(t=>'<option>'+t+'</option>').join('')}</select></label><label>What would you like to film?<textarea name="Brief" required maxlength="1600" placeholder="Locations, audience and dates"></textarea></label><button class="cta">Download brief</button><span role="status"></span></form>`,'brief','Project enquiry')
 $('form').onsubmit=e=>{e.preventDefault();let t=studio+' — Project enquiry\n\n'+[...new FormData(e.target)].map(([a,b])=>a+'\n'+b).join('\n\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download=studio+' brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);$('form [role=status]').textContent='Your brief is ready. No details were sent.'}
}
document.addEventListener('click',e=>{
 const a=e.target.closest('button,a')
 if(!a)return
 if(a.closest('.menu'))return menu(!$('header').classList.contains('open'))
 if($('header.open'))menu(false)
 const {film,action,slide,filter}=a.dataset
 if(film)project(film)
 if(action==='reel'){
 show(`<video autoplay controls playsinline preload="auto" poster="assets/${works[0]}.webp" src="assets/reel${id-1}.mp4" aria-label="${studio} silent sample reel"></video><div>${studio} <span>Sample reel &nbsp; / &nbsp; Silent</span></div>`,'player','Showreel')
 $('video').play().catch(()=>{})
 }
 if(action==='brief')brief()
 if(slide!=null)change(+slide)
 if(filter!=null){
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',a===b))
 $$('.card').forEach(b=>{const s=work[b.dataset.film][7]; b.hidden=![true,s==='Industry',s==='Healthcare',s==='Energy',['Finance','Logistics','Agriculture'].includes(s)][filter]})
 }
})
