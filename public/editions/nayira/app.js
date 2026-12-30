'use strict';
const $ = id=>document.getElementById(id);
const pieces=[
 ['drops','The Jheel Drops','Eight diamonds surround the stud. The emerald below swings on a tiny gold link, so it moves when you turn your head.'],
 ['collar','The Panna Collar','Three rows of seed pearls sit close to the neck. Look between them and you’ll see the small gold bars that keep the rows apart.'],
 ['ring','The Bagh Ring','Tilt the ring towards you. Under the emerald, the goldsmith has cut a trail of leaves along both shoulders.']
];
let current=0;
const selected=new Set();
const pins=[...document.querySelectorAll('.pin')];
const saved=document.querySelector('header .saved');
function sync(){
  pins.forEach((el,i)=>{
    const on=selected.has(i);el.textContent=on?'♥':'♡';
    el.setAttribute('aria-pressed',String(on));
    el.setAttribute('aria-label',(on?'Remove ':'Save ')+pieces[i][1]);
  });
  saved.querySelector('span').textContent=selected.size;
  saved.setAttribute('aria-label','My selection, '+selected.size+' saved');
  $('keep').textContent=selected.has(current)?'Remove from selection':'Add to my selection';
  $('summary').textContent='';
}
function change(i){
  if(selected.has(i))selected.delete(i);else selected.add(i);sync();
}
function show(i){
  current=(i+3)%3;
  const [src,name,story]=pieces[current];
  $('detail').src=src+'.webp';$('detail').alt=name;
  $('index').textContent='Panna   /   0'+(current+1);
  $('jewelTitle').textContent=name;$('story').textContent=story;
  magnify(false);sync();
  if(!$('loupe').open)$('loupe').showModal();
  $('loupe').scrollTop=0;
}
function magnify(on){
  $('zoom').setAttribute('aria-pressed',String(on));
  $('zoom').querySelector('span').textContent=on?'− Actual size':'＋ Zoom';
  $('detail').style.transformOrigin='center';
}
$('zoom').onclick=()=>magnify($('zoom').getAttribute('aria-pressed')!=='true');
$('zoom').onpointermove=e=>{
  if($('zoom').getAttribute('aria-pressed')!=='true')return;
  const b=$('zoom').getBoundingClientRect();
  $('detail').style.transformOrigin=(e.clientX-b.left)*100/b.width+'% '+(e.clientY-b.top)*100/b.height+'%';
};
document.querySelectorAll('[data-piece]').forEach((b,i)=>b.onclick=()=>show(i));
pins.forEach((b,i)=>b.onclick=()=>change(i));
$('keep').onclick=()=>change(current);
$('next').onclick=()=>show(current+1);$('prev').onclick=()=>show(current-1);
document.querySelectorAll('.cross').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function selection(){
  $('pieces').replaceChildren();
  if(!selected.size)$('pieces').textContent='Save a piece with the heart, or plan a visit to see the full collection.';
  selected.forEach(i=>{
    const line=document.createElement('div'),img=new Image(),remove=document.createElement('button');
    img.src=pieces[i][0]+'-sm.webp';img.alt='';
    remove.textContent='Remove';remove.onclick=()=>{change(i);selection();};
    line.append(img,pieces[i][1],remove);$('pieces').append(line);
  });
  $('booking').hidden=false;$('summary').textContent='';
}
document.querySelectorAll('.saved').forEach(btn=>btn.onclick=()=>{
  $('loupe').close();selection();$('appointment').showModal();$('appointment').scrollTop=0;
});
document.querySelector('.browse').onclick=()=>{$('appointment').close();location.hash='collection';document.querySelector('#collection .piece').focus({preventScroll:true});document.querySelector('#collection').scrollIntoView()};
for(let i=1;i<=12;i++){
  const day=new Intl.DateTimeFormat('en-IN',{weekday:'short',day:'numeric',month:'short',timeZone:'Asia/Kolkata'}).format(Date.now()+86400000*i);
  if(!day.startsWith('Sun'))$('day').add(new Option(day,day));
}
$('make').onclick=()=>{
  $('booking').hidden=true;
  $('summary').textContent='Jaipur  ·  '+$('day').value+' at '+$('hour').value+' IST. Your viewing includes '+(selected.size?[...selected].map(i=>pieces[i][1]).join(', '):'the full Panna Suite')+'. ';
  const revise=document.createElement('button');revise.textContent='Change time ↗';revise.onclick=selection;$('summary').append(revise);$('summary').scrollIntoView({block:'nearest'});
};
sync();
$('look').onclick=()=>show(0);
