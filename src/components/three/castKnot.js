import { BufferAttribute, Curve, TubeGeometry, Vector3 } from 'three';

// A closed trefoil follows the same two turns and three crossings as the studio mark.
class Trefoil extends Curve {
  getPoint(t, out = new Vector3()) {
    const a = t * Math.PI * 2;
    const r = 1 + .445 * Math.cos(3 * a);
    return out.set(r * Math.cos(2 * a), r * Math.sin(2 * a), .555 * Math.sin(3 * a));
  }
}

export function castKnot() {
  const curve = new Trefoil();
  const turns = 288;
  const sides = 160;
  const radius = .397;
  const geo = new TubeGeometry(curve, turns, radius, sides, true);
  const samples = curve.getPoints(80).slice(0, -1);
  const p = new Vector3(), n = new Vector3();
  const { position, normal } = geo.attributes;
  const shade = new Float32Array(position.count);

  for (let i = 0; i <= turns; ++i) {
    const t = i * 2 * Math.PI / turns;
    const origin = curve.getPointAt(i / turns);
    const tubeRadius = radius + .036 * Math.sin(3 * t + .4);
    for (let j = 0; j <= sides; ++j) {
      const k = i * (sides + 1) + j;
      const a = j * Math.PI * 2 / sides;
      const twist = a + t * 2;
      // Twist each soft triangular cross-section, then cut shallow flutes into one edge.
      const edge = Math.pow((1 + Math.cos(twist - .4)) * .5, 5);
      const ribs = edge * Math.sin(18 * twist) * .007;
      const width = tubeRadius + .028 * Math.sin(3 * twist) + ribs;
      n.fromBufferAttribute(normal, k);
      p.copy(origin).addScaledVector(n, width);
      position.setXYZ(k, p.x, p.y, p.z);
      let occlusion = 0;
      // Keep all 80 samples in order. Avoid writing a temporary Vector3 for
      // every ray and skip division for contributions that clamp to zero.
      for (let s = 0; s < samples.length; s++) {
        const q = samples[s];
        const x = q.x - p.x, y = q.y - p.y, z = q.z - p.z;
        const d2 = x*x + y*y + z*z;
        if (d2 >= 4) continue;
        const facing = x*n.x + y*n.y + z*n.z + .18;
        if (facing > 0) occlusion += facing / (d2 * d2 + .02);
      }
      shade[k] = Math.exp(-occlusion * .038);
    }
  }
  // Match the normals on both sides of each parameter seam.
  geo.computeVertexNormals();
  function smooth(first, last) {
    n.fromBufferAttribute(normal, first).add(p.fromBufferAttribute(normal, last)).normalize();
    normal.setXYZ(first, n.x, n.y, n.z);
    normal.setXYZ(last, n.x, n.y, n.z);
  }
  for (let i=0; i<=turns; ++i) smooth(i*(sides+1), i*(sides+1)+sides);
  for (let j=0; j<=sides; ++j) smooth(j, turns*(sides+1)+j);
  geo.setAttribute('cavity', new BufferAttribute(shade, 1));
  return geo;
}
