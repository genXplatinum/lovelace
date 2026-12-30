import * as T from 'three';
import {metal,box,mesh,hoop,group} from './model.js';

const blends = [
  ['BITTER SUN',0xff4818,0x8d0600,0xff9654],
  ['FIG CLUB',0x98a953,0x324218,0xebe369],
  ['AFTER NINE',0xce7329,0x581605,0xffc65c]
];

function inscription(){
  const art=document.createElement('canvas');
  art.width=1024;art.height=512;
  const ctx=art.getContext('2d');
  const texture=new T.CanvasTexture(art);
  texture.colorSpace=T.SRGBColorSpace;
  texture.anisotropy=4;
  function print(text,size,spacing,y){
    ctx.font='500 '+size+'px Manrope, Arial, sans-serif';
    ctx.textAlign='center';
    const w=ctx.measureText(text).width+(text.length-1)*spacing;
    let left=(1024-w)/2;
    for(const char of text){
      const width=ctx.measureText(char).width;
      ctx.fillText(char,left+width/2,y);
      left+=spacing+width;
    }
  }
  return {texture,draw(i){
    ctx.clearRect(0,0,1024,512);
    ctx.fillStyle=i===2?'#fff3dc':'#200f0c';
    print('LEHRA',128,38,215);
    print(blends[i][0],33,11,320);
    print('EAU DE PARFUM',19,5,421);
    texture.needsUpdate=true;
  }};
}

// Separate front, back and liquid surfaces. The outer skin reflects the
// softboxes while the pigment darkens with the optical path at the edges.
export function perfume(root){
  const body=group(root,0,-.46,0);
  const chrome=metal(0xffffff,.084);
  const brass=metal(0xffcd8d,.2);
  const clear=new T.MeshPhysicalMaterial({roughness:.065,metalness:.95,transparent:true,opacity:.175,depthWrite:false,clearcoat:1,clearcoatRoughness:.014,color:0xfbf8f6});
  const reverse=clear.clone();
  reverse.side=T.BackSide;
  reverse.opacity=.46;
  box(body,2.22,1.95,1,.174,reverse).renderOrder=1;
  box(body,2.22,1.95,1,.174,clear).renderOrder=5;
  const liquid=new T.ShaderMaterial({
    uniforms:{hue:{value:new T.Color()},shade:{value:new T.Color()},glow:{value:new T.Color()}},
    vertexShader:`
      varying vec3 p,n,v;
      void main(){
        p=position;
        n=normalMatrix*normal;
        vec4 view=modelViewMatrix*vec4(position,1.);
        v=-view.xyz;
        gl_Position=projectionMatrix*view;
      }`,
    fragmentShader:`
      varying vec3 p,n,v;
      uniform vec3 hue,shade,glow;
      void main(){
        vec3 ray=reflect(-normalize(v),normalize(n));
        vec2 uv=p.xy/vec2(1.,.719);
        float wall=pow(abs(uv.x),7.);
        float base=pow(abs(uv.y),6.);
        float t=clamp(.51-.65*uv.y+.28*ray.x-.52*wall-.61*base+.18*sin(uv.x*3.),0.,1.);
        vec3 c=mix(shade,hue,t);
        float caustic=pow(.5+.5*cos(3.*uv.x+ray.x*1.2-uv.y*3.1),6.);
        c+=glow*(.39*caustic+.96*pow(base,2.)+.83*pow(wall,3.));
        c+=vec3(.99,.83,.64)*pow(max(0.,ray.y),12.)*.55;
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  });
  box(body,1.99,1.446,.776,.169,liquid,0,.121,0);
  const edge=metal(0xffb378,.143,.74);
  box(body,1.934,.011,.693,.012,edge,0,.837,0);
  box(body,1.97,.051,.743,.023,edge,0,-.818,0);
  box(body,2.112,.034,.864,.016,clear,0,-.925,0).renderOrder=2;
  for(const sign of [-1,1]){
    box(body,.024,1.607,.81,.011,clear,sign*1.032,.046,0).renderOrder=2;
    box(body,1.98,.01,.02,.004,brass,0,-.898,sign*.403);
  }
  for(const [y,r,h,m] of [[.996,.362,.099,chrome],[1.078,.316,.146,brass],[1.143,.331,.026,chrome]]){
    mesh(body,new T.CylinderGeometry(r,r,h,64),m,0,y,0);
  }
  hoop(body,.321,.016,brass,0,1.123,0).rotation.x=Math.PI/2;
  mesh(body,new T.SphereGeometry(.557,80,48),chrome,0,1.589,0);
  const label=inscription();
  mesh(body,new T.PlaneGeometry(1.792,.896),new T.MeshBasicMaterial({map:label.texture,transparent:true,depthWrite:false}),0,.105,.502).renderOrder=6;
  let blend=-1;
  return (yaw,pitch,time,_,variant=0)=>{
    if(blend!==variant){
      blend=variant;
      const [,hue,shade,glow]=blends[blend];
      liquid.uniforms.hue.value.set(hue);
      liquid.uniforms.shade.value.set(shade);
      liquid.uniforms.glow.value.set(glow);
      edge.color.set(glow);
      label.draw(blend);
    }
    root.rotation.set(.106+pitch,-.32+yaw,-.13+.045*Math.sin(time*.89),'ZXY');
    root.position.y=-.115;
    root.scale.setScalar(1.06);
  };
}
