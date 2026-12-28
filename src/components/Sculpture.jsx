import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const Scene = lazy(() => import('./three/Scene'));

// Renderer initialisation is asynchronous and can fail outside React's boundary.
let hasWebGL;
function canRender() {
  if (hasWebGL !== undefined) return hasWebGL;
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    hasWebGL = Boolean(probe);
    probe?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    hasWebGL = false;
  }
  return hasWebGL;
}

export default function Sculpture() {
  const stage = useRef(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPaused(motion.matches);
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(stage.current);
    motion.addEventListener('change', onChange);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', onChange);
    };
  }, []);

  useEffect(() => {
    if (!active || paused) return;
    if (canRender()) setStarted(true);
    else setUnavailable(true);
  }, [active, paused]);

  return (
    <>
      <div className="sculpture" ref={stage} aria-hidden="true">
        <img className="sculpture__still" src={import.meta.env.BASE_URL + 'projects/chrome.webp'} alt="" fetchPriority="high" />
        {started && !unavailable && (
          <div className={'sculpture__live' + (ready ? ' is-ready' : '')}>
            <Suspense fallback={null}>
              <Scene playing={active && !paused} onReady={() => setReady(true)} onUnavailable={() => setUnavailable(true)} />
            </Suspense>
          </div>
        )}
      </div>
      {!unavailable && (
        <button className="sculpture__toggle circle" type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play sculpture animation' : 'Pause sculpture animation'}
          title={paused ? 'Play sculpture animation' : 'Pause sculpture animation'}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M5 3 15 9 5 15Z' : 'M5 4h2.5v10H5zM10.5 4H13v10h-2.5z'} />
          </svg>
        </button>
      )}
    </>
  );
}
