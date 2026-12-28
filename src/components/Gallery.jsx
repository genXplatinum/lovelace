import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { caseStudies } from '../data/edition';
import { filmConcepts, filmRoot } from '../data/film';
import { ProjectArtwork } from './ProjectArtwork';
import Arrow from './Icon';
import './Gallery.css';

const categories = ['All', 'Digital', 'Identity', 'Film concepts'];
const projects = caseStudies.map(p => ({
  ...p, tags: p.id === 'kerbolt' ? [2] : p.id === 'purani-dhun' ? [1,2] : [1],
}));
const films = filmConcepts.map((p,i) => ({
  ...p, id: p.slug, tags: [3], discipline: 'Film website concept',
  backdrop: [null, 'palace', null, 'cargo'][i],
  thumbnails: [280,720,1000].map(w => import.meta.env.BASE_URL + 'projects/film-' + (i + 1) + '-' + w + '.webp ' + w + 'w').concat(p.cover + ' 1440w').join(', '),
  video: filmRoot + 'assets/reel' + i + '.mp4',
}));
const featured = [projects[1], films[2], projects[0], films[1], projects[2], projects[3], films[0], films[3]];
const catalogue = [projects[1], projects[0], projects[2], projects[3], ...films];
const slugs = ['all-work', 'digital', 'identity', 'film-studios'];

function ViewIcon({ list }) {
  return <svg width="21" height="21" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
    <path d={list ? 'M2 3h16v2H2z M2 9h16v2H2z M2 15h16v2H2z' : 'M2 2h7v7H2z M11 2h7v7h-7z M2 11h7v7H2z M11 11h7v7h-7z'} />
  </svg>;
}

function Artwork({ project: p, priority, preview, list }) {
  const clip = preview && !list;
  if (p.href) return (
    <div className={'project-picture film-picture film-picture--' + p.slug}>
      {p.backdrop && <img src={import.meta.env.BASE_URL + 'projects/backdrop-' + p.backdrop + '.webp'} className="film-scene" fetchPriority="low" loading={priority ? 'eager' : 'lazy'} alt="" />}
      <img src={p.cover} srcSet={p.thumbnails} className="film-web"
        sizes={list ? '(max-width:760px) 20vw, min(10vw, 158px)' : p.backdrop ? '(max-width:760px) 73vw, min(36vw, 691px)' : '(max-width:760px) 90vw, min(45vw, 860px)'}
        fetchPriority={priority ? 'auto' : 'low'} loading={priority ? 'eager' : 'lazy'} alt={p.name + ' website'} />
      {clip && <video src={p.video} muted autoPlay playsInline loop aria-hidden="true"
        onPlaying={e => e.currentTarget.classList.add('visible')} />}
    </div>
  );
  if (p.id === 'purani-dhun' && !list) return (
    <div className="project-picture record-art">
      <ProjectArtwork kind="tile-disc" priority={priority} />
      <ProjectArtwork kind="tile-sleeve" priority={priority} alt="Purani Dhun record sleeve with a golden spiral" />
    </div>
  );
  return (
    <div className={'project-picture art--' + p.id}>
      <ProjectArtwork kind={'cover-' + p.hero} alt={p.coverAlt || p.imageAlt} priority={priority}
        sizes={list ? '120px' : '(max-width: 760px) 91vw, 50vw'} />
      {p.image && clip && <img className="project-picture__screen" src={import.meta.env.BASE_URL + 'projects/' + p.image + '.webp'} alt="" />}
    </div>
  );
}

function Project({ p, priority, list, home }) {
  const Title = home ? 'h3' : 'h2';
  const [preview, setPreview] = useState(false);
  const Tag = p.href ? 'a' : Link;
  const target = p.href ? { href:p.href, target:'_blank', rel:'noreferrer' } : { to:'/work/' + p.id };
  return (
    <Tag {...target} className="project-entry"
      onPointerEnter={e => {
        if (e.pointerType === 'mouse' && !matchMedia('(prefers-reduced-motion: reduce)').matches) setPreview(true);
      }}
      onPointerLeave={() => setPreview(false)} onBlur={() => setPreview(false)}>
      <Artwork project={p} priority={priority} preview={preview} list={list} />
      <div className="project-entry__copy">
        <Title>{p.name}</Title>
        <span className="small">{p.discipline}</span>
        {list && !home && <p className="small project-entry__detail">{p.intro || p.detail}</p>}
      </div>
      <Arrow direction={p.href ? 'out' : 'right'} />
    </Tag>
  );
}

export default function Gallery({ home = false }) {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [selection, setSelection] = useState(0);
  const category = home ? selection : Math.max(0, slugs.indexOf(hash.slice(1)));
  const [list, setList] = useState(!home && !hash);
  const setCategory = i => {
    if (home) setSelection(i);
    else navigate({ hash: i ? '#' + slugs[i] : '' }, { replace: true });
  };
  const chosen = category ? catalogue.filter(p => p.tags.includes(category)) : home ? featured : catalogue;
  const Heading = home ? 'h2' : 'h1';
  return (
    <section id={home ? 'selected' : slugs[category]} className={'container collection' + (home ? ' selection' : ' portfolio')}>
      <div className="collection__title">
        <Heading>{home ? 'Selected work' : 'Our work'}<sup aria-live="polite">({String(chosen.length).padStart(2,'0')})</sup></Heading>
        <div className="view-choice" role="group" aria-label="Project layout">
          <button title="Gallery view" aria-label="Gallery view" aria-pressed={!list} onClick={() => setList(false)}><ViewIcon /></button>
          <button title="Index view" aria-label="Index view" aria-pressed={list} onClick={() => setList(true)}><ViewIcon list /></button>
        </div>
      </div>
      <div className="collection__bar">
        <div className="categories" role="group" aria-label="Filter projects">
          {categories.map((label,i) => (
            <button key={label} aria-pressed={i === category} onClick={() => setCategory(i)}>{label}</button>
          ))}
        </div>
        {category === 3 && <a className="link" href={filmRoot} target="_blank" rel="noreferrer">Compare concepts <Arrow /></a>}
      </div>
      {category === 3 && <p className="collection__description">Four working portfolios for fictional film studios. Open any design to try the website.</p>}
      <div className={list ? 'work-index' : 'work-grid'} key={category}>
        {chosen.map((p,i) => <Project key={p.id} p={p} home={home} priority={!home && i < 2} list={list} />)}
      </div>
      <div className="collection__foot">
        {category !== 0 && <button className="link" onClick={() => {
          setCategory(0);
          document.querySelector('.collection').scrollIntoView();
        }}>Show all work <Arrow direction="up" /></button>}
        {category === 0 && <a className="link" href={filmRoot} target="_blank" rel="noreferrer">Compare the film portfolios <Arrow /></a>}
        {category === 0 || category === 3
          ? <a className="link" href={import.meta.env.BASE_URL + 'client-preview/film-studio/'} target="_blank" rel="noreferrer">Six earlier studies <Arrow /></a>
          : <Link className="link" to="/services">Explore services <Arrow direction="right" /></Link>}
      </div>
    </section>
  );
}
