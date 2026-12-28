const locationStill=key=>key.endsWith('.jpg')?'../chapters/'+key:'../directors-cut/assets/'+key+'.webp';
function tellJourney(){
 const root=document.getElementById('journey');
 if(!root)return;
 const number=Number(document.body.dataset.profile), p=profiles[number-1];
 if(!p)return;
 const paper=number===2||number===5;
 const arrow='<svg viewBox="0 0 28 18" aria-hidden="true"><path d="M1 9H26M18 1L26 9L18 17" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
 const heading=['Our story','The early years','How I started','Our story','Our first films','How we got here'][number-1];
 root.innerHTML=`<section class="jt jt${number}${paper?' jtBook':''}" aria-label="Studio timeline">
 <div class="jtHead"><h2>${heading}</h2><a href="${p.pages}about.html">About ${p.title} ${arrow}</a></div>
 ${paper?`<ol class="jtDates">${p.dates.map(([year,title,words,image])=>`<li><time>${year}</time><img src="${locationStill(image)}" loading="lazy" alt=""><h3>${title}</h3><p>${words}</p></li>`).join('')}</ol>`:
 `<div class="jtYears" role="group" aria-label="Choose a year">${p.dates.map(([year,title],i)=>`<button data-year="${i}" aria-pressed="${!i}" aria-controls="yearStory" aria-label="${year}, ${title}">${year}</button>`).join('')}</div>
 <article id="yearStory" aria-live="polite"></article>`}
 </section>`;
 if(paper)return;
 const buttons=[...root.querySelectorAll('[data-year]')],card=root.querySelector('article');
 function choose(k){
  const [year,title,words,img]=p.dates[k];
  card.innerHTML=`<figure><img loading="lazy" src="${locationStill(img)}" alt=""></figure><div><time>${year}</time><h3>${title}</h3><p>${words}</p></div>`;
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
 }
 buttons.forEach((b,i)=>{
  b.addEventListener('click',()=>choose(i));
  b.onkeydown=e=>{
   const n=({ArrowLeft:-1,ArrowRight:1})[e.key];
   if(!n)return;
   e.preventDefault();e.stopPropagation();
   const j=(i+n+buttons.length)%buttons.length;
   buttons[j].focus();choose(j);
  };
 });
 choose(0);
}
tellJourney();
