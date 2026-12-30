import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const TAU = Math.PI * 2;
export const metal = (color, roughness=.17, metalness=1, extra={}) =>
  new T.MeshStandardMaterial({color, roughness, metalness,...extra});

export function add(parent,obj,x=0,y=0,z=0) {
  parent.add(obj);
  obj.position.set(x,y,z);
  return obj;
}
export function mesh(parent,geo,mat,...xyz) {
  return add(parent,new T.Mesh(geo,mat),...xyz);
}
export const group = (p,...xyz)=>add(p,new T.Group(),...xyz);
export const box = (p,w,h,d,r,m,...xyz)=>mesh(p,new RoundedBoxGeometry(w,h,d,4,r),m,...xyz);
export const hoop = (p,r,t,m,...xyz)=>mesh(p,new T.TorusGeometry(r,t,12,96),m,...xyz);
export const bead = (p,r,m,...xyz)=>mesh(p,new T.SphereGeometry(r,14,10),m,...xyz);
export const drum = (p,r,d,m,z,s=80)=>{
  const part=mesh(p,new T.CylinderGeometry(r,r,d,s),m,0,0,z);
  part.rotation.x=Math.PI/2;
  return part;
};

// Batch the ornamental parts which never move relative to one another.
export function fuse(parent) {
  parent.updateWorldMatrix(true,true);
  const local=new T.Matrix4().copy(parent.matrixWorld).invert();
  const batches=new Map();
  parent.traverse(o=>{
    if (!o.isMesh) return;
    const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry;
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(local,o.matrixWorld));
    if(!batches.has(o.material)) batches.set(o.material,[]);
    batches.get(o.material).push(geo);
  });
  parent.clear();
  batches.forEach((geos,m)=>mesh(parent,mergeGeometries(geos),m));
}

// Latitude/longitude map of a photographic studio, with long strip lights,
// flags, a pale floor and two windows. Floating point keeps specular peaks.
function studioMap(){
  const w=512,h=256, pixels=new Uint16Array(w*h*4);
  const strips=[[.1,.20,.22,.59,3],[.265,.31,.024,.36,10],[.42,.46,.008,.24,18],[.68,.36,.095,.36,5],[.805,.45,.019,.4,9],[.92,.28,.034,.48,4]];
  for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++){
    const u=i/w,v=j/h;
    let b=.025+.14*v;
    if(v<.18)b=1.7;
    if(v>.53)b=.13+(v-.53)*1.8;
    if(v>.64&&v<.703)b=2.3;
    if(v>.49&&v<.535)b=.008;
    for(const [x,y,rx,ry,light] of strips)if(Math.abs(u-x)<rx/2&&Math.abs(v-y)<ry/2)b=light;
    for(const c of [v>.53?1.02:.96,1,v>.53?.90:1.08])pixels[k++]=T.DataUtils.toHalfFloat(b*c);
    pixels[k++]=T.DataUtils.toHalfFloat(1);
  }
  const env=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.HalfFloatType);
  env.mapping=T.EquirectangularReflectionMapping;
  env.minFilter=env.magFilter=T.LinearFilter;
  env.needsUpdate=true;
  return env;
}
let studio;
export function light(scene){
  scene.environment=studio??=studioMap();
  add(scene,new T.DirectionalLight(0xfff4de,2.4),3,6,4);
  add(scene,new T.DirectionalLight(0xc8e2ff,3),-4,1,-2);
  add(scene,new T.DirectionalLight(0xffffff,.6),-4,0,4);
}
