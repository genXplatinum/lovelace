import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const Scene = lazy(() => import('./three/Scene'));
const finishes = ['Iris', 'Solar', 'Jade'];

let hasWebGL;
function canRender() {
  if (hasWebGL !== undefined) return hasWebGL;
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    hasWebGL = Boolean(probe);
    probe?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch { hasWebGL = false; }
  return hasWebGL;
}

export default function Sculpture({ finish, onFinish, suspended }) {
  const stage = useRef(null);
  const pose = useRef({ x: 0, y: 0, gripped: false, pitch: 0, yaw: 0, velocity: 0 });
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

  const control = pose.current;
  const drag = event => {
    if (!ready || !event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    Object.assign(control, { gripped: true, last: event.timeStamp, px: event.clientX, py: event.clientY, velocity: 0 });
  };
  const reset = () => {
    control.gripped = false;
    control.x = control.y = 0;
    if (paused) control.velocity = 0;
    control.render?.();
  };
  const move = event => {
    if (!event.isPrimary || !ready) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (control.gripped) {
      const dx = 5 * (event.clientX-control.px)/rect.width;
      control.yaw += dx;
      control.pitch += 4 * (event.clientY-control.py)/rect.width;
      control.velocity = Math.max(-5, Math.min(5, dx * 1000 / Math.max(10, event.timeStamp-control.last)));
      Object.assign(control,{last:event.timeStamp, px:event.clientX, py:event.clientY});
      control.render?.();
    } else if (!paused && event.pointerType === 'mouse') {
      control.x = (event.clientX-rect.left)/rect.width*2-1;
      control.y = (event.clientY-rect.top)/rect.height*2-1;
    }
  };
  return (
    <>
      <div className="sculpture" ref={stage} data-ready={ready && !unavailable}
        title={ready && !unavailable ? 'Drag to rotate' : undefined}
        onPointerDown={drag} onPointerMove={move} onPointerLeave={reset}
        onLostPointerCapture={reset} aria-hidden="true">
        <img className="sculpture__still" src={import.meta.env.BASE_URL + 'projects/' + ['iris','solar','jade'][finish] + '.webp'}
          alt="" fetchPriority="high" draggable="false" />
        {started && !unavailable && (
          <div className={'sculpture__live' + (ready ? ' is-ready' : '')}>
            <Suspense fallback={null}>
              <Scene playing={active && !paused && !suspended} pose={pose} finish={finish}
                onReady={() => setReady(true)} onUnavailable={() => setUnavailable(true)} />
            </Suspense>
          </div>
        )}
      </div>
      <div className="art-controls">
        <div className="finishes" role="group" aria-label="Sculpture finish">
          {finishes.map((name,i) => (
            <button type="button" key={name} title={name} aria-label={name + ' finish'}
              aria-pressed={finish === i} onClick={() => onFinish(i)}><span /></button>
          ))}
        </div>
        {!unavailable && (
          <button className="sculpture__toggle" type="button" onClick={() => setPaused(!paused)}
            aria-label={paused ? 'Play sculpture animation' : 'Pause sculpture animation'}>
            <svg width="22" height="22" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d={paused ? 'M5 3 15 9 5 15Z' : 'M5 4h2.5v10H5zM10.5 4H13v10h-2.5z'} />
            </svg>
          </button>
        )}
      </div>
    </>
  );
}
