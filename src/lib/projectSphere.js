// The cards are billboards on a single rotating cloud. Rotation is shared;
// projection, layering and hit testing are handled by the browser's 3D space.
export const identity = Object.freeze([1, 0, 0, 0]);
const TAU = Math.PI * 2;
export const IDLE = TAU / (36 * Math.SQRT2);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const unit = v => {
  const length = Math.hypot(...v) || 1;
  return v.map(n => n / length);
};
const multiply = ([a,b,c,d], [w,x,y,z]) => [
  a*w-b*x-c*y-d*z, a*x+b*w+c*z-d*y, a*y-b*z+c*w+d*x, a*z+b*y-c*x+d*w,
];

// Art-directed starting pose; each slot keeps its own depth and print size.
export const SPECS = [
  [-.80,-.49,.34], [.55,.68,-.47], [.47,-.71,.50],
  [-.50,.72,.48], [.14,-.22,-.96], [.91,.28,.29],
].map(unit);
const RADIAL = [1.06, .98, 1.13, 1.02, .89, 1.12];
const PRINT = [1.09, .99, .87, .94, 1.14, 1.08];

export function rotate(q, yaw, pitch) {
  const hy = yaw/2, hp = pitch/2;
  const aroundY = [Math.cos(hy), 0, Math.sin(hy), 0];
  const aroundX = [Math.cos(hp), Math.sin(hp), 0, 0];
  return unit(multiply(multiply(aroundX, aroundY), q));
}

export function spinPoint(q, v) {
  const [w,x,y,z] = q;
  return multiply(multiply(q, [0,...v]), [w,-x,-y,-z]).slice(1);
}

export function wheelImpulse({deltaX=0, deltaY=0, deltaMode=0, ctrlKey=false, height=480}) {
  if (ctrlKey) return 0;
  const n = Math.abs(deltaX) > .5 ? deltaX : deltaY;
  const px = n * (deltaMode === 1 ? 16 : deltaMode === 2 ? height : 1);
  return Number.isFinite(px) ? clamp(px * .015, -7.5, 7.5) : 0;
}

export function dragAngles(x, y) {
  return {yaw:x*.00425, pitch:y === 0 ? 0 : -y*.00425};
}

export function momentum(velocity, idleSpeed, dt) {
  const idle = (Math.sign(velocity) || 1) * idleSpeed;
  return idle + (velocity - idle) * Math.exp(-1.46 * dt);
}

export function sphereFrame(q, width, height, arrival) {
  const span = Math.min(width, height);
  const radius = span * .374;
  const perspective = Math.max(1, Math.max(width, height) * 1.30);
  const cardSize = Math.min(span * .218, 250);
  const cards = SPECS.map((p, i) => {
    const [x,y,z] = spinPoint(q, p);
    const r = radius * RADIAL[i] * arrival;
    const stackDepth = (i - (SPECS.length - 1) / 2) * 2 * (1 - arrival);
    return {x:x*r, y:y*r, z:z*r+stackDepth, scale:.42+(PRINT[i]-.42)*arrival};
  });
  return {cards, perspective, cardSize};
}

export function galleryHit(x,y,width,height) {
  return width > 0 && height > 0 && x >= 0 && x <= width && y >= 0 && y <= height;
}
