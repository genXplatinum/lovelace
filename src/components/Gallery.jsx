import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { caseStudies } from '../data/edition';
import { ProjectArtwork } from './ProjectArtwork';
import Arrow from './Icon';
import './Gallery.css';

const shipped = caseStudies.filter(project => !project.study);
const studies = caseStudies.filter(project => project.study);

export function ProjectCover({ project, priority, thumb = false }) {
  const { id, hero, coverAlt, imageAlt } = project;
  if (id === 'digithrive' && !thumb) {
    return (
      <div className="cohort-poster">
        <span aria-hidden="true">Cohort</span>
        <div className="cohort-device">
          <img src="/projects/digithrive-screen.webp" width="1440" height="980"
            alt={imageAlt} loading={priority ? 'eager' : 'lazy'} />
        </div>
      </div>
    );
  }
  return (
    <ProjectArtwork kind={'cover-' + hero} alt={coverAlt || imageAlt} priority={priority}
      sizes={thumb ? '125px' : '(max-width: 730px) 94vw, (min-width: 1880px) 890px, 46vw'} />
  );
}

function Project({ project, priority, list = false, home = false }) {
  const { id, name, discipline, intro, study } = project;
  const Heading = home || study ? 'h3' : 'h2';
  return (
    <Link className={'piece piece--' + id} to={'/work/' + id}>
      <div className="piece__art">
        <ProjectCover project={project} priority={priority} thumb={list} />
        {!list && project.mobile && (
          <div aria-hidden="true" className="piece-preview">
            <img alt="" loading="lazy" fetchPriority="low" src={'/projects/' + project.image + '-small.webp'} />
            <img alt="" loading="lazy" fetchPriority="low" src={'/projects/' + project.mobile + '-small.webp'} />
          </div>
        )}
      </div>
      <div className="piece__text">
        <div><Heading>{name}</Heading><span>{discipline}</span></div>
        <p>{intro}</p>
        <Arrow direction="out" />
      </div>
    </Link>
  );
}

export default function Gallery({ home = false }) {
  const { hash } = useLocation();
  const [list, setList] = useState(false);
  const digital = !home && hash === '#digital';
  return (
    <section id={home ? 'selected' : 'all-work'} className={'container collection ' + (home ? 'selection' : 'portfolio')}>
      <div className="collection__title">
        {home ? (
          <>
            <h2>Selected work <Arrow direction="down" /></h2>
            <Link to="/work">All projects <Arrow direction="right" /></Link>
          </>
        ) : (
          <>
            <h1>Work</h1>
            <div className="views" role="group" aria-label="Project layout">
              <button aria-pressed={!list} onClick={() => setList(false)}>Gallery</button>
              <button aria-pressed={list} onClick={() => setList(true)}>Index</button>
            </div>
          </>
        )}
      </div>
      {digital &&
        <Link className="link clear-selection" to="/work">Show all work <Arrow /></Link>}
      <div className={list ? 'pieces pieces--list' : 'pieces'}>
        {shipped.map((p, i) => <Project key={p.id} project={p} home={home} priority={i < 2} list={list} />)}
      </div>
      {!home && !digital && (
        <section className="studies">
          <h2>Studio studies</h2>
          <div className="pieces pieces--list">
            {studies.map(p => <Project key={p.id} project={p} list />)}
          </div>
        </section>
      )}
    </section>
  );
}
