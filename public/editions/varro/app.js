'use strict';
const $ = id=>document.getElementById(id);
const chips=[...document.querySelectorAll('.chips button')];
const formats=['#ef5007','#105ea2','#737626','#d1d1d1','#8a1827'];
let colour=0;
function choose(index){
  colour=index;
  chips.forEach((el,i)=>el.setAttribute('aria-pressed',String(index===i)));
  const name=chips[index].getAttribute('aria-label');
  $('vehicle').alt='Varro S1 in '+name+', side view';
  for(const id of ['small-car','vehicle'])$(id).dataset.paint=index;
  $('finish').textContent=name;
  $('selection').textContent='S1 / 0'+(index+1)+'   '+name;
  document.querySelector('.studio .topline span:last-child').textContent='0'+(index+1)+'  /  05';
}
chips.forEach((el,i)=>el.onclick=()=>choose(i));
$('save').onclick=()=>$('sheet').showModal();
$('close').onclick=()=>$('sheet').close();
$('download').onclick=async()=>{
  const i=colour;
  await $('vehicle').decode();
  const canvas=document.createElement('canvas');
  canvas.width=1600;canvas.height=1050;
  const g=canvas.getContext('2d');
  g.fillStyle='#181817';g.fillRect(0,0,1600,1050);
  const fx=getComputedStyle($('small-car')).filter;
  g.filter=fx;g.drawImage($('vehicle'),0,130,1672,705,0,0,1600,675);g.filter='none';
  g.fillStyle=formats[i];g.fillRect(64,744,26,100);
  g.fillStyle='white';g.font='bold 96px H';g.fillText('VARRO S1',132,825);
  g.font='500 54px H';g.fillText(chips[i].getAttribute('aria-label'),955,818);
  g.fillStyle='#b6b6ac';g.font='500 29px H';
  g.fillText('4.0 L V8    /    6 speed manual    /    1,180 kg',66,962);
  g.fillText('Fictional series by Lovelace',1154,962);
  const link=document.createElement('a');link.download='Varro-S1-0'+(i+1)+'.png';link.href=canvas.toDataURL();link.click();
};
choose(0);
