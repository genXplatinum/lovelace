import { useLayoutEffect, useRef } from 'react';
import { dragAngles, galleryHit, identity, IDLE, momentum, rotate, sphereFrame, wheelImpulse } from '../lib/projectSphere';

const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));

export function useProjectSphere(paused) {
  const stage=useRef(null);
  const stepRef=useRef(null);
  const model=useRef({q:identity,yawSpeed:IDLE,pitchSpeed:IDLE,arrival:0,tailYaw:0,tailPitch:0});

  useLayoutEffect(()=>{
    const el=stage.current;
    const space=el.querySelector('.sphere-space');
    const cards=Array.from(space.querySelectorAll('.field-card'));
    const m=model.current;
    let width=el.clientWidth,height=el.clientHeight;
    let frame=0,last=0,active=true,focused=false,gesture=null,skipClick=false;
    let lastPerspective=0, lastCardSize=0;
    const aim={x:0,y:0};
    const parallax={x:0,y:0};

    function paint(){
      const eased=m.arrival*m.arrival*(3-2*m.arrival);
      const f=sphereFrame(rotate(m.q, parallax.x, parallax.y),width,height,eased);
      if(f.perspective!==lastPerspective){
        space.style.perspective=f.perspective.toFixed(2)+'px';
        lastPerspective=f.perspective;
      }
      if(f.cardSize!==lastCardSize){
        space.style.setProperty('--field-size', f.cardSize.toFixed(2)+'px');
        lastCardSize=f.cardSize;
      }
      for(const [i,card] of cards.entries()){
        const p=f.cards[i];
        card.style.transform='translate3d(calc(-50% + '+p.x.toFixed(2)+'px), calc(-50% + '+p.y.toFixed(2)+'px), '+p.z.toFixed(2)+'px) scale('+p.scale.toFixed(4)+')';
      }
    }

    function schedule(){
      if(!frame&&!document.hidden&&active&&!paused&&!focused)frame=requestAnimationFrame(tick);
    }

    function tick(now){
      frame=0;
      if(document.hidden||!active||paused||focused){last=0;return;}
      const dt=last?Math.min((now-last)/1000,.043):.016;
      last=now;
      m.arrival=Math.min(1,m.arrival+dt/1.05);
      if(gesture?.moved){
        const a=1-Math.exp(-dt/(gesture.touch ? .060 : .103));
        const y=(gesture.yaw-gesture.doneYaw)*a,p=(gesture.pitch-gesture.donePitch)*a;
        gesture.doneYaw+=y;gesture.donePitch+=p;
        m.yawSpeed=clamp(y/dt,-7,7);m.pitchSpeed=clamp(p/dt,-7,7);
        m.q=rotate(m.q,y,p);
      }else if(Math.abs(m.tailYaw)+Math.abs(m.tailPitch)>.002){
        // A short drag can finish before the next frame; ease in the rest.
        const a=1-Math.exp(-dt/.09);
        const y=m.tailYaw*a,p=m.tailPitch*a;
        m.tailYaw-=y;m.tailPitch-=p;
        m.q=rotate(m.q,y,p);
      }else{
        m.yawSpeed=momentum(m.yawSpeed,IDLE,dt);
        m.pitchSpeed=momentum(m.pitchSpeed,IDLE,dt);
        m.q=rotate(m.q,m.yawSpeed*dt,m.pitchSpeed*dt);
      }
      const a=1-Math.exp(-dt/.17);
      parallax.x+=(aim.x-parallax.x)*a;parallax.y+=(aim.y-parallax.y)*a;
      paint();schedule();
    }

    function inside(e){
      const r=el.getBoundingClientRect();
      return galleryHit(e.clientX-r.left,e.clientY-r.top,r.width,r.height);
    }

    function wheel(e){
      if(paused||focused||gesture?.moved||!e.cancelable||!inside(e))return;
      const impulse=wheelImpulse({deltaX:e.deltaX,deltaY:e.deltaY,deltaMode:e.deltaMode,ctrlKey:e.ctrlKey,height});
      if(!impulse)return;
      e.preventDefault();
      m.yawSpeed=clamp(m.yawSpeed+impulse,-8,8);
      schedule();
    }

    function down(e){
      skipClick=false;
      if(paused||e.button!==0||!inside(e)||e.target.closest('.enter'))return;
      gesture={id:e.pointerId,touch:e.pointerType==='touch',startX:e.clientX,startY:e.clientY,moved:false,yaw:0,pitch:0,doneYaw:0,donePitch:0,lastMove:e.timeStamp};
    }

    function move(e){
      if(paused)return;
      if(!gesture||gesture.id!==e.pointerId){
        if(e.pointerType!=='touch'&&!focused){
          const r=el.getBoundingClientRect();
          aim.x=clamp((e.clientX-r.left)/r.width-.5,-.5,.5)*.18;
          aim.y=clamp((e.clientY-r.top)/r.height-.5,-.5,.5)*-.16;
        }
        return;
      }
      const dx=e.clientX-gesture.startX,dy=e.clientY-gesture.startY;
      if(!gesture.moved&&Math.hypot(dx,dy)<7)return;
      if(!gesture.moved){
        gesture.moved=true;focused=false;
        m.tailYaw=m.tailPitch=0;
        el.dataset.dragging='';
        el.setPointerCapture(e.pointerId);
      }
      const a=dragAngles(dx,dy);
      gesture.yaw=a.yaw;gesture.pitch=a.pitch;gesture.lastMove=e.timeStamp;
      schedule();
    }

    function release(e){
      if(!gesture||gesture.id!==e.pointerId)return;
      if(gesture.moved){
        skipClick=true;
        if(e.type!=='pointercancel'){
          m.tailYaw=gesture.yaw-gesture.doneYaw;
          m.tailPitch=gesture.pitch-gesture.donePitch;
        }
        if(e.type==='pointercancel'||e.timeStamp-gesture.lastMove>110){
          m.yawSpeed=IDLE;m.pitchSpeed=IDLE;
        }
      }
      gesture=null;
      delete el.dataset.dragging;
      if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
      schedule();
    }

    function click(e){
      if(skipClick&&e.detail){e.preventDefault();e.stopPropagation();skipClick=false;}
    }
    function leave(){
      aim.x=aim.y=0;
      if(gesture&&!gesture.moved)gesture=null;
    }
    function focusIn(e){
      if(e.target.matches(':focus-visible')){focused=true;m.arrival=1;paint();}
    }
    function focusOut(e){
      if(el.contains(e.relatedTarget))return;
      focused=false;schedule();
    }
    const resize=new ResizeObserver(()=>{
      width=el.clientWidth;height=el.clientHeight;paint();
    });
    resize.observe(el);
    const intersect=new IntersectionObserver(([entry])=>{
      active=entry.isIntersecting;
      el.toggleAttribute('data-gallery-framed',entry.intersectionRatio>=.90);
      if(!active)last=0;
      schedule();
    },{threshold:[0,.90]});
    intersect.observe(el);
    const handlers=[
      ['wheel',wheel,{passive:false}],['pointerdown',down],['pointermove',move],
      ['pointerup',release],['pointercancel',release],['lostpointercapture',release],
      ['click',click,true],['pointerleave',leave],['focusin',focusIn],['focusout',focusOut],
    ];
    handlers.forEach(([name,fn,opts])=>el.addEventListener(name,fn,opts));
    document.addEventListener('visibilitychange',schedule);
    stepRef.current=direction=>{
      m.arrival=1;m.q=rotate(m.q,direction*.54,direction*.17);
      if(!paused)m.yawSpeed=direction*.78;
      paint();schedule();
    };
    if(paused)m.arrival=1;
    paint();el.dataset.fieldReady='';schedule();

    return ()=>{
      cancelAnimationFrame(frame);resize.disconnect();intersect.disconnect();
      handlers.forEach(([name,fn,opts])=>el.removeEventListener(name,fn,opts));
      document.removeEventListener('visibilitychange',schedule);
      delete el.dataset.dragging;
      stepRef.current=null;
    };
  },[paused]);

  return {stage,step:direction=>stepRef.current?.(direction)};
}
