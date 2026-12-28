// A continuous flexible strip. Each film occupies one unit along the ribbon.
// Adjacent meshes share the same edge positions, even while the user winds it.
function createProjection(host, frames, onChange, onOpen) {
 const canvas = host.querySelector('canvas');
 const panel = document.querySelector('#top');
 const fallback = [...host.querySelectorAll('.backup img')];
 const amount = frames.length;
 const cycle = n => ((n % amount) + amount) % amount;
 let travel=0, goal=0, selected=0, paused=false, visible=false, anim=0, last=0, time=0;
 let pointerX=0, pointerY=0, tilt=0, pitch=0, grip=null, frameWidth=1, lost=false;
 let paint=()=>{}, pick=null;
 const textures = new Map();
 const gl = canvas.getContext('webgl',{alpha:true,antialias:true,depth:false,premultipliedAlpha:false,powerPreference:'low-power'});
 function setup(){
  const vertex = `
   precision highp float;
   attribute vec2 v;
   uniform float offset, t, curve;
   uniform vec2 size, mouse;
   varying vec2 uv;
   varying float arc, depth, glint;
   void main(){
    float x = v.x + offset;
    float a = x * curve;
    float distance = sqrt(a*a+.08)-.282843;
    float lift = .22 * (1.-cos(min(distance*2.07,4.1)));
    float wave = .018*sin(a*3.+t*.67) + .009*sin(a*4.5-t*.4);
    float twist = .30*sin(a*2.4+t*.2)+mouse.y*.15;
    float bend = .50*(cos(min(distance*2.8,5.7))-1.);
    float z = bend + v.y*sin(twist)+.055*sin(a*3.+t*.55)+.08*mouse.x*sin(a*2.);
    float y = v.y*cos(twist) + (lift+wave)/curve + .022*mouse.x*a + .023*mouse.y;
    float u = x + .035*mouse.x + v.y*.13*sin(a*2.35) + .028*sin(a*2.6+t*.45);
    uv = vec2(v.x+.5,.5-v.y/.62);
    arc = a;
    depth = bend;
    glint = a*3.2+mouse.x*.7+sin(t*.51)*.6+v.y*.4;
    gl_Position=vec4(vec2(u,y)*size,0.,1.-z*.42);
   }`;
  const fragment = `
   precision mediump float;
   uniform sampler2D pic;
   uniform float pickId;
   varying vec2 uv;
   varying float arc, depth, glint;
   void main(){
    if(pickId>0.){gl_FragColor=vec4(pickId/255.,0.,0.,1.);return;}
    vec4 tex = texture2D(pic,uv);
    if(tex.a<.12) discard;
    float sheen = pow(max(0.,cos(glint-2.35)),19.);
    float pass = pow(max(0.,cos(glint+2.15)),37.);
    float edge = smoothstep(.405,.41,abs(uv.y-.5));
    vec3 colour = tex.rgb * (1.+depth*.34);
    colour = mix(colour,vec3(.1,.24,.44),smoothstep(.5,2.6,abs(arc))*.47);
    colour += vec3(.48,.73,1.) * (sheen*.21 + pass*.24) * (.55+edge*.85);
    colour += vec3(.56,.8,1.)*smoothstep(.493,.5,abs(uv.y-.5))*.44;
    gl_FragColor=vec4(colour,tex.a);
   }`;
  const program=gl.createProgram();
  function attach(type,source){
   const shader=gl.createShader(type);
   gl.shaderSource(shader,source);
   gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER,vertex);attach(gl.FRAGMENT_SHADER,fragment);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const pos=gl.getAttribLocation(program,'v');
  const uniform=key=>gl.getUniformLocation(program,key);
  const offset=uniform('offset'),size=uniform('size'),clock=uniform('t'),mouse=uniform('mouse'),curve=uniform('curve');
  const pickId=uniform('pickId');
  const verts=[];
  for(let n=0;n<=84;n++){const u=n/84-.5;verts.push(u,-.31,u,.31)}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  gl.clearColor(0,0,0,0);
  const art=document.createElement('canvas');
  art.width=1152;art.height=714;
  const c=art.getContext('2d');
  function texture(k){
   const frame=frames[k], tex=gl.createTexture(), img=new Image();
   textures.set(k,{tex,ready:false});
   img.decoding='async';
   img.onload=()=>{
    if(lost)return;
    c.fillStyle='#050c1a';c.fillRect(0,0,1152,714);
    const factor=Math.max(1136/img.width,584/img.height);
    const w=1136/factor,h=584/factor;
    c.drawImage(img,(img.width-w)/2,(img.height-h)/2,w,h,8,65,1136,584);
    c.strokeStyle='rgba(161,198,239,.46)';c.lineWidth=2;c.strokeRect(8,65,1136,584);
    for(const y of [14,670]){
     c.save();c.globalCompositeOperation='destination-out';
     for(let i=0;i<18;i++){
      c.beginPath();if(c.roundRect)c.roundRect(13+i*64,y,38,29,5);else c.rect(13+i*64,y,38,29);c.fill();
     }
     c.restore();
    }
    const serial=String(k+1).padStart(2,'0');
    c.fillStyle='#e9be86';c.font='bold 16px monospace';
    c.fillText('▶   '+serial+'A',28,664);c.fillText('LV   35   •   5219',497,664);
    c.fillText('▶   '+serial,1066,664);c.fillText('LOVELIGHT    '+serial,25,60);
    c.fillStyle='#99b6d9';c.fillRect(0,2,1152,2);c.fillRect(0,710,1152,2);
    gl.bindTexture(gl.TEXTURE_2D,tex);
    for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art);
    textures.get(k).ready=true;
    tick();
   };
   img.src=frame.thumb;
  }
  paint=(picking=false)=>{
   if(lost)return;
   gl.viewport(0,0,canvas.width,canvas.height);
   gl.clear(gl.COLOR_BUFFER_BIT);
   gl.uniform2f(size,frameWidth*2/host.clientWidth,frameWidth*2/host.clientHeight);
   gl.uniform1f(clock,time);
   gl.uniform1f(curve,Math.min(1.1,Math.max(.79,frameWidth/host.clientWidth*2.7)));
   gl.uniform2f(mouse,tilt,pitch);
   let ready=true;
   const radius=host.clientWidth/frameWidth>3.6?4:2;
   for(let n=-radius;n<=radius;n++){
    const which=Math.round(travel)+n, key=cycle(which);
    const data=textures.get(key);
    if(!data){texture(key);if(Math.abs(n)<=1)ready=false;continue}
    if(!data.ready){if(Math.abs(n)<=1)ready=false;continue}
    gl.uniform1f(offset,which-travel);
    gl.uniform1f(pickId,picking?key+1:0);
    gl.bindTexture(gl.TEXTURE_2D,data.tex);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,verts.length/2);
   }
   if(ready)host.classList.add('lit');
  };
  // Render a single pixel of frame IDs so clicks follow the animated surface.
  pick=(x,y)=>{
   const area=canvas.getBoundingClientRect();
   const u=Math.floor((x-area.left)*canvas.width/area.width);
   const v=Math.floor((area.bottom-y)*canvas.height/area.height);
   const pixel=new Uint8Array(4);
   gl.enable(gl.SCISSOR_TEST);
   gl.scissor(u,v,1,1);
   paint(true);
   gl.readPixels(u,v,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
   gl.disable(gl.SCISSOR_TEST);paint();
   return pixel[0]-1;
  };
 }
 function fit(){
  const w=host.clientWidth,h=host.clientHeight,dpr=Math.min(1.65,devicePixelRatio,2200/w);
  frameWidth=Math.min(w*(w<=700?.8:w<=1000?.53:.44),panel.clientHeight*(w<=700?.47:.57));
  canvas.width=Math.floor(w*dpr);
  canvas.height=Math.floor(h*dpr);
  tick();
 }
 function schedule(ms){
  anim=0;
  if(!visible||document.hidden)return;
  const delta=Math.min(.06,(ms-last)*.001);
  if(delta<1/42&&!paused){tick();return}
  last=ms;
  if(!paused)time+=delta;
  tilt+=(pointerX-tilt)*.09;pitch+=(pointerY-pitch)*.09;
  if(!grip)travel+=(goal-travel)*(paused?1:1-Math.exp(-delta*9));
  const moving=Math.abs(travel-goal)>.0005;
  if(!moving&&!grip)travel=goal;
  paint();
  if((!paused&&gl&&!lost)||(moving&&!grip))tick();
 }
 function tick(){if(visible&&!anim&&!document.hidden)anim=requestAnimationFrame(schedule)}
 function choose(value){
  goal=value;
  selected=cycle(goal);
  fallback.forEach((el,i)=>el.src=frames[cycle(selected+i-1)].thumb);
  onChange(frames[selected],selected);
  tick();
 }
 function show(value){visible=value;tick()}
 function pause(value){paused=value;if(value){tilt=pointerX=0;pitch=pointerY=0}tick()}
 panel.addEventListener('pointermove',e=>{
  if(paused||e.pointerType!=='mouse')return;
  pointerX=e.clientX/innerWidth*2-1;pointerY=1-e.clientY/panel.clientHeight*2;
 });
 host.addEventListener('pointerdown',e=>{
  if(e.button!==0||grip)return;
  grip={x:e.clientX,y:e.clientY,id:e.pointerId,from:travel};
  host.setPointerCapture(e.pointerId);
 });
 host.addEventListener('pointermove',e=>{
  if(grip?.id!==e.pointerId)return;
  travel=grip.from+(grip.x-e.clientX)/frameWidth;
  tick();
 });
 function finish(e){
  if(grip?.id!==e.pointerId)return;
  const dx=grip.x-e.clientX,dy=grip.y-e.clientY;
  grip=null;
  if(e.type!=='pointerup'){choose(Math.round(travel));return}
  if(Math.hypot(dx,dy)<8){
   let key;
   if(pick&&host.classList.contains('lit')) key=pick(e.clientX,e.clientY);
   else{
    const index=fallback.findIndex(el=>{
     const r=el.getBoundingClientRect();
     return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
    });
    key=index<0?-1:cycle(selected+index-1);
   }
   if(!frames[key]){tick();return}
   if(key===selected)onOpen(frames[selected]);
   else choose(goal+cycle(key-selected+4)-4);
  }else choose(Math.abs(dx)>18&&Math.abs(dx)<frameWidth*.5?Math.round(travel+Math.sign(dx)*.5):Math.round(travel));
 }
 host.addEventListener('pointerup',finish);
 host.addEventListener('pointercancel',finish);
 host.addEventListener('lostpointercapture',finish);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;host.classList.remove('lit')});
 canvas.addEventListener('webglcontextrestored',()=>{lost=false;textures.clear();setup();tick()});
 if(gl){try{setup()}catch{lost=true}}
 new ResizeObserver(fit).observe(host);
 choose(0);fit();
 return {step:n=>choose(goal+n),show,pause};
}
