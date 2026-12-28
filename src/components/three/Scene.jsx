import { Component } from 'react';
import { Canvas } from '@react-three/fiber';
import ChromeFlow from './ChromeFlow';

export default class Scene extends Component {
  state = { unavailable: false };
  static getDerivedStateFromError() { return { unavailable: true }; }
  componentDidCatch() { this.props.onUnavailable(); }

  render() {
    if (this.state.unavailable) return null;
    return (
      <Canvas
        frameloop={this.props.playing ? 'always' : 'demand'}
        dpr={[1, 1.7]}
        camera={{ position: [0, 0, 7], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0, 0);
          gl.domElement.addEventListener('webglcontextlost', this.props.onUnavailable, { once: true });
        }}
      >
        <ChromeFlow {...this.props} />
      </Canvas>
    );
  }
}
