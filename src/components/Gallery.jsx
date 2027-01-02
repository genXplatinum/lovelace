import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { caseStudies } from '../data/edition';
import { ProjectArtwork } from './ProjectArtwork';
import Arrow from './Icon';
import './Gallery.css';

const shipped = caseStudies.filter(project => !project.study);
const studies = caseStudies.filter(project => project.study);

export function ProjectCover({ project, priority, thumb = false, detail = false }) {
  const { id, hero, coverAlt, imageAlt } = project;
  if (id === 'digithrive' && !thumb) {
    return (
      <div className="cohort-poster">
        <span aria-hidden="true">Cohort</span>
        <div className="cohort-device">
          <img src="/projects/digithrive-screen.webp" width="1440" height="980"
            srcSet="/projects/digithrive-screen-720.webp 720w, /projects/digithrive-screen-1000.webp 1000w, /projects/digithrive-screen.webp 1440w"
            sizes={detail ? '(max-width: 730px) 82vw, min(58vw,1160px)' : '(max-width: 730px) 82vw, min(39vw,740px)'} fetchPriority={priority ? 'auto' : 'low'}
            alt={imageAlt} loading={priority ? 'eager' : 'lazy'} />
        </div>
      </div>
    );
  }
  const sizes = detail ? '(max-width: 1460px) 93vw, 1360px' :
    thumb ? '155px' : project.videoDemo ? '(max-width:730px) 90vw, (max-width:1920px) 62vw, 1138px' : '(max-width: 730px) 90vw, (min-width: 1920px) 890px, 46vw';
  const cover = (
    <ProjectArtwork kind={'cover-' + hero} alt={coverAlt || imageAlt} priority={priority}
      critical={priority && hero === 'tape'}
      sizes={sizes} />
  );
  if (thumb || !project.mobile) return cover;
  return (
    <picture>
      <source type="image/avif" sizes={sizes}
        srcSet={[420,816,1200,1536].map(size => '/projects/' + hero + '-' + size + '.avif ' + size + 'w').join(', ')} />
      {cover}
    </picture>
  );
}

function Project({ project, priority, list = false, home = false }) {
  const { id, name, discipline, intro, study } = project;
  const Heading = home || study ? 'h3' : 'h2';
  return (
    <Link className={'piece piece--' + id} to={'/work/' + id + '/'}>
      <div className="piece__art">
        <ProjectCover project={project} priority={priority} thumb={list} />
        {!list && project.mobile && (
          <div aria-hidden="true" className="piece-preview">
            <img alt="" loading="lazy" fetchPriority="low" src={'/projects/' + project.image + '-small.webp'} width="1000" height="680" />
            <img alt="" loading="lazy" fetchPriority="low" src={'/projects/' + project.mobile + '-small.webp'} width="420" height="887" />
          </div>
        )}
      </div>
      <div className="piece__text">
        <div><Heading>{name}</Heading><span>{project.context || discipline}</span></div>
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
            <Link to="/work/">All projects <Arrow direction="right" /></Link>
          </>
        ) : (
          <>
            <h1>Selected work</h1>
            <div className="views" role="group" aria-label="Project layout">
              <button aria-pressed={!list} onClick={() => setList(false)}>Gallery</button>
              <button aria-pressed={list} onClick={() => setList(true)}>Index</button>
            </div>
          </>
        )}
      </div>
      {!home && !digital && <nav aria-label="Browse work" className="work-chapters">
        <a href="#projects" className="link">Projects <Arrow direction="down" /></a>
        <a href="#studies" className="link">Studio studies <Arrow direction="down" /></a>
        <a href="#editions" className="link">Lovelace Editions <Arrow direction="down" /></a>
      </nav>}
      {digital &&
        <Link className="link clear-selection" to="/work/">Show all work <Arrow /></Link>}
      <div id={home ? undefined : "projects"} className={list ? 'pieces pieces--list' : 'pieces'}>
        {shipped.map(p => <Project key={p.id} project={p} home={home} priority={p.id === 'purani-dhun' || p.id === 'petvet'} list={list} />)}
      </div>
      {!home && !digital && (
        <section className="studies" id="studies">
          <h2>Studio studies</h2>
          <div className={list ? "pieces pieces--list" : "study-preview"}>
            {studies.map(p => <Project key={p.id} project={p} list={list} />)}
          </div>
        </section>
      )}
    </section>
  );
}
