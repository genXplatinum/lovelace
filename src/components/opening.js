import { attachScene } from './three/attach';
import { artwork } from '../data/sculpture';

export function mountOpening(section) {
  const controller = new AbortController();
  const on = (el, event, fn) => el.addEventListener(event, fn, { signal: controller.signal });
  const stage = section.querySelector('.sculpture');
  const fallback = stage.querySelector('img');
  const live = stage.querySelector('.sculpture__live');
  const dialog = section.querySelector('dialog');
  const toggle = section.querySelector('.sculpture__toggle');
  const finishes = [...section.querySelectorAll('.finishes button')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pose = { x:0, y:0, gripped:false, pitch:0, yaw:0, velocity:0 };
  let paused = motion.matches, visible = false, ready = false, finish = 0, unavailable = false, dispose;
  const setReady = state => {
    ready = state;
    live.classList.toggle('is-ready', ready);
    stage.dataset.ready = String(ready);
    stage.title = ready ? 'Drag to rotate' : '';
  };
  function sync() {
    const playing = visible && !paused && !document.hidden && !dialog.open;
    if (unavailable) return;
    if (!dispose && playing) {
      dispose = attachScene(live.firstElementChild, pose, { playing, finish }, () => setReady(true), () => {
        unavailable = true;
        toggle.hidden = true;
        setReady(false);
      });
    } else pose.update?.({ playing, finish });
  }
  function pause(value) {
    paused = value;
    toggle.setAttribute('aria-label', (paused ? 'Play' : 'Pause') + ' sculpture animation');
    toggle.querySelector('path').setAttribute('d', paused ? 'M5 3 15 9 5 15Z' : 'M5 4h2.5v10H5zM10.5 4H13v10h-2.5z');
    sync();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(stage);
  on(document, 'visibilitychange', sync);
  on(motion, 'change', () => pause(motion.matches));
  on(toggle, 'click', () => pause(!paused));
  pause(paused);
  finishes.forEach((button,i) => on(button, 'click', () => {
    finish = i;
    finishes.forEach((el,n) => el.setAttribute('aria-pressed', String(n === finish)));
    const img = artwork(button.title.toLowerCase());
    fallback.srcset = img.srcSet;
    fallback.src = img.src;
    sync();
  }));
  on(stage, 'click', () => {
    if (matchMedia('(hover: none)').matches) finishes[finish].focus({ preventScroll:true });
  });
  on(stage, 'pointerdown', e => {
    if (!ready || !e.isPrimary || e.button !== 0) return;
    stage.setPointerCapture(e.pointerId);
    Object.assign(pose,{ gripped:true, last:e.timeStamp, px:e.clientX, py:e.clientY, velocity:0 });
    pose.render?.();
  });
  const release = () => {
    pose.gripped = false;
    pose.x = pose.y = 0;
    if (paused) pose.velocity = 0;
    pose.render?.();
  };
  on(stage, 'pointerleave', release);
  on(stage, 'lostpointercapture', release);
  on(stage, 'pointermove', e => {
    if (!e.isPrimary || !ready) return;
    const rect = stage.getBoundingClientRect();
    if (pose.gripped) {
      const dx = 5 * (e.clientX - pose.px) / rect.width;
      pose.yaw += dx;
      pose.pitch += 4 * (e.clientY - pose.py) / rect.width;
      pose.velocity = Math.max(-5, Math.min(5, dx * 1000 / Math.max(10,e.timeStamp - pose.last)));
      Object.assign(pose,{last:e.timeStamp, px:e.clientX, py:e.clientY});
    } else if (!paused && e.pointerType === 'mouse') {
      pose.x = (e.clientX - rect.left) / rect.width * 2 - 1;
      pose.y = (e.clientY - rect.top) / rect.height * 2 - 1;
    } else return;
    pose.render?.();
  });
  let overflow;
  const clearVideo = () => {
    dialog.querySelector('video')?.remove();
    if (overflow !== undefined) document.body.style.overflow = overflow;
    overflow = undefined;
  };
  on(section.querySelector('.reel-trigger'), 'click', () => {
    const video = document.createElement('video');
    video.controls = video.autoplay = video.playsInline = video.muted = true;
    video.setAttribute('aria-label', 'Silent montage of Lovelace websites and digital products');
    video.src = '/projects/studio-reel.mp4?v=2';
    dialog.append(video);
    dialog.showModal();
    overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    sync();
  });
  on(dialog, 'click', e => { if (e.target === dialog || e.target.closest('button')) dialog.close(); });
  on(dialog, 'close', () => { clearVideo(); sync(); });
  return () => {
    controller.abort();
    observer.disconnect();
    dispose?.();
    clearVideo();
    setReady(false);
  };
}
