import test from 'node:test';
import assert from 'node:assert/strict';
import { identity, rotate, spinPoint, wheelImpulse, dragAngles, momentum, sphereFrame, SPECS, galleryHit } from '../src/lib/projectSphere.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);

test('front and rear trade places through genuine depth, without deforming the sphere',()=>{
  const turn=rotate(identity,Math.PI,0);
  const front=spinPoint(turn,[0,0,1]);
  near(front[0],0); near(front[2],-1);
  const q=rotate(rotate(identity,.7,.31),-.4,.22);
  const a=SPECS[0], b=SPECS[2], p=spinPoint(q,a), r=spinPoint(q,b);
  near(Math.hypot(...a.map((v,i)=>v-b[i])),Math.hypot(...p.map((v,i)=>v-r[i])));
});
test('wheel gives signed yaw; a drag steers both axes',()=>{
  assert.ok(wheelImpulse({deltaY:120})>0);
  assert.equal(wheelImpulse({deltaX:-80,deltaY:120}),-wheelImpulse({deltaY:80}));
  assert.equal(wheelImpulse({deltaY:120,ctrlKey:true}),0);
  assert.deepEqual(dragAngles(0,0),{yaw:0,pitch:0});
  const d=dragAngles(100,-100);
  assert.ok(d.yaw>0&&d.pitch>0);
});
test('momentum decays without instantly erasing the wheel direction',()=>{
  let a=momentum(2,.08,.04), b=momentum(-2,.08,.04);
  assert.ok(a>0.08&&a<2&&b<-.08&&b>-2);
  for(let i=0;i<700;i++) a=momentum(a,.08,.016);
  assert.ok(Math.abs(a-.08)<.001);
});
test('the gallery uses the full canvas, with continuous foreground magnification',()=>{
  for(const [w,h] of [[320,610],[640,589],[1440,850]]){
    let range=0,minEdge=1,maxPixelSize=0;
    for(let i=0;i<160;i++){
      const f=sphereFrame(rotate(identity,i*.11,i*.037),w,h,1);
      assert.equal(f.cards.length,SPECS.length);
      for(const c of f.cards){
        const zoom=f.perspective/(f.perspective-c.z);
        const face=f.cardSize*c.scale*zoom;
        range=Math.max(range,Math.abs(c.x*zoom));
        minEdge=Math.min(minEdge,Math.min(w/2+c.x*zoom,h/2+c.y*zoom)/Math.min(w,h));
        maxPixelSize=Math.max(maxPixelSize,face);
        assert.ok(Number.isFinite(zoom)&&zoom>=.68&&zoom<=1.6);
      }
    }
    assert.ok(range>Math.min(w,h)*.35,'large orbit, not a centered carousel');
    assert.ok(minEdge<.15,'front cards reach the perimeter');
    assert.ok(maxPixelSize>Math.min(w,h)*.27,'foreground art gets room to breathe');
  }
});

test('wheel reaches the gallery edges; momentum is still noticeable after half a second',()=>{
  assert.ok(galleryHit(4,42,640,580));
  assert.ok(galleryHit(635,562,640,580));
  assert.ok(!galleryHit(641,42,640,580));
  assert.ok(momentum(2,.123,.5)>1);
});
