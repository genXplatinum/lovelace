(()=>{"use strict";
const q=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>Array.from(r.querySelectorAll(s)),clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
const reduce=matchMedia("(prefers-reduced-motion: reduce)"),fine=matchMedia("(hover:hover) and (pointer:fine)"),assets="assets/";
const stories={
shift:{name:"The night shift",sector:"Manufacturing",line:"A film to introduce a plant's quality checks to new recruits and visiting customers.",notes:"Follow a machinist through the final inspection of a component. Record the handover to the next shift so viewers can see how the two teams communicate. Agree filming access and safety arrangements with the plant team in advance.",delivery:"Three minute film for plant tours and induction. A sixty second version for recruitment and captions for playback without sound.",stills:[["factory.jpg","The operator at a workstation","A machinist in safety glasses at a workstation"],["industrial.jpg","The inspection point","Engineers checking CNC equipment"],["machine.jpg","The production line","Industrial manufacturing equipment"]]},
sun:{name:"Before the grid",sector:"Energy",line:"A site film that explains the daily work behind a solar installation.",notes:"Establish the scale with an aerial photograph of the site, then follow a maintenance technician's route. Film an inspection and a discussion with the operations lead about routine upkeep.",delivery:"Two minute film for stakeholder meetings and a shorter introduction for the company website, both with captions.",stills:[["solar.jpg","The installation from above","Aerial photograph of a solar installation"],["architecture.jpg","Reference for an establishing shot","Rectangular panels in a glass facade"]]},
lab:{name:"A measure of care",sector:"Life sciences",line:"An induction film introducing new laboratory staff to their colleagues and working environment.",notes:"Speak to two colleagues about the handover between them. Show the layout of the workspace and how they coordinate their work. Confirm in advance which procedures and equipment can be shown.",delivery:"Team profile for onboarding, a short careers film and subtitle files for accessible playback.",stills:[["lab.jpg","The shared workspace","Scientists at work in a laboratory"],["interview.jpg","Reference for an interview setup","A woman seated beside a window"]]},
form:{name:"After handover",sector:"Architecture",line:"A project case film for the architect's portfolio, recorded once a building is occupied.",notes:"Return to the same viewpoint at the beginning and end of a working day. Interview a facilities lead about how the space is used. Film the entrance, reception and shared areas during ordinary operations.",delivery:"Case film for the project page, a conference version and a silent reception loop.",stills:[["architecture.jpg","The building exterior","Reflections in the glass exterior"],["people.jpg","The occupied workplace","People in a meeting at work"]]}};
const keys=Object.keys(stories),frames=[
{key:"shift",img:"factory.jpg",alt:"A machinist in safety glasses at a factory workstation",pos:"59% 46%"},
{key:"sun",img:"solar.jpg",alt:"Rows of solar panels seen from the air",pos:"50% 46%"},
{key:"lab",img:"lab.jpg",alt:"Colleagues working at a laboratory bench",pos:"49% 45%"},
{key:"form",img:"architecture.jpg",alt:"The curved glass facade of a modern office building",pos:"50% 53%"}];
const stage=q("#motion-stage"),panels=all(".motion-frame"),seq=q("#sequence"),seqStage=q("#sequence-stage"),scenePanels=all(".sequence-plane"),steps=all(".scene-step"),sceneButtons=all("[data-jump]"),caseDlg=q("#case-dialog"),briefDlg=q("#brief-dialog");
const annotations=["Stay with the operator.","Watch the handover.","Let the machine set the pace."];
let frame=0,activeCase="shift",still=0,px=0,py=0,raf=0,sceneActive=-1;
const wrapped=(i,n)=>(i%n+n)%n;
function setVar(el,name,value){el.style.setProperty(name,value)}
function drawCarousel(){
 const r=stage.getBoundingClientRect(),w=stage.clientWidth,isSmall=innerWidth<681;
 const t=clamp((innerHeight*.22-r.top)/Math.max(r.height,1),0,1);
 let scrollTilt=reduce.matches?0:t*8, pointerYaw=reduce.matches?0:px*4,pointerPitch=reduce.matches?0:py*3;
 panels.forEach((el,i)=>{
  let rel=wrapped(i-frame,panels.length);if(rel>2)rel-=panels.length;
  const hidden=rel===2,side=rel===0?0:Math.sign(rel),active=rel===0;
  const inaccessible=hidden||(reduce.matches&&!active);if(inaccessible&&el.contains(document.activeElement))panels[frame].focus({preventScroll:true});
  el.setAttribute("aria-pressed",String(active));el.setAttribute("aria-label",(active?"Open ":"Select ")+stories[frames[i].key].name);
  el.setAttribute("aria-hidden",String(inaccessible));el.tabIndex=inaccessible?-1:0;
  setVar(el,"--x",(hidden?0:side*w*(isSmall?.435:.415))+"px");
  setVar(el,"--z",(active?0:hidden?-270:isSmall?-100:-155)+"px");
  setVar(el,"--ry",(hidden?0:side*-38+pointerYaw+scrollTilt*(active?1:.45))+"deg");
  setVar(el,"--rx",(pointerPitch-t*5)+"deg");setVar(el,"--alpha",active?"1":hidden?"0":".82");setVar(el,"--layer",active?"4":hidden?"1":"2");
 });stage.classList.add("is-ready");
}
function getProgress(){const centers=steps.map(el=>{const r=el.getBoundingClientRect();return r.top+r.height/2});const target=innerHeight*(innerWidth<=680?.73:.55);if(target<=centers[0])return 0;if(target>=centers[2])return 2;const i=target<=centers[1]?0:1;return i+clamp((target-centers[i])/Math.max(centers[i+1]-centers[i],1))}
function drawSequence(){
 const p=getProgress(),n=Math.round(p),w=seqStage.clientWidth;
 scenePanels.forEach((el,i)=>{
  const delta=i-p,v=Math.abs(delta);
  el.classList.toggle("is-active",i===n);setVar(el,"--sx",delta*w*.32+"px");setVar(el,"--sy",v*13+"px");setVar(el,"--sz",-v*100+"px");setVar(el,"--sa",-delta*31+"deg");setVar(el,"--sr",delta*2.5+"deg");setVar(el,"--so",String(clamp(1-v*.56)));el.style.zIndex=String(8-Math.round(v*3))
 });
 if(n!==sceneActive){sceneActive=n;q("#sequence-caption").textContent=annotations[n];sceneButtons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===n)))}
}
function paint(){raf=0;drawCarousel();drawSequence()}
function schedule(){if(!raf)raf=requestAnimationFrame(paint)}
stage.addEventListener("pointermove",e=>{if(!fine.matches||reduce.matches)return;const r=stage.getBoundingClientRect();px=clamp((e.clientX-r.left)/r.width*2-1,-1,1);py=clamp(1-(e.clientY-r.top)/r.height*2,-1,1);schedule()},{passive:true});stage.addEventListener("pointerleave",()=>{px=py=0;schedule()});
addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});reduce.addEventListener?.("change",schedule);
function selectFrame(i){frame=wrapped(i,frames.length);const f=frames[frame],story=stories[f.key];q("#frame-name").textContent=story.name;q("#frame-sector").textContent=story.sector;q("#hero-treatment").dataset.case=f.key;drawCarousel()}
function setFrame(delta){selectFrame(frame+delta)}
panels.forEach((b,i)=>b.addEventListener("click",()=>i===frame?openCase(frames[i].key):selectFrame(i)));
stage.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();setFrame(e.key==="ArrowLeft"?-1:1);panels[frame].focus({preventScroll:true})}});
all("[data-frame]").forEach(b=>b.addEventListener("click",()=>setFrame(Number(b.dataset.frame))));
sceneButtons.forEach((b,i)=>b.addEventListener("click",()=>{const r=steps[i].getBoundingClientRect();const top=r.top+r.height/2-innerHeight*(innerWidth<=680?.73:.55);window.scrollBy({top,behavior:reduce.matches?"instant":"smooth"});schedule()}));
selectFrame(0);schedule();
function showDialog(d){if(!d.open){d.showModal();q("[data-close]",d).focus({preventScroll:true})}d.scrollTop=0}
function renderStill(){const seq=stories[activeCase].stills,shot=seq[still],img=q("#case-img");img.src=assets+shot[0];img.alt=shot[2];q("#still-caption").textContent=shot[1]}
function cycleStill(step){const len=stories[activeCase].stills.length;still=(still+step+len)%len;renderStill()}
function openCase(k){const c=stories[k];if(!c)return;activeCase=k;still=0;q("#case-sector").textContent=c.sector;q("#case-title").textContent=c.name;q("#case-logline").textContent=c.line;q("#case-notes").textContent=c.notes;q("#case-delivery").textContent=c.delivery;renderStill();showDialog(caseDlg)}
all("[data-case]").forEach(b=>b.addEventListener("click",()=>openCase(b.dataset.case)));all("[data-still]").forEach(b=>b.addEventListener("click",()=>cycleStill(Number(b.dataset.still))));
q("#next-case").addEventListener("click",()=>openCase(keys[(keys.indexOf(activeCase)+1)%keys.length]));caseDlg.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();cycleStill(e.key==="ArrowLeft"?-1:1)}});all("[data-brief]").forEach(b=>b.addEventListener("click",()=>showDialog(briefDlg)));all("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));[caseDlg,briefDlg].forEach(d=>d.addEventListener("click",e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}));
q("#brief-form").addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget,labels={subject:"What the film needs to show",audience:"Intended audience",release:"Screening and deadline"};for(const f of Object.keys(labels)){const input=form.elements.namedItem(f);if(!input.value.trim()){input.setCustomValidity("Please add a short answer.");input.reportValidity();input.setCustomValidity("");return}}
const data=new FormData(form),body=["Optical Office by Lovelace","Project brief","",...Object.keys(labels).map(k=>labels[k]+"\n"+String(data.get(k)||"").trim()+"\n"),"This brief has not been sent."].join("\n");const u=URL.createObjectURL(new Blob([body],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download="optical-office-project-brief.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);q("#brief-status").textContent="Your brief is ready to download. No information was sent."});
})();
