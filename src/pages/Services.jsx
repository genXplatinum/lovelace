import { Link } from 'react-router-dom';
import { services } from '../data/site';
import { ProjectArtwork } from '../components/ProjectArtwork';
import Arrow from '../components/Icon';
import { ProjectGuide } from '../components/ProjectGuide';
import './Services.css';

export default function Services() {
  return (
    <div className="container services">
      <div className="page-head">
        <h1>Design & development services</h1>
        <div><p>What do customers ask before they buy? That question can tell us whether you need a new website, a clearer product page or a better way to show the work.</p>
        <a className="link service__details" href="#plan">Find a starting point <Arrow direction="right" /></a></div>
      </div>
      {services.map(({ id, page, title, summary, scope, example, edition }) => (
        <section className="service" id={id} key={id}>
          <h2>{title}</h2>
          <div>
            <p>{summary}</p>
            <p className="small">{scope}</p>
            <Link className="link service__details" to={page}>Explore this service <Arrow direction="right" /></Link>
          </div>
          {edition ? (
            <a className="service__example" href={'/editions/' + edition.slug + '/'}>
              <img src={'/editions/' + edition.slug + '/share.jpg'} alt={edition.alt} loading="lazy" width="1200" />
              <span className="small">{edition.product} · Concept <Arrow direction="right" /></span>
            </a>
          ) : example ? (
            <Link className="service__example" to={example[1]}>
              <ProjectArtwork kind={'cover-' + example[2]} sizes="(max-width: 680px) 260px, 24vw" />
              <span className="small">{example[0]} <Arrow direction="right" /></span>
            </Link>
          ) : (
            <Link to="/contact/?service=shopify" className="link">Discuss your shop <Arrow direction="right" /></Link>
          )}
        </section>
      ))}
      <ProjectGuide />
      <div className="services__more">
        <a href="/editions/" className="link">Lovelace Editions <Arrow direction="right" /></a>
        <Link to="/the-brief/" className="link">Writing a brief <Arrow direction="right" /></Link>
        <Link to="/method/" className="link">How we work <Arrow direction="right" /></Link>
      </div>
    </div>
  );
}
