import { Link } from 'react-router-dom';
import { services } from '../data/site';
import { ProjectArtwork } from '../components/ProjectArtwork';
import Arrow from '../components/Icon';
import './Services.css';

export default function Services() {
  return (
    <div className="container services">
      <div className="page-head">
        <h1>Design & development services</h1>
        <p>Bring us an existing site, a new name or a product that’s still on paper.</p>
      </div>
      {services.map(({ id, page, title, summary, scope, example }) => (
        <section className="service" id={id} key={id}>
          <h2>{title}</h2>
          <div>
            <p>{summary}</p>
            <p className="small">{scope}</p>
            <Link className="link service__details" to={page}>Explore this service <Arrow direction="right" /></Link>
          </div>
          {example ? (
            <Link className="service__example" to={example[1]}>
              <ProjectArtwork kind={'cover-' + example[2]} sizes="(max-width: 680px) 260px, 24vw" />
              <span className="small">{example[0]} <Arrow direction="right" /></span>
            </Link>
          ) : (
            <Link to="/contact/" className="link">Discuss your shop <Arrow direction="right" /></Link>
          )}
        </section>
      ))}
      <div className="services__more">
        <Link to="/the-brief/" className="link">Writing a brief <Arrow direction="right" /></Link>
        <Link to="/method/" className="link">How we work <Arrow direction="right" /></Link>
      </div>
    </div>
  );
}
