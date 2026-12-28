import { useCallback, useEffect, useRef, useState } from 'react';
import Scene from './three/Scene';
import { artwork } from '../data/sculpture';

const finishes = ['Iris', 'Solar', 'Jade'];

export default function Sculpture({ finish, onFinish, suspended }) {
  const stage = useRef(null);
  const selectedFinish = useRef(null);
  const pose = useRef({ x: 0, y: 0, gripped: false, pitch: 0, yaw: 0, velocity: 0 });
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onUnavailable = useCallback(() => setUnavailable(true), []);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPaused(motion.matches);
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    const visibility = () => setHidden(document.hidden);
    visibility();
    onChange();
    document.addEventListener('visibilitychange', visibility);
    observer.observe(stage.current);
    motion.addEventListener('change', onChange);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      motion.removeEventListener('change', onChange);
    };
  }, []);

  useEffect(() => {
    if (active && !hidden && !paused) setStarted(true);
  }, [active, hidden, paused]);

  const control = pose.current;
  const drag = event => {
    if (!ready || !event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    Object.assign(control, { gripped: true, last: event.timeStamp, px: event.clientX, py: event.clientY, velocity: 0 });
    control.render?.();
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
      control.render?.();
    }
  };
  return (
    <>
      <div className="sculpture" ref={stage} data-ready={ready && !unavailable}
        title={ready && !unavailable ? 'Drag to rotate' : undefined}
        onClick={() => {
          if (matchMedia('(hover: none)').matches) selectedFinish.current?.focus({ preventScroll: true });
        }}
        onPointerDown={drag} onPointerMove={move} onPointerLeave={reset}
        onLostPointerCapture={reset} aria-hidden="true">
        <img className="sculpture__still" {...artwork(finishes[finish].toLowerCase())}
          alt="" fetchPriority="high" draggable="false" />
        {started && !unavailable && (
          <div className={'sculpture__live' + (ready ? ' is-ready' : '')}>
            <Scene playing={active && !paused && !suspended && !hidden} pose={pose} finish={finish}
              onReady={onReady} onUnavailable={onUnavailable} />
          </div>
        )}
      </div>
      <div className="art-controls">
        <div className="finishes" role="group" aria-label="Sculpture finish">
          {finishes.map((name,i) => (
            <button type="button" ref={finish === i ? selectedFinish : null} key={name} title={name} aria-label={name + ' finish'}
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
