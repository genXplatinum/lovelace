'use strict';
const perfumes=[
 ['Bitter Sun','orange','The sharp spray you get when you dig a thumb into a grapefruit. A little salt stays on your skin.','Pink grapefruit · Neroli · Sea salt',[350,3900,6100]],
 ['Fig Club','green','Snap a fig leaf in half. That green, milky smell is where this one starts.','Fig leaf · Green tea · Cedar',[350,4200,6500]],
 ['After Nine','night','You’ve left the bonfire. A trace of woodsmoke hangs on your shirt all the way home.','Saffron · Sandalwood · Smoke',[400,4600,6900]],
];
const $=id=>document.getElementById(id);
const cash=n=>'₹'+n.toLocaleString('en-IN');
const options=[...document.querySelectorAll('.sizes button')];
const cart=new Map();
let index=0,size=1;
function chooseSize(i){
  size=i;options.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  $('add').querySelector('span').textContent=cash(perfumes[index][4][i])+'  +';
}
function select(i){
  index=(i+3)%3;
  const [name,asset,line,notes]=perfumes[index];
  document.body.dataset.scent=index;
  $('name').replaceChildren(name.split(' ')[0]+' ',document.createElement('br'),name.split(' ')[1]);
  $('desc').textContent=line;$('notes').textContent=notes;
  $('number').textContent='0'+(index+1)+' / 03';
  $('poster').src=asset+'.webp';$('poster').alt='Lehra '+name+' perfume';
  chooseSize(size);
}
function topOfPage(){window.scrollTo({top:0});}
options.forEach((el,i)=>el.onclick=()=>chooseSize(i));
document.querySelector('.prev').onclick=()=>select(index-1);
document.querySelector('.next').onclick=()=>select(index+1);
document.querySelectorAll('.shelf button').forEach((b,i)=>b.onclick=()=>{select(i);topOfPage()});
let sx,sy;
$('poster').ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};
$('poster').ontouchend=e=>{
  const x=sx-e.changedTouches[0].clientX,y=sy-e.changedTouches[0].clientY;
  if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y))select(index+Math.sign(x));
};
const element=(tag,txt,fn)=>{
 const node=document.createElement(tag);node.textContent=txt||'';if(fn)node.onclick=fn;return node;
};
function draw(){
 let total=0,count=0;$('rows').replaceChildren();
 for(const [key,q] of cart){
   const [i,k]=key.split(':').map(Number);
   const [name,asset,,,prices]=perfumes[i];
   const row=element('div'),img=new Image(),info=element('div',name+' / '+options[k].textContent),qty=element('div');
   row.className='row';qty.className='units';img.src=asset+'-sm.webp';img.alt='';
   const minus=element('button','−',()=>{if(q===1)cart.delete(key);else cart.set(key,q-1);draw()});
   const plus=element('button','+',()=>{cart.set(key,q+1);draw()});
   minus.setAttribute('aria-label','Remove one '+name);plus.setAttribute('aria-label','Add one '+name);
   qty.append(minus,String(q),plus);info.append(qty);row.append(img,info,element('strong',cash(q*prices[k])));
   $('rows').append(row);total+=q*prices[k];count+=q;
 }
 $('total').replaceChildren(count?'Total':'Your bag is empty.',count?element('strong',cash(total)):'');
 $('count').textContent=count;
}
$('bag').onclick=()=>{draw();$('drawer').showModal()};
$('add').onclick=()=>{const key=index+':'+size;cart.set(key,(cart.get(key)||0)+1);$('bag').click()};
$('more').onclick=()=>$('drawer').close();
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const questions=[
 ['Which smell wins?','Citrus peel on your fingers','Cut grass after rain','Smoke from a wood fire'],
 ['Pick a drink.','Salted lemonade','Iced green tea','Black coffee'],
 ['What stays on your skin?','A clean, sharp bite','Something soft and green','Warm, dry wood'],
];
function question(step,answers){
 const content=$('answers');content.replaceChildren();
 if(step===questions.length){
   const best=answers.find(i=>answers.filter(j=>j===i).length>=2)??answers[0];
   const [name,asset,,notes]=perfumes[best];
   $('question').textContent=name;
   const img=new Image();img.src=asset+'-sm.webp';img.alt=name;
   content.append(img,element('p',notes),element('button','Try a 2 ml sample ↗',()=>{
     $('test').close();size=0;select(best);topOfPage();$('add').focus({preventScroll:true});if(innerWidth<681)$('add').scrollIntoView({block:'center'});
   }),element('button','Start again',()=>question(0,[])));
 } else {
   const [title,...choices]=questions[step];$('question').textContent=title;
   choices.forEach((choice,i)=>content.append(element('button',choice,()=>question(step+1,[...answers,i]))));
 }
 content.querySelector('button').focus();
}
document.querySelectorAll('.quiz').forEach(b=>b.onclick=()=>{$('test').showModal();question(0,[])});
select(0);
