import { useEffect, useRef } from 'react';
import { services } from '../data/site';
import './Editions.css';

const labels={
  varro:['Varro','Automotive','The S1 Coupé','Varro S1 forged wheel'],
  nayira:['Nayira','High jewellery','The Panna Suite','Bagh emerald ring'],
  lehra:['Lehra','Fine fragrance','Lehra Parfums','Lehra perfume bottle']
};

export default function Editions(){
  const container=useRef(null);
  useEffect(()=>{
    const root=container.current;
    let active=true,dispose,artworkObserver,observer;
    const revealArtwork=()=>{
      artworkObserver?.disconnect();
      root.removeAttribute('data-assets-pending');
    };
    const mountViewer=()=>{
      observer?.disconnect();
      revealArtwork();
      const url=window.location.origin+'/editions/atelier.js';
      const module=import.meta.env.DEV ? import('../editions/viewer.js') : import(/* @vite-ignore */ url);
      module.then(({mount})=>{if(active)dispose=mount(root)});
    };
    if ('IntersectionObserver' in window) {
      artworkObserver=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting))revealArtwork();
      },{rootMargin:'760px'});
      artworkObserver.observe(root);
      observer=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting))mountViewer();
      },{rootMargin:'240px'});
      observer.observe(root);
    } else mountViewer();
    root.addEventListener('focusin',revealArtwork);
    window.addEventListener('beforeprint',revealArtwork);
    return ()=>{
      active=false;
      artworkObserver?.disconnect();
      observer?.disconnect();
      root.removeEventListener('focusin',revealArtwork);
      window.removeEventListener('beforeprint',revealArtwork);
      dispose?.();
    };
  },[]);
  return <section className="container studio-editions" id="editions" ref={container} data-assets-pending="">
    <link rel="stylesheet" href="/editions/exhibit.css" />
    <div className="edition-intro">
      <div><h2>Lovelace Editions</h2><p>Three fictional brands. Drag to rotate, or select a product to visit its site.</p></div>
      <div><button data-play="">Pause motion</button><a href="/editions/">View collection &nbsp; ↗</a></div>
    </div>
    <div className="showpieces">
      {services.filter(item => item.edition).map(({edition:{slug}})=>{
        const [name,industry,title,subject]=labels[slug];
        const url='/editions/'+slug+'/';
        return <article key={slug} className={'display '+slug}>
          <h3><a href={url}>{name}</a></h3>
          <div className="object" data-model={slug} role="group" tabIndex={0} aria-label={subject+'. Drag or use the arrow keys to rotate. Home resets the view.'}>
            <img alt="" draggable={false} loading="lazy" src={url+'pose.webp'}/>
          </div>
          <a className="display-title" href={url}><span><small>{industry}</small>{title}</span><i aria-hidden="true">↗</i></a>
        </article>
      })}
    </div>
    <div className="edition-enquiry"><p>Have a product people need to see up close? Tell us what they’d turn over, try on or compare.</p>
      <a className="link" href="/contact/?service=3d-websites">Discuss a 3D feature &nbsp; ↗</a>
    </div>
  </section>;
}
