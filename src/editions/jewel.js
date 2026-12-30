import * as T from 'three';
import { TAU, metal, mesh, group, hoop, bead, fuse } from './model.js';

// The step cut is modelled in layers. The shader traces a second set of
// facets under the table, where most of a cut stone's colour is visible.
function emerald(setting){
  const ring=(r,y)=>[[-.72,-1],[.72,-1],[1,-.74],[1,.74],[.72,1],[-.72,1],[-1,.74],[-1,-.74]]
    .map(([x,z])=>[x*.61*r,y,z*.763*r]);
  const levels=[[.06,-.38],[.72,-.13],[1,.012],[1,.064],[.87,.154],[.72,.23],[.57,.277],[0,.277]];
  const vertices=[];
  for(let i=1;i<levels.length;i++){
    const a=ring(...levels[i-1]),b=ring(...levels[i]);
    for(let j=0;j<8;j++){
      const k=(j+1)%8;
      vertices.push(...a[j],...b[j],...b[k],...a[j],...b[k],...a[k]);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.computeVertexNormals();
  const material=new T.ShaderMaterial({
    side:T.DoubleSide,
    vertexShader:`
      varying vec3 p,n,v;
      void main(){
        p = position;
        n = normalMatrix*normal;
        vec4 q = modelViewMatrix*vec4(position,1.);
        v = -q.xyz;
        gl_Position = projectionMatrix*q;
      }`,
    fragmentShader:`
      varying vec3 p,n,v;
      void main(){
        vec3 dir=normalize(v), normal=normalize(n);
        vec3 ray=reflect(-dir, normal);
        vec2 uv=p.xz/vec2(.61,.763) + .115*ray.xy;
        vec2 a=abs(uv);
        float depth=max(max(a.x,a.y),.583*(a.x+a.y));
        float slope=step(a.x,a.y)*1.4+step(max(a.x,a.y),.583*(a.x+a.y))*2.6;
        float layer=floor(depth*8.)+slope+sign(uv.x)*.6+sign(uv.y)*.92;
        float flash=.5+.5*sin(layer*4.8+ray.x*5.+ray.y*3.);
        float l=.024+.72*pow(flash,3.)+.08*sin(uv.y*9.+ray.x*5.);
        l+=.27*pow(1.-fract(depth*8.),15.);
        l+=.085*cos(uv.x*5.+2.)*sin(uv.y*4.);
        vec3 c=mix(vec3(.001,.02,.012),vec3(.006,.62,.269),max(0.,l));
        c+=vec3(.12,.21,.17)*(.85*pow(abs(ray.y),14.)+.08*pow(abs(ray.x),10.));
        c+=.07*pow(1.-abs(dot(dir,normal)),4.);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  });
  mesh(setting,geo,material,0,.245,0);
}

export function jewel(root){
  const gold=metal(0xffba52,.18,1,{envMapIntensity:.64}),pale=metal(0xffe2a2,.105);
  const umber=metal(0xb7762b,.2);
  const diamond=metal(0xfaffff,.067,.96,{flatShading:true,envMapIntensity:.85});
  const mount=group(root,0,-.18,0);
  const band=hoop(mount,1.073,.115,gold);
  band.scale.z=1.62;
  for(const side of [1,-1]){
    hoop(mount,1.071,.036,pale,0,0,.17*side);
    hoop(mount,1.111,.018,umber,0,0,.138*side);
    const shoulder=hoop(mount,.358,.047,gold,.71*side,.787,0);
    shoulder.rotation.z=side*.77;
    shoulder.scale.set(.55,1.13,1.4);
    for(let i=0;i<40;i++){
      const theta=side*(.4+i*.056);
      bead(mount,.025,pale,1.097*Math.sin(theta),1.097*Math.cos(theta),.19*side);
    }
    for(let i=0;i<11;i++){
      const t=(.651+i*.121)*side;
      const leaf=group(mount,1.167*Math.sin(t),1.167*Math.cos(t),0);
      leaf.rotation.z=-t;
      for(const z of [-1,1]){
        const petal=bead(leaf,.057,pale,.012,0,z*.07);
        petal.scale.set(1.48,.56,.63);
        petal.rotation.y=-z*.74;
      }
    }
  }
  const setting=group(mount,0,1.08,0);
  const oct=[[.477,-.862],[.695,-.631],[.695,.631],[.477,.862],[-.477,.862],[-.695,.631],[-.695,-.631],[-.477,-.862]];
  for(let i=0;i<8;i++){
    const [x,z]=oct[i],[xx,zz]=oct[(i+1)%8];
    const len=Math.hypot(xx-x,zz-z);
    const edge=group(setting,(x+xx)/2,0,(z+zz)/2);
    edge.rotation.y=-Math.atan2(zz-z,xx-x);
    for(const [y,r] of [[.244,.076],[.15,.044],[-.008,.037]]){
      const rail=mesh(edge,new T.CylinderGeometry(r,r,len+.019,16),gold,0,y,0);
      rail.rotation.z=Math.PI/2;
    }
    const count=Math.round(len/.154);
    for(let k=0;k<count;k++){
      const x0=len*(k/count-.5);
      bead(edge,.033,pale,x0,.323,0);
      bead(edge,.022,gold,x0,.149,0).scale.y=4.7;
      const stone=mesh(edge,new T.IcosahedronGeometry(.082,1),diamond,x0+len/count*.5,.314,0);
      stone.rotation.y=k*1.3;
    }
    const prong=bead(setting,.044,pale,x*.858,.221,z*.867);
    prong.scale.y=4.48;
  }
  fuse(mount);
  emerald(group(mount,0,1.08,0));
  return (yaw,pitch,time,zoom)=>{
    root.rotation.set(.776+pitch+.12*Math.sin(.79*time)+zoom*.39,-.47+yaw,-.38+.07*Math.cos(time*.61),'ZXY');
    root.scale.setScalar(1.15+zoom*.224);
    root.position.y=-.05-.126*zoom;
  };
}
