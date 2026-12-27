const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const id=+document.body.dataset.art, app=$('#app'), modal=$('#modal')
const names=['Lovelace Design Studio','Lovelace Films','Lace & Light','Misterlove Motion','Laceframe']
const paths=['index.html','lovelace.html','lace-and-light.html','misterlove.html','laceframe.html']
const svg=(d,v='0 0 24 24',attrs='')=>`<svg viewBox="${v}" aria-hidden="true" ${attrs}>${d}</svg>`
const line=d=>svg(`<path d="${d}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`)
const grid=svg([2,14].map(x=>[2,14].map(y=>`<rect x="${x}" y="${y}" width="8" height="8" rx="1.4" fill="currentColor"/>`).join('')).join(''))
const heart=line('M12 20.5 3.8 12A5.5 5.5 0 0 1 12 4.8 5.5 5.5 0 0 1 20.2 12Z')
const play=svg('<path fill="currentColor" d="M6 3.5Q6 2 7.4 2.8L21 11Q22.6 12 21 13L7.4 21.2Q6 22 6 20.5Z"/>')
const prev=line('m14.5 5-7 7 7 7'),next=line('m9.5 5 7 7-7 7'),cross=line('m5 5 14 14M5 19 19 5')
const icon=(a,t,c='')=>`<button aria-label="${t}" class="icon ${c}">${a}</button>`
const img=(key,alt='',cl='')=>`<img class="${cl}" src="assets/${key}.webp" alt="${alt}">`
const mem={};function read(k){try{return localStorage.getItem('lds-'+k)||''}catch{return mem[k]||''}}
function keep(k,v){mem[k]=v;try{localStorage.setItem('lds-'+k,v)}catch{}}
function show(content,cls,label){
 modal.className=cls;modal.setAttribute('aria-label',label)
 modal.innerHTML=icon(cross,'Close','exit')+content
 $('.exit').onclick=()=>modal.close()
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.onclose=()=>{modal.replaceChildren()}
modal.onclick=e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}}
async function toClipboard(t){try{await navigator.clipboard.writeText(t);return true}catch{let a=document.createElement('textarea');a.value=t;(modal.open?modal:document.body).append(a);a.select();let c=document.execCommand('copy');a.remove();return c}}

