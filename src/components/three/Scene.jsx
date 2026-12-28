import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import ChromeFlow from './ChromeFlow';

// Keep the homepage usable when a device cannot initialise WebGL.
export default class Scene extends Component {
  state = { unavailable: false };

  static getDerivedStateFromError() {
    return { unavailable: true };
  }

  componentDidCatch() {
    this.props.onUnavailable();
  }

  render() {
    return this.state.unavailable ? null : <StudioCanvas {...this.props} />;
  }
}

function StudioCanvas({ playing, onReady, onUnavailable }) {
  return (
    <Canvas
      className="scene-canvas"
      frameloop={playing ? 'always' : 'demand'}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 6.5], fov: 37 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'default' }}
      onCreated={({ gl }) => {
        gl.setClearColor('#111217', 1);
        gl.domElement.addEventListener('webglcontextlost', onUnavailable, { once: true });
      }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.42} />
        <directionalLight position={[5, 5, 4]} intensity={3.4} color="#ffffff" />
        <directionalLight position={[-5, 1, 2]} intensity={2.2} color="#3f51d7" />
        <pointLight position={[2, -2, 2]} intensity={12} distance={8} color="#b8c4ff" />

        <ChromeFlow playing={playing} onReady={onReady} />

        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={6} position={[0, 5, 3]} scale={[9, 4, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={3.2} position={[-5, 0, 2]} scale={[3, 8, 1]} color="#3f51d7" />
          <Lightformer form="rect" intensity={2.8} position={[5, -1, 2]} scale={[4, 7, 1]} color="#ff6b4a" />
          <Lightformer form="ring" intensity={2.4} position={[2, 2, -1]} scale={3} color="#b8c4ff" />
        </Environment>
      </Suspense>
    </Canvas>
  );
}
