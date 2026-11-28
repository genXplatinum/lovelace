import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import WordField from '../components/WordField';
import { Action } from '../components/StudioShell';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { WorkGrid } from './Work';
const pieces = [
  ['sleeve', 'Purani Dhun, record sleeve', '/work/purani-dhun'],
  ['field', 'Petvet Care, field notes', '/work/petvet'],
  ['cohort', 'Digithrive, product study', '/work/digithrive'],
  ['disc', 'Purani Dhun, record detail', '/work/purani-dhun'],
  ['portrait-print', 'Meet the studio', '/about'],
  ['courtyard', 'Petvet Care, the courtyard', '/work/petvet'],
];
export default function Home() {
  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const scene = useRef(null);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const changed = () => setPaused(query.matches);
    query.addEventListener('change', changed);
    return () => query.removeEventListener('change', changed);
  }, []);
  useEffect(() => {
    const stage = scene.current;
    if (paused || !matchMedia('(hover: hover)').matches) return;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      tick = 0;
    function paint() {
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      stage.style.setProperty('--mx', x.toFixed(2) + 'px');
      stage.style.setProperty('--my', y.toFixed(2) + 'px');
      tick =
        Math.abs(targetX - x) + Math.abs(targetY - y) > 0.12
          ? requestAnimationFrame(paint)
          : 0;
    }
    function track(e) {
      if (e.pointerType === 'touch') return;
      const box = stage.getBoundingClientRect();
      targetX = ((e.clientX - box.left) / box.width - 0.5) * 30;
      targetY = ((e.clientY - box.top) / box.height - 0.5) * 26;
      if (!tick) tick = requestAnimationFrame(paint);
    }
    function leave() {
      targetX = targetY = 0;
      if (!tick) tick = requestAnimationFrame(paint);
    }
    stage.addEventListener('pointermove', track);
    stage.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(tick);
      stage.removeEventListener('pointermove', track);
      stage.removeEventListener('pointerleave', leave);
      stage.style.removeProperty('--mx');
      stage.style.removeProperty('--my');
    };
  }, [paused]);
  return (
    <>
      <section
        className={'opening' + (paused ? ' still' : '')}
        aria-label="Lovelace studio and featured work"
      >
        <h1 className="visually-hidden">
          Lovelace, independent web and brand studio
        </h1>
        <div className="stage" ref={scene}>
          <WordField paused={paused} />
          {pieces.map(([art, title, to], i) => (
            <div className={'float float-' + i} key={art}>
              <Link
                to={to}
                className={'specimen specimen-' + art}
                aria-label={title}
              >
                <ProjectArtwork kind={'tile-' + art} thumbnail priority />
                <span className="specimen-label">{title.split(',')[0]}</span>
              </Link>
            </div>
          ))}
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
        <div className="stage-floor">
          <div className="stage-description">
            Independent design &amp;
            <br />
            development studio.
          </div>
          <div className="stage-location">
            Mohali, India
            <br />
            <span>Working worldwide</span>
          </div>
          <button
            className="motion"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? 'Play motion' : 'Pause motion'}
            aria-pressed={paused}
          >
            <span className={paused ? 'play-icon' : 'pause-icon'} />
            {paused ? 'Play motion' : 'Pause motion'}
          </button>
        </div>
      </section>
      <section className="home-work content">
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
