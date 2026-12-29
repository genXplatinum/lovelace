import { useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from './Icon';
import { filmConcepts } from '../data/film';
import './FilmShowcase.css';

export default function FilmShowcase() {
  const [index, setIndex] = useState(0);
  const selected = filmConcepts[index];
  return (
    <article className="film-feature">
      <a className="film-feature__screen" href={selected.href} target="_blank" rel="noreferrer">
        <img key={index} src={selected.cover} loading="lazy" alt={'Open the ' + selected.name + ' concept website'} />
      </a>
      <div className="film-feature__intro">
        <h3>Film studio websites</h3>
        <p>Four working concepts for the same brief. Pick a frame to see how each studio introduces its films.</p>
      </div>
      <div className="film-feature__choices">
        <div role="group" aria-label="Preview a film studio concept" className="film-strip">
          {filmConcepts.map(({ cover, name }, i) => (
            <button aria-pressed={index === i} aria-label={'Preview ' + name} key={name} onClick={() => setIndex(i)}>
              <img src={cover} loading="lazy" alt="" />
            </button>
          ))}
        </div>
        <div aria-live="polite" className="film-feature__links">
          <a className="link" href={selected.href} target="_blank" rel="noreferrer">Open {selected.name} <Arrow /></a>
          <Link to="/work/#film-studios" className="small">See the series</Link>
        </div>
      </div>
    </article>
  );
}
