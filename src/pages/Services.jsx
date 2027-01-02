import { useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { services } from '../data/site';
import ServicePrint from '../components/ServicePrint';
import Arrow from '../components/Icon';
import { ProjectGuide } from '../components/ProjectGuide';
import './Services.css';

export default function Services() {
  const {hash} = useLocation();
  useLayoutEffect(() => {
    const item = document.getElementById(hash.slice(1));
    if (item?.matches('details.service')) item.open = true;
  }, [hash]);

  return (
    <div className="container services">
      <div className="page-head">
        <h1>Studio services</h1>
        <div><p>Explore a service, or tell us what you’d like to do and we’ll show you a project to start with.</p>
        <div className="service__details">
          <a className="link" href="#plan">Find a starting point <Arrow direction="down" /></a>
          <Link className="link" to="/contact/" reloadDocument>Send a brief <Arrow direction="right" /></Link>
        </div></div>
      </div>
      <div className="service-folio">
        {services.map(({ id, page, title, summary }, i) => (
          <details name="portfolio" className="service" id={id} key={id} open={i === 0}
            onToggle={event => {
              const row = event.currentTarget;
              if (row.open && matchMedia('(max-width:800px)').matches && row.getBoundingClientRect().top < parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) - 2) {
                row.scrollIntoView({ block:'start', behavior:'instant' });
              }
            }}>
            <summary><h2><span className="small" aria-hidden="true">0{i+1}</span>{title}<Arrow direction="right" /></h2></summary>
            <div className="service__preview">
              <ServicePrint id={id} priority={i===0} />
              <p>{summary}</p>
              <Link className="link" to={page}>Explore {title.toLowerCase().replace('3d','3D')} <Arrow direction="right" /></Link>
            </div>
          </details>
        ))}
      </div>
      <ProjectGuide />
      <div className="services__more">
        <a href="/editions/" className="link">Lovelace Editions <Arrow direction="right" /></a>
        <Link to="/the-brief/" className="link">Writing a brief <Arrow direction="right" /></Link>
        <Link to="/method/" className="link">How we work <Arrow direction="right" /></Link>
      </div>
    </div>
  );
}
