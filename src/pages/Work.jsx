import { Link } from 'react-router-dom';
import { caseStudies } from '../data/edition';
import { filmConcepts, filmRoot } from '../data/film';
import { ProjectArtwork } from '../components/ProjectArtwork';
import Arrow from '../components/Icon';
import './Work.css';

export default function Work() {
  return (
    <div className="container portfolio">
      <div className="page-head">
        <h1>Our work</h1>
        <a className="link" href="#film-studios">Film studio concepts <Arrow direction="down" /></a>
      </div>
      <div className="portfolio__list">
        {caseStudies.map((p,i) => (
          <Link className="spread" key={p.id} to={'/work/' + p.id}>
            <div className="spread__image">
              <ProjectArtwork kind={'cover-' + p.hero} priority={i === 0} critical={i === 0}
                sizes="(max-width: 760px) 90vw, 52vw" alt={p.coverAlt || p.imageAlt} />
            </div>
            <div className="spread__story">
              <span className="small">{p.discipline}</span>
              <h2>{p.name}</h2>
              <p>{p.intro}</p>
              <span className="link">View project <Arrow direction="right" /></span>
            </div>
          </Link>
        ))}
      </div>
      <section id="film-studios" className="film-series">
        <div className="page-head">
          <h2>Film studio websites</h2>
          <p>What should a producer see first? We built four working portfolios for fictional studios to try out different answers.</p>
        </div>
        <div className="film-series__grid">
          {filmConcepts.map(({ name, href, detail, cover }) => (
            <a key={name} href={href} target="_blank" rel="noreferrer">
              <div className="spread__image"><img src={cover} alt="" width="1440" height="900" loading="lazy" /></div>
              <h3>{name} <Arrow /></h3>
              <p>{detail}</p>
            </a>
          ))}
        </div>
        <div className="film-series__links">
          <a href={filmRoot} className="btn" target="_blank" rel="noreferrer">Compare the four concepts <Arrow /></a>
          <a href={import.meta.env.BASE_URL + 'client-preview/film-studio/'} className="link" target="_blank" rel="noreferrer">
            Six earlier studies <Arrow />
          </a>
        </div>
      </section>
    </div>
  );
}
