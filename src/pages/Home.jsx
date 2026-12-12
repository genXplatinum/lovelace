import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import WordField from '../components/WordField';
import { Action } from '../components/StudioShell';
import { ProjectArtwork } from '../components/ProjectArtwork';
import WorkGrid from '../components/WorkGrid';
import { useProjectSphere } from '../components/useProjectSphere';
import './HomeField.css';
const pieces = [
  ['kerbolt', 'KERBOLT, sticker design', '/work/kerbolt'],
  ['field', 'Petvet Care, field notes', '/work/petvet'],
  ['cohort', 'Digithrive, product study', '/work/digithrive'],
  ['disc', 'Purani Dhun, record detail', '/work/purani-dhun'],
  ['sleeve', 'Purani Dhun, record sleeve', '/work/purani-dhun'],
  ['courtyard', 'Petvet Care, the courtyard', '/work/petvet'],
];
export default function Home() {
  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const { stage, step } = useProjectSphere(paused);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const changed = () => setPaused(query.matches);
    query.addEventListener('change', changed);
    return () => query.removeEventListener('change', changed);
  }, []);
  return (
    <>
      <section
        className="opening field-opening"
        aria-label="Lovelace studio and featured work"
      >
        <h1 className="visually-hidden">
          Lovelace, independent web and brand studio
        </h1>
        <div className="stage field-stage" id="project-field" ref={stage}>
          <WordField paused={paused} />
          <div className="sphere-space">
          {pieces.map(([art, title, to]) => (
            <div className={'field-card field-card-' + art} key={art}>
              <Link
                to={to}
                className={'field-link field-link-' + art}
                aria-label={title}
              >
                <ProjectArtwork kind={'tile-' + art} priority critical={art === 'kerbolt'} />
                <span className="field-label" aria-hidden="true">{title.split(',')[0]}</span>
              </Link>
            </div>
          ))}
          </div>
          <Link to="/work" className="enter">
            <span>View the work</span>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
              <path
                d="M3 3l9 9M5 12h7V5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </Link>
        </div>
        <div className="stage-floor field-floor">
          <div className="stage-description">
            An independent studio for brands,<br />websites and digital products.
          </div>
          <div className="field-controls" role="group" aria-label="Featured project controls">
            <button type="button" onClick={() => step(-1)} aria-label="Move projects back" aria-controls="project-field">
              <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><path d="M15.5 10H4.5m0 0 4.5-4.5M4.5 10 9 14.5" /></svg>
            </button>
            <span className="field-control-text">
              <span>Explore projects</span>
              <span className="field-hint">{paused ? 'Use the arrows' : 'Scroll or drag'}</span>
              <span className="field-touch-hint">Drag the cards to turn</span>
            </span>
            <button type="button" onClick={() => step(1)} aria-label="Move projects forward" aria-controls="project-field">
              <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10h11m0 0L11 5.5m4.5 4.5L11 14.5" /></svg>
            </button>
          </div>
          <div className="field-meta">
            <a className="field-scroll" href="#selected-work">Scroll down <span aria-hidden="true">↓</span></a>
            <div className="stage-location">Mohali, India<br /><span>Working worldwide</span></div>
            <button
              type="button"
              className="motion"
              aria-controls="project-field"
              onClick={() => setPaused((v) => !v)}

            >
              <span className={paused ? 'play-icon' : 'pause-icon'} aria-hidden="true" />
              {paused ? 'Play motion' : 'Pause motion'}
            </button>
          </div>
        </div>
      </section>
      <section className="home-work content" id="selected-work">
        <div className="section-lead">
          <h2>Selected work.</h2>
          <Link className="text-link" to="/work">
            All projects
          </Link>
        </div>
        <WorkGrid />
      </section>
      <section className="home-intro content">
        <p>
          We design identities, websites and digital products. The same studio
          draws the first letter and builds the final interaction.
        </p>
        <Action to="/about">Meet the studio</Action>
      </section>
    </>
  );
}
