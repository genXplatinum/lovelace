import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, Vector3 } from 'three';
import { castKnot } from './castKnot';
import { vertex, fragment } from './metal';

const lights = [
  [[.18,.08,.96], [.54,.52,1], [1,.47,.72], [.23,.87,1]],
  [[.57,.048,.17], [1,.28,.04], [1,.76,.18], [1,.86,.75]],
  [[.01,.18,.24], [.02,.61,.56], [.81,1,.26], [.34,.98,.88]],
];
const keys = ['deep', 'sky', 'hot', 'ice'];
const palettes = lights.map(values => values.map(tuple => new Vector3(...tuple)));
const pearls = [
  [-1.43, 1.26, .12, .19],
  [1.25, 1.45, -.38, .088],
  [1.31, -1.08, .28, .23],
  [-1.46, -.94, .23, .085],
];
function metal(bead) {
  return {
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: {
      bead: { value: bead }, time: { value: 0 },
      ...Object.fromEntries(keys.map((key,i) => [key,{value:palettes[0][i].clone()}])),
    },
  };
}

export default function ChromeFlow({ playing, onReady, pose, finish }) {
  const geo = useMemo(castKnot, []);
  const rig = useRef(), knot = useRef(), beads = useRef();
  const surface = useMemo(() => metal(false), []);
  const drop = useMemo(() => metal(true), []);
  const tick = useRef(0);
  const ready = useRef(false);
  const invalidate = useThree(s => s.invalidate);
  useEffect(() => {
    const control = pose.current;
    control.render = invalidate;
    invalidate();
    return () => { control.render = null; };
  }, [pose, invalidate, finish, playing]);

  useFrame((_, delta) => {
    const first = !ready.current;
    const dt = Math.min(delta, .08);
    const state = pose.current;
    if (playing && !state.gripped) {
      tick.current += dt;
      state.yaw += state.velocity * dt;
      state.velocity *= Math.exp(-dt*4);
    }
    const t = tick.current;
    const f = first || !playing || state.gripped ? 1 : 1 - Math.exp(-dt*4);
    for (const material of [surface,drop]) {
      material.uniforms.time.value = t;
      keys.forEach((key,i) => material.uniforms[key].value.lerp(palettes[finish][i],f));
    }
    rig.current.position.y = .04*Math.sin(t*.95);
    rig.current.rotation.y = MathUtils.lerp(rig.current.rotation.y, state.yaw + state.x*.28, f);
    rig.current.rotation.x = MathUtils.lerp(rig.current.rotation.x, state.pitch + state.y*.19, f);
    knot.current.rotation.set(.29 + .24*Math.sin(t*.43), -.28 + .24*Math.sin(t*.29), .34 + .13*t);
    beads.current.children.forEach((sphere,i) => {
      sphere.position.y = pearls[i][1] + .11 * Math.sin(t*.75 + i*1.8);
      sphere.position.x = pearls[i][0] + .065 * Math.cos(t*.95 + i*1.2);
    });
    if (first) {
      ready.current = true;
      requestAnimationFrame(onReady);
    }
  });

  return (
    <>
      <group ref={rig} scale={.89}>
        <mesh ref={knot} geometry={geo}>
          <shaderMaterial {...surface} />
        </mesh>
      </group>
      <group ref={beads}>
        {pearls.map(([x,y,z,r]) => (
          <mesh key={x} position={[x,y,z]}>
            <sphereGeometry args={[r,48,32]} />
            <shaderMaterial {...drop} />
          </mesh>
        ))}
      </group>
    </>
  );
}
