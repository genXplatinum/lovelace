names.push('Lovelace Pictures','Lovelight Films')
paths.push('../directors-cut/','../lovelight/')
const styles=['','Cinematic','Handwritten','Director’s portfolio','White & blue','Corporate films','3D filmstrip']
const word='<a class="identity" href="https://lovelace.co.in/" aria-label="Lovelace home"><img src="assets/lovelace.svg" alt="Lovelace"><span>Design Studio</span></a>'
app.innerHTML=`<header id="top">${word}<button id="choice">${heart}<span>Your choice</span></button></header>
<main><section><h1>Film studio <i>websites</i></h1><p>Try all six sites. Pick the one you like and tell us what you’d change.</p></section>
<div class="gallery">${[5,6,1,2,3,4].map(n=>`<article><a class="cover" href="${paths[n]}" aria-label="Open ${names[n]} website"><img src="assets/site${n}.webp?v=2" alt="${names[n]} website preview"><span>Open website</span></a>
<div class="title"><a href="${paths[n]}"><h2>${names[n]}</h2><span>${styles[n]}</span></a><button class="like icon" data-pick="${n}" aria-label="Choose ${names[n]}">${heart}</button></div></article>`).join('')}</div></main>
<footer>${word}<button id="copy-link">Copy gallery link</button><p>The studios, clients and films are fictional.<br>Designed by Lovelace Design Studio.</p></footer>`
let pick=+read('pick')
function update(){
 pick=+read('pick')
 $$('.like').forEach(e=>e.setAttribute('aria-pressed',e.dataset.pick==pick))
 $('#choice').classList.toggle('saved',!!pick)
 $('#choice span').textContent=pick?names[pick]:'Your choice'
}
function openNotes(){
 update()
 show(`<div class="notes"><h2>Your choice</h2><label for="option">Website</label><select id="option"><option value="0">Choose a design</option>${names.slice(1).map((s,i)=>`<option value="${i+1}">${s}</option>`).join('')}</select>
 <label for="note">Notes for Lovelace <span>(optional)</span></label><textarea id="note" maxlength="1200" placeholder="What would you keep or change?"></textarea>
 <p>Your notes stay on this device. Copy them into your chat with Lovelace.</p><div class="send"><button id="copy">Copy feedback</button><button hidden id="share">Share</button></div><div role="status"></div></div>`,'review','Choose a design')
 $('#option').value=pick;$('#note').value=read('note')
 $('#option').onchange=()=>{keep('pick',$('#option').value);update();clear()}
 $('#note').oninput=e=>{keep('note',e.target.value);clear()}
 function clear(){$('[role=status]').textContent='';$('#copy').textContent='Copy feedback'}
 function message(){return 'My choice is '+names[pick]+' ('+styles[pick].toLowerCase()+').'+(read('note').trim()?'\n\n'+read('note').trim():'')+(location.protocol.startsWith('http')?'\n\n'+new URL(paths[pick],location.href).href:'')}
 function check(){if(!pick){$('[role=status]').textContent='Choose a website first.';$('#option').focus();return false}return true}
 $('#copy').onclick=async()=>{if(!check())return;let ok=await toClipboard(message());if(ok){$('#copy').textContent='Copied';$('[role=status]').textContent='Ready to paste into your chat.'}else{$('[role=status]').textContent=message()}}
 if(navigator.share){$('#share').hidden=false;$('#share').onclick=async()=>{if(check())try{await navigator.share({text:message()})}catch(e){if(e.name!=='AbortError')$('[role=status]').textContent='Please copy the feedback instead.'}}}
}
$('#choice').onclick=openNotes
$$('.like').forEach(e=>e.onclick=()=>{keep('pick',e.dataset.pick);openNotes()})
window.addEventListener('pageshow',update)
function reviewChoice(){
 const choice=location.hash.match(/^#choose([56])$/);
 if(choice)keep('pick',choice[1]);
 update();
 if(choice||location.hash==='#selection'){
  openNotes();
  try{history.replaceState(null,'',location.pathname)}catch{}
 }
}
window.addEventListener('hashchange',reviewChoice)
reviewChoice()


$('#copy-link').onclick=async()=>{const link='https://lovelace.co.in/client-preview/film-portfolios/';let ok=await toClipboard(link);$('#copy-link').textContent=ok?'Link copied':link;setTimeout(()=>$('#copy-link').textContent='Copy gallery link',4800)}
