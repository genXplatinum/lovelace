import { createScene } from './ChromeFlow';

let scene;
self.onmessage = ({ data }) => {
  if (data.canvas) {
    try {
      scene = createScene(data.canvas, () => self.postMessage('ready'), () => self.postMessage('lost'));
    } catch {
      self.postMessage('unavailable');
    }
  } else {
    scene?.update(data);
  }
};
