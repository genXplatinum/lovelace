import { useEffect, useRef } from 'react';

// The canvas is owned by its effect, so a StrictMode remount or an unsupported
// worker context can always start again with a fresh, transferable canvas.
export default function Scene({ playing, pose, finish, onReady, onUnavailable }) {
  const host = useRef(null);
  const send = useRef(null);
  const initial = useRef({ playing, finish });
  useEffect(() => {
    const container = host.current;
    const control = pose.current;
    const settings = { ...initial.current };
    let worker, scene, stopped = false, raf = 0;
    function canvas() {
      const element = document.createElement('canvas');
      container.replaceChildren(element);
      return element;
    }
    function dispatch(values) {
      Object.assign(settings, values);
      if (worker) worker.postMessage(values);
      else scene?.update(values);
    }
    function resize() {
      const width = container.getBoundingClientRect().width;
      const size = Math.round(width * Math.min(devicePixelRatio || 1, 1.7));
      if (size > 0 && size !== settings.size) dispatch({ size });
    }
    function ready() {
      raf = requestAnimationFrame(() => { if (!stopped) onReady(); });
    }
    async function fallback() {
      if (stopped) return;
      worker?.terminate();
      worker = null;
      try {
        const { createScene } = await import('./ChromeFlow');
        if (stopped) return;
        scene = createScene(canvas(), ready, onUnavailable);
        scene.update(settings);
      } catch {
        if (!stopped) onUnavailable();
      }
    }
    function syncPose() {
      const { x, y, gripped, pitch, yaw, velocity } = control;
      dispatch({ x, y, gripped, pitch, yaw, velocity });
      control.velocity = undefined;
    }
    control.render = syncPose;
    send.current = dispatch;
    resize();
    syncPose();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    window.addEventListener('resize', resize);
    try {
      if (typeof Worker === 'function' && HTMLCanvasElement.prototype.transferControlToOffscreen) {
        worker = new Worker(new URL('./scene.worker.js', import.meta.url), { type: 'module' });
        worker.onerror = e => { e.preventDefault(); fallback(); };
        worker.onmessage = ({ data }) => {
          if (data === 'ready') ready();
          else if (data === 'lost') onUnavailable();
          else fallback();
        };
        const surface = canvas().transferControlToOffscreen();
        worker.postMessage({ canvas: surface }, [surface]);
        worker.postMessage(settings);
      } else fallback();
    } catch { fallback(); }
    return () => {
      stopped = true;
      observer.disconnect();
      window.removeEventListener('resize', resize);
      worker?.terminate();
      scene?.dispose();
      cancelAnimationFrame(raf);
      container.replaceChildren();
      control.render = null;
      send.current = null;
    };
  }, [pose, onReady, onUnavailable]);
  useEffect(() => { send.current?.({ playing, finish }); }, [playing, finish]);
  return <div ref={host} className="sculpture__surface" />;
}
