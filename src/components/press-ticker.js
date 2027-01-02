// Centre line of the satin face in ribbon.webp, in normalised artwork coordinates.
function centre(x) {
  const u = x * 2 - 1;
  return .478 - .027 * u - (.22 * u + .54 * u ** 3) * Math.sqrt(1 - u * u);
}

// Each link takes the same path. Compress the print as it turns out of view,
// then return it behind the ribbon. There is only one focusable link per source.
function ribbonFrames(width, height, length, bend) {
  const frames = [];
  for (let i = 0; i <= 100; i++) {
    const progress = i / 100;
    const side = Math.min(progress, 1 - progress);
    const scale = Math.min(1, side / bend);
    const projected = side + bend * (1 - scale) ** 2 / 2;
    const x = progress < .5 ? 1 - projected : projected;
    const slope = (centre(x + .001) - centre(x - .001)) * height / (.002 * width);
    frames.push({
      offset:progress * width / length,
      opacity:Math.min(1, scale * 1.65),
      transform:`translate3d(${width * x}px,${height * centre(x)}px,0) rotate(${Math.atan(slope)}rad) scaleX(${scale}) translate(-50%,-50%)`,
    });
  }
  frames.push({ ...frames.at(-1), offset:1 });
  return frames;
}

export function mountPress(section) {
  let nearby, dispose, revealed = false;
  function reveal() {
    if (revealed) return;
    revealed = true;
    nearby?.disconnect();
    section.removeEventListener('focusin', reveal);
    window.removeEventListener('beforeprint', reveal);
    section.querySelectorAll('[data-ribbon-placeholder]').forEach(source => source.remove());
    dispose = startPress(section);
  }
  if ('IntersectionObserver' in window) {
    nearby = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) reveal();
    }, { rootMargin:'760px 0px' });
    nearby.observe(section);
    section.addEventListener('focusin', reveal);
    window.addEventListener('beforeprint', reveal);
  } else reveal();
  return () => {
    nearby?.disconnect();
    section.removeEventListener('focusin', reveal);
    window.removeEventListener('beforeprint', reveal);
    dispose?.();
  };
}

function startPress(section) {
  const strip = section.querySelector('.press-strip');
  const band = strip.querySelector('.mastheads');
  const toggle = strip.querySelector('button');
  const links = [...band.querySelectorAll('a')];
  if (!band.animate || !window.ResizeObserver || !window.IntersectionObserver) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const controller = new AbortController();
  const on = (el, type, listener) => el.addEventListener(type, listener, { signal:controller.signal });
  let animations = [], duration, speed, drag;
  let visible = false, paused = motion.matches, hovering = false, focused = false;
  strip.dataset.loop = '';
  toggle.hidden = false;

  function sync() {
    const play = visible && !paused && !hovering && !focused && !drag && !document.hidden;
    animations.forEach(anim => play ? anim.play() : anim.pause());
    toggle.toggleAttribute('data-paused', paused);
    toggle.setAttribute('aria-label', paused ? 'Play press logos' : 'Pause press logos');
  }

  function layout() {
    const position = animations.length ? animations[0].currentTime / duration : 0;
    animations.forEach(anim => anim.cancel());
    const {width, height} = band.getBoundingClientRect();
    const unit = parseFloat(getComputedStyle(band).fontSize);
    const sizes = links.map(link => link.offsetWidth);
    const gap = unit * (width < 900 ? 2.3 : 3.2);
    const length = Math.max(width + 1, sizes.reduce((sum, size) => sum + size + gap, 0));
    const frames = ribbonFrames(width, height, length, Math.max(...sizes) * .59 / width);
    speed = unit * .00245;
    duration = length / speed;
    let left = width * .052;
    animations = links.map((link, i) => {
      const delay = (left + sizes[i] / 2 - width - length) / speed;
      left += sizes[i] + gap;
      const anim = link.animate(frames, { duration, delay, iterations:Infinity, easing:'linear' });
      anim.currentTime = position * duration;
      return anim;
    });
    sync();
  }

  function shift(dx) {
    const time = duration + ((animations[0].currentTime - dx / speed) % duration);
    animations.forEach(anim => { anim.currentTime = time; });
  }

  const resize = new ResizeObserver(layout);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  resize.observe(band);
  observer.observe(section);
  on(document, 'visibilitychange', sync);
  on(motion, 'change', () => { paused = motion.matches; sync(); });
  on(toggle, 'click', () => { paused = !paused; sync(); });
  on(band, 'focusin', e => {
    if (!e.target.matches(':focus-visible') || !animations.length) return;
    focused = true;
    sync();
    const index = links.indexOf(e.target);
    const anim = animations[index];
    const elapsed = (anim.currentTime - anim.effect.getTiming().delay) % duration;
    shift(elapsed * speed - band.clientWidth / 2);
  });
  on(band, 'focusout', () => { focused = false; sync(); });
  on(band, 'pointerleave', () => { hovering = false; sync(); });
  on(band, 'pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = { x:e.clientX, moved:false };
    sync();
  });
  on(band, 'pointermove', e => {
    if (!drag) {
      const overLink = e.pointerType === 'mouse' && !!e.target.closest('a');
      if (overLink !== hovering) { hovering = overLink; sync(); }
      return;
    }
    if (!e.isPrimary || !animations.length) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 6) return;
    band.setPointerCapture(e.pointerId);
    drag.moved = true;
    drag.x = e.clientX;
    shift(dx);
  });
  function release(e) {
    if (!drag || !e.isPrimary) return;
    if (drag.moved) hovering = false;
    drag = null;
    sync();
  }
  on(window, 'pointerup', release);
  on(window, 'pointercancel', release);
  return () => {
    controller.abort();
    resize.disconnect();
    observer.disconnect();
    animations.forEach(anim => anim.cancel());
    delete strip.dataset.loop;
    toggle.hidden = true;
  };
}
