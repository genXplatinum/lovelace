import { Link } from 'react-router-dom';
import Arrow from './Icon';
import { ProjectArtwork } from './ProjectArtwork';

// Keep the portfolio, studies and fictional editions clearly distinguished.
const prints = {
  web: ['tape', 'purani-dhun', 'Purani Dhun', 'The cassette player for Purani Dhun'],
  cohort: ['cohort', 'digithrive', 'Cohort · Demo data', 'Student records in the Digithrive dashboard'],
  brand: ['kerbolt', 'kerbolt', 'KERBOLT · Identity study', 'Two colour studies for the KERBOLT wordmark'],
  '3d': ['courtyard', 'petvet', 'Petvet Care', 'Mithila illustration for Petvet Care'],
  grow: ['green', 'lehra', 'Lehra · Shop concept', 'Lehra perfume and a sliced fig'],
  'product-launches': ['road', 'varro', 'Varro S1 · Concept', 'The copper Varro S1 on a mountain road'],
  'art-direction': ['jewel', 'nayira', 'Nayira · Concept', 'Diamond and emerald earring from Nayira'],
  'product-finders': ['orange', 'lehra', 'Lehra · Fragrance finder concept', 'Lehra perfume on a slice of orange'],
};

export default function ServicePrint({ id, priority }) {
  const [art, slug, title, alt] = prints[id];
  const edition = ['road', 'green', 'jewel', 'orange'].includes(art);
  const path = '/editions/' + slug + '/' + art;
  const sizes = '(max-width: 800px) 92vw, min(45vw, 860px)';
  const print = <>
    <div className="print__frame">
      {edition ? <img src={path+'-sm.webp'} srcSet={path+'-sm.webp 720w, '+path+'.webp '+(art==='road' ? 1672 : 1122)+'w'} sizes={sizes}
        loading={priority ? 'eager' : 'lazy'} decoding="async" alt={alt} /> :
        <ProjectArtwork kind={'cover-'+art} alt={alt} priority={priority} critical={priority} sizes={sizes} />}
    </div>
    <span className="small">{title} <Arrow direction="out" /></span>
  </>;
  const className = 'service-print print--'+art;
  return edition ? <a className={className} href={'/editions/'+slug+'/'}>{print}</a> :
    <Link className={className} to={'/work/'+slug+'/'}>{print}</Link>;
}
