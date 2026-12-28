import { Euler, Matrix3, Matrix4, SphereGeometry } from 'three';
import { castKnot } from './castKnot';
import { vertex, fragment } from './metal';

const lights = [
  [[.18,.08,.96], [.54,.52,1], [1,.47,.72], [.23,.87,1]],
  [[.57,.048,.17], [1,.28,.04], [1,.76,.18], [1,.86,.75]],
  [[.01,.18,.24], [.02,.61,.56], [.81,1,.26], [.34,.98,.88]],
];
const keys = ['deep', 'sky', 'hot', 'ice'];
const pearls = [
  [-1.43, 1.26, .12, .19],
  [1.25, 1.45, -.38, .088],
  [1.31, -1.08, .28, .23],
  [-1.46, -.94, .23, .085],
];

// Use the original geometry and shaders directly. Both the worker and the
// main-thread fallback run this exact renderer, with one shared sphere mesh.
function programFor(gl) {
  const program = gl.createProgram();
  function attach(type, code) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, 'precision highp float;\n' + code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER, `
    uniform mat4 modelViewMatrix, projectionMatrix;
    uniform mat3 normalMatrix;
    attribute vec3 position, normal;
  ` + vertex);
  attach(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || 'WebGL program unavailable');
  }
  gl.useProgram(program);
  return program;
}

function upload(gl, program, geometry) {
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buffers = [];
  function buffer(target, array) {
    const handle = gl.createBuffer();
    buffers.push(handle);
    gl.bindBuffer(target, handle);
    gl.bufferData(target, array, gl.STATIC_DRAW);
  }
  for (const name of ['position','normal','cavity']) {
    const field = geometry.attributes[name];
    if (!field) continue;
    const loc = gl.getAttribLocation(program, name);
    buffer(gl.ARRAY_BUFFER, field.array);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, field.itemSize, gl.FLOAT, false, 0, 0);
  }
  buffer(gl.ELEMENT_ARRAY_BUFFER, geometry.index.array);
  gl.bindVertexArray(null);
  const count = geometry.index.count;
  const type = geometry.index.array instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
  return {
    draw() {
      gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES, count, type, 0);
    },
    dispose() {
      gl.deleteVertexArray(vao);
      buffers.forEach(b => gl.deleteBuffer(b));
    },
  };
}

export function createScene(canvas, onReady, onLost) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!gl) throw new Error('No WebGL 2 context');
  canvas.addEventListener('webglcontextlost', onLost, { once: true });
  const program = programFor(gl);
  const uniforms = {};
  for (const name of [...keys,'modelViewMatrix','projectionMatrix','normalMatrix','bead','time']) {
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  const knot = upload(gl, program, castKnot());
  const bead = upload(gl, program, new SphereGeometry(1, 48, 32));
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0,0,0,0);

  const range = .1 * Math.tan(16 * Math.PI / 180);
  const projection = new Matrix4().makePerspective(-range,range,range,-range,.1,1000);
  gl.uniformMatrix4fv(uniforms.projectionMatrix, false, projection.elements);
  const mat = new Matrix4(), rig = new Matrix4(), normal = new Matrix3(), angles = new Euler();
  function draw(mesh) {
    gl.uniformMatrix4fv(uniforms.modelViewMatrix, false, mat.elements);
    gl.uniformMatrix3fv(uniforms.normalMatrix, false, normal.getNormalMatrix(mat).elements);
    mesh.draw();
  }

  const colour = lights[0].map(values => Float32Array.from(values));
  let tick = 0, prior = 0, frame = 0, ready = false;
  let pitch = 0, yaw = 0, spin = 0, speed = 0;
  const state = { playing: false, finish: 0, gripped: false, x: 0, y: 0, pitch: 0, yaw: 0 };

  function paint(now) {
    frame = 0;
    const dt = prior ? Math.min(.08, Math.max(0, (now-prior)/1000)) : 0;
    prior = now;
    if (state.playing && !state.gripped) {
      tick += dt;
      spin += speed * dt;
      speed *= Math.exp(-dt*4);
    }
    const f = !ready || !state.playing || state.gripped ? 1 : 1 - Math.exp(-dt*4);
    const palette = lights[state.finish];
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (let i=0; i<keys.length; ++i) {
      const rgb = colour[i];
      for (let j=0; j<3; ++j) rgb[j] += (palette[i][j] - rgb[j])*f;
      gl.uniform3fv(uniforms[keys[i]],rgb);
    }
    gl.uniform1f(uniforms.time,tick);
    gl.uniform1i(uniforms.bead,0);
    pitch += (state.pitch + state.y*.19 - pitch)*f;
    yaw += (state.yaw + spin + state.x*.28 - yaw)*f;
    rig.makeRotationFromEuler(angles.set(pitch,yaw,0));
    rig.scale(scale);
    rig.setPosition(0,.04*Math.sin(tick*.95),-7);
    mat.makeRotationFromEuler(angles.set(.29+.24*Math.sin(tick*.43),-.28+.24*Math.sin(tick*.29),.34+.13*tick));
    mat.premultiply(rig);
    draw(knot);
    gl.uniform1i(uniforms.bead,1);
    for (let i=0; i<pearls.length; ++i) {
      const [x,y,z,r] = pearls[i];
      mat.makeScale(r,r,r).setPosition(x+.065*Math.cos(tick*.95+i*1.2),y+.11*Math.sin(tick*.75+i*1.8),z-7);
      draw(bead);
    }
    if (!ready) {
      ready = true;
      onReady();
    }
    if (state.playing) frame = requestAnimationFrame(paint);
  }

  const scale = { x: .89, y: .89, z: .89 };
  return {
    update(next) {
      if (next.size && (next.size !== canvas.width || next.size !== canvas.height)) {
        canvas.width = canvas.height = next.size;
        gl.viewport(0,0,next.size,next.size);
      }
      if (next.velocity !== undefined) speed = next.velocity;
      if (state.playing !== next.playing && next.playing !== undefined) prior = 0;
      Object.assign(state, next);
      if (!frame) frame = requestAnimationFrame(paint);
    },
    dispose() {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('webglcontextlost', onLost);
      knot.dispose();
      bead.dispose();
      gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
