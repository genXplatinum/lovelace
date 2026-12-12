import { useEffect, useRef } from 'react';

const mark = import.meta.env.BASE_URL + 'lovelace-wordmark.svg';
const alphabet = 'lovelace/';

/** The same cut-letter drawing drives the solid logo and this field of live type. */
export default function WordField({ paused }) {
  const frame = useRef(null);
  useEffect(() => {
    const canvas = frame.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const mask = document.createElement('canvas');
    const base = document.createElement('canvas');
    const source = new Image();
    let points = [],
      step = 5,
      pitch = 7,
      width = 0,
      height = 0,
      dpr = 1,
      raf = 0,
      alive = true;
    let pointer = null,
      strength = 0;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function compose() {
      if (!alive || !source.naturalWidth) return;
      const box = canvas.getBoundingClientRect();
      const nextWidth = Math.round(box.width);
      const nextHeight = Math.round(box.height);
      const nextDpr = Math.min(devicePixelRatio || 1, 2);
      if (!nextWidth || !nextHeight || (width === nextWidth && height === nextHeight && dpr === nextDpr)) return;
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      base.width = canvas.width;
      base.height = canvas.height;
      mask.width = width;
      mask.height = height;
      const m = mask.getContext('2d', { willReadFrequently: true });
      m.drawImage(source, 0, 0, width, height);
      const alpha = m.getImageData(0, 0, width, height).data;
      step = width < 550 ? 3.25 : 4.65;
      pitch = step * 1.35;
      points = [];
      const layer = base.getContext('2d');
      layer.setTransform(dpr, 0, 0, dpr, 0, 0);
      layer.font = pitch + 0.75 + 'px monospace';
      layer.textBaseline = 'middle';
      layer.fillStyle = '#444449';
      for (let j = 0, y = pitch / 2; y < height; j++, y += pitch) {
        for (let i = 0, x = step / 2; x < width; i++, x += step) {
          if (alpha[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] < 124)
            continue;
          const ch = alphabet[(i + j * 3) % alphabet.length];
          points.push({ x, y, ch });
          layer.fillText(ch, x - step * 0.45, y);
        }
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      requestRender();
    }
    function requestRender() {
      if (!raf) raf = requestAnimationFrame(render);
    }
    function render() {
      raf = 0;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(base, 0, 0, width, height);
      const target =
        pointer && pointer.inside && !paused && !motion.matches ? 1 : 0;
      strength += (target - strength) * 0.22;
      if (pointer && strength > 0.008) {
        const radius = Math.min(87, width * 0.105);
        ctx.save();
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, radius + pitch, 0, Math.PI * 2);
        ctx.clip();
        ctx.clearRect(0, 0, width, height);
        ctx.font = pitch + 0.75 + 'px monospace';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#363639';
        for (const { x, y, ch } of points) {
          const dx = x - pointer.x,
            dy = y - pointer.y;
          if (
            Math.abs(dx) > radius + pitch * 2 ||
            Math.abs(dy) > radius + pitch * 2
          )
            continue;
          const dist = Math.hypot(dx, dy),
            force =
              dist < radius ? (1 - dist / radius) ** 2 * strength * 25 : 0;
          ctx.fillText(
            ch,
            x - step * 0.45 + (dx / (dist || 1)) * force,
            y + (dy / (dist || 1)) * force,
          );
        }
        ctx.restore();
      }
      if (Math.abs(target - strength) > 0.008)
        raf = requestAnimationFrame(render);
    }
    const host = canvas.parentElement;
    function move(e) {
      if (paused || e.pointerType === 'touch' || motion.matches) return;
      const r = canvas.getBoundingClientRect();
      const nearby = e.clientY > r.top - 64 && e.clientY < r.bottom + 64;
      if (!nearby && !pointer?.inside) return;
      if (!nearby) {
        leave();
        return;
      }
      pointer = {
        x: e.clientX - r.left,
        y: e.clientY - r.top,
        inside: e.pointerType !== 'touch',
      };
      requestRender();
    }
    function leave() {
      if (pointer) pointer.inside = false;
      requestRender();
    }
    const resize = new ResizeObserver(compose);
    resize.observe(canvas);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    source.onload = compose;
    source.src = mark;
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      resize.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    };
  }, [paused]);
  return <canvas className="word-field" ref={frame} aria-hidden="true" />;
}
