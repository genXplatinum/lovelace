import * as T from 'three';
import { light, TAU } from './model.js';
import { wheel } from './wheel.js';
import { jewel } from './jewel.js';
import { perfume } from './perfume.js';

const models={varro:wheel,nayira:jewel,lehra:perfume};
const clamp=T.MathUtils.clamp;
const path=(slug,index,asset)=>'/editions/'+slug+'/'+asset+(index||'')+'.webp';

function live(canvas,slug){
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl || !gl.getExtension('EXT_color_buffer_float'))return null;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.86;
  const camera=new T.PerspectiveCamera(29,1,.1,30);
  camera.position.z=8.25;
  const scene=new T.Scene();
  light(scene);
  const root=new T.Group();
  scene.add(root);
  const pose=models[slug](root);
  return {
    resize(width,height){
      const ratio=Math.min(2,devicePixelRatio,1190/Math.max(width,height));
      renderer.setSize(Math.round(width*ratio),Math.round(height*ratio),false);
      camera.aspect=width/height;
      camera.zoom=Math.min(1,camera.aspect);
      camera.updateProjectionMatrix();
    },
    draw(yaw,pitch,t,open,blend){
      pose(yaw,pitch,t,open,blend);
      renderer.render(scene,camera);
    },
    dispose(){
      scene.traverse(obj=>{
        if(!obj.isMesh)return;
        obj.geometry.dispose();
        obj.material.map?.dispose();
        obj.material.dispose();
      });
      renderer.dispose();
    }
  };
}

// Pre-rendered views of the same geometry for browsers without WebGL2.
function turntable(canvas,slug,onLoad){
  const ctx=canvas.getContext('2d');
  let variant=-1,sheet,alive=true;
  return {
    resize(){canvas.width=canvas.height=512},
    draw(yaw,pitch,t,open,blend){
      const next=slug==='varro'&&open>.5 ? 1 : blend;
      if(next!==variant){
        variant=next;
        sheet=new Image();
        sheet.onload=()=>{if(alive)onLoad()};
        sheet.src=path(slug,variant,'angles');
      }
      if(!sheet.naturalWidth)return false;
      const i=((Math.round(yaw/TAU*32)%32)+32)%32;
      const edge=sheet.naturalWidth/8;
      const d=512*(slug==='nayira'?1+open*.22:1);
      ctx.clearRect(0,0,512,512);
      ctx.drawImage(sheet,i%8*edge,Math.floor(i/8)*edge,edge,edge,256-d/2,256-d/2,d,d);
    },
    dispose(){alive=false;sheet.onload=null}
  };
}

function attach(host) {
  const slug=host.dataset.model;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const abort=new AbortController();
  const listen=(node,event,handler)=>node?.addEventListener(event,handler,{signal:abort.signal});
  const panel=host.closest('[data-showroom]');
  const pause=panel?.querySelector('[data-pause]');
  const detail=panel?.querySelector('[data-detail]');
  const compact=!panel;
  let frame=0,last=0,time=0,open=0,yaw=0,pitch=0,drift=0,spin=0,expanded=false;
  let visible=false,paused=reduced.matches,active,engine,canvas,dirty=true;
  let heldUntil=0;
  let blend=Number(document.body.dataset.scent||0);
  const sample=()=>Number(document.body.dataset.scent||0);
  const tick=now=>{
    frame=0;
    if(!visible||document.hidden||!engine)return;
    const dt=Math.min(.07,(now-last)*.001);
    const moving=!paused&&!active;
    const held=now<heldUntil;
    const target=Number(expanded);
    if(!dirty && Math.abs(open-target)<.001 && spin===0 && !moving)return;
    if(!dirty&&held&&open===target&&!spin)return request();
    if(!dirty&&dt<1/(compact?24:40))return request();
    last=now;
    if(moving&&!held){
      time+=dt;
      drift=Math.sin(time*.744)*(slug==='varro'?.61:.51);
    }
    open=reduced.matches?target:T.MathUtils.damp(open,target,7,dt);
    if(Math.abs(open-target)<.001)open=target;
    if(spin)spin=Math.max(0,spin-dt*2.6);
    const angle=yaw+drift+(spin?TAU*spin*spin*(3-2*spin):0);
    if(engine.draw(angle,pitch,time,open,blend)!==false&&!host.dataset.ready)host.dataset.ready='true';
    dirty=false;
    request();
  };
  function request(){
    if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function redraw(){dirty=true;request()}
  function resize(){
    if(!engine||!host.clientWidth||!host.clientHeight)return;
    engine.resize(host.clientWidth,host.clientHeight);
    redraw();
  }
  function init(fallback=false){
    canvas=document.createElement('canvas');
    canvas.setAttribute('aria-hidden','true');
    if(!fallback){
      try{engine=live(canvas,slug)}catch{engine=null}
    }
    if(!engine){
      canvas=document.createElement('canvas');
      engine=turntable(canvas,slug,redraw);
      host.dataset.mode='frames';
    } else {
      host.dataset.mode='webgl';
      listen(canvas,'webglcontextlost',e=>{
        e.preventDefault();
        engine.dispose();engine=null;canvas.remove();
        init(true);
      });
    }
    host.append(canvas);
    resize();
  }
  function syncPause(){
    if(!pause)return;
    pause.textContent=paused?'Play motion':'Pause motion';
    pause.setAttribute('aria-label',pause.textContent);
  }
  function freeze(){
    if(!compact)paused=true;
    else heldUntil=performance.now()+2200;
    syncPause();
  }
  syncPause();
  listen(host,'motion',e=>{paused=e.detail;heldUntil=0;redraw()});
  listen(pause,'click',()=>{paused=!paused;syncPause();redraw()});
  listen(detail,'click',()=>{
    expanded=!expanded;
    detail.setAttribute('aria-pressed',String(expanded));
    detail.textContent=expanded?detail.dataset.back:detail.dataset.detail;
    yaw=pitch=drift=time=0;
    redraw();
  });
  listen(reduced,'change',()=>{paused=reduced.matches;heldUntil=0;syncPause();redraw()});
  listen(host,'pointerdown',e=>{
    if(e.button!==0||active)return;
    active={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId};
    host.setPointerCapture(e.pointerId);
  });
  listen(host,'pointermove',e=>{
    if(!active||e.pointerId!==active.id)return;
    const dx=e.clientX-active.x;
    const dy=e.clientY-active.y;
    if(!active.moved&&Math.hypot(dx,dy)<4)return;
    active.moved=true;
    yaw=active.yaw+dx*TAU/host.clientWidth;
    pitch=clamp(active.pitch+dy*3/host.clientHeight,-1.5,1.5);
    redraw();
  });
  listen(host,'pointerup',e=>{
    if(compact&&active?.id===e.pointerId&&!active.moved&&Math.abs(e.clientX-active.x)<4&&Math.abs(e.clientY-active.y)<4)
      host.parentElement.querySelector('.display-title')?.click();
  });
  listen(host,'lostpointercapture',()=>{
    if(active?.moved)freeze();
    active=null;redraw();
  });
  listen(host,'keydown',e=>{
    if(compact&&e.key==='Enter')host.parentElement.querySelector('.display-title')?.click();
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home',' '].includes(e.key))return;
    e.preventDefault();
    if(e.key===' '){paused=!paused;syncPause()}
    else{
      freeze();
      if(e.key==='Home')yaw=pitch=drift=time=0;
      else if(e.key==='ArrowLeft'||e.key==='ArrowRight'||host.dataset.mode==='frames')
        yaw+=['ArrowLeft','ArrowDown'].includes(e.key)?-TAU/24:TAU/24;
      else pitch=clamp(pitch+(e.key==='ArrowUp'?-.15:.15),-1.5,1.5);
    }
    redraw();
  });
  const mutations=new MutationObserver(()=>{
    if(blend===sample())return;
    blend=sample();yaw=pitch=drift=time=0;
    host.querySelector('img').src=path(slug,blend,'pose');
    spin=reduced.matches||paused?0:1;
    redraw();
  });
  if(slug==='lehra')mutations.observe(document.body,{attributes:true,attributeFilter:['data-scent']});
  const resizeObserver=new ResizeObserver(resize);
  resizeObserver.observe(host);
  const view=new IntersectionObserver(entries=>{
    visible=entries.at(-1).isIntersecting;
    if(visible&&!engine)init();
    if(visible)redraw();
  });
  view.observe(host);
  listen(document,'visibilitychange',redraw);
  return ()=>{
    abort.abort();
    view.disconnect();mutations.disconnect();resizeObserver.disconnect();
    cancelAnimationFrame(frame);
    engine?.dispose();canvas?.remove();
    delete host.dataset.ready;
  };
}

export function mount(root){
  const hosts=[...root.querySelectorAll('[data-model]')];
  const unmount=hosts.map(attach);
  const button=root.querySelector('[data-play]');
  if(button){
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    let paused=media.matches;
    const label=()=>{button.textContent=paused?'Play motion':'Pause motion'};
    const onChange=()=>{paused=media.matches;label()};
    const toggle=()=>{
      paused=!paused;
      hosts.forEach(host=>host.dispatchEvent(new CustomEvent('motion',{detail:paused})));
      label();
    };
    label();
    button.addEventListener('click',toggle);
    media.addEventListener('change',onChange);
    unmount.push(()=>{button.removeEventListener('click',toggle);media.removeEventListener('change',onChange)});
  }
  return ()=>unmount.forEach(fn=>fn());
}
if(location.pathname.startsWith('/editions/'))mount(document);
