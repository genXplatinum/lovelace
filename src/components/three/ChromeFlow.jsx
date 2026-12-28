import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils } from 'three';

// The first frame is also the still used when motion or WebGL is unavailable.
export default function ChromeFlow({ playing, onReady }) {
  const rig = useRef();
  const sculpture = useRef();
  const ring = useRef();
  const satellite = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const time = useRef(0);
  const ready = useRef(false);

  useEffect(() => {
    if (!playing) return;
    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      pointer.current.x = 2 * event.clientX / window.innerWidth - 1;
      pointer.current.y = 1 - 2 * event.clientY / window.innerHeight;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [playing]);

  useFrame((_, delta) => {
    if (!ready.current) {
      ready.current = true;
      requestAnimationFrame(onReady);
    }
    if (!playing) return;
    const dt = Math.min(delta, 1 / 24);
    time.current += dt;
    const t = time.current;
    const { x, y } = pointer.current;
    rig.current.rotation.y = MathUtils.damp(rig.current.rotation.y, x * .25, 3, dt);
    rig.current.rotation.x = MathUtils.damp(rig.current.rotation.x, -y * .16, 3, dt);
    rig.current.position.y = Math.sin(t * .46) * .055;
    sculpture.current.rotation.z = t * .095;
    sculpture.current.rotation.x = t * .062;
    ring.current.rotation.z = -t * .18;
    satellite.current.position.x = Math.cos(t * .5) * 1.8;
    satellite.current.position.y = Math.sin(t * .5) * 1.1;
    satellite.current.rotation.x = t * .36;
    satellite.current.rotation.y = t * .2;
  });

  return (
    <group ref={rig} scale={0.91}>
      <group ref={sculpture}>
        <mesh rotation={[0.5, -0.3, 0.1]} castShadow>
          <torusKnotGeometry args={[1.02, 0.3, 240, 32, 2, 3]} />
          <meshPhysicalMaterial
            color="#f2f3f7"
            metalness={0.92}
            roughness={0.14}
            clearcoat={0.8}
            clearcoatRoughness={0.12}
          />
        </mesh>
        <mesh rotation={[-0.85, 0.55, 0.32]} scale={0.68}>
          <torusGeometry args={[1.35, 0.045, 16, 128]} />
          <meshStandardMaterial color="#b8c4ff" emissive="#4559c6" emissiveIntensity={1.15} />
        </mesh>
      </group>
      <mesh ref={ring} rotation={[1.08, 0.22, 0]} scale={1.34}>
        <torusGeometry args={[1.6, 0.035, 12, 128]} />
        <meshStandardMaterial color="#ff6b4a" emissive="#a93420" emissiveIntensity={0.8} />
      </mesh>
      <mesh ref={satellite} position={[1.8, 0, -0.45]}>
        <octahedronGeometry args={[0.18, 2]} />
        <meshStandardMaterial color="#3f51d7" emissive="#2334a8" emissiveIntensity={1.1} metalness={0.5} roughness={0.2} />
      </mesh>
    </group>
  );
}
