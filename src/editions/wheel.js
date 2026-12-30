import * as T from 'three';
import {TAU, metal, mesh, group, drum, hoop, box, fuse} from './model.js';

function lathe(parent, profile, material) {
  const curve = profile.map(([r,z])=>new T.Vector2(r,z));
  mesh(parent,new T.LatheGeometry(curve,112),material).rotation.x=Math.PI/2;
}

export function wheel(root){
  const tyre=group(root),rim=group(root),brake=group(root);
  const dark=metal(0x17191d,.54,.27,{side:T.DoubleSide,envMapIntensity:.19});
  const carbon=metal(0x0a0c0d,.6,.16,{envMapIntensity:.1});
  const steel=metal(0x717275,.29,1,{envMapIntensity:.43});
  const lip=metal(0xf7f6ee,.094);
  const alloy=metal(0xc2c5cb,.21,1,{side:T.DoubleSide,envMapIntensity:.65});
  const barrel=metal(0x393c43,.33,1,{side:T.DoubleSide,envMapIntensity:.39});
  const gunmetal=metal(0x232327,.29,1,{envMapIntensity:.38});
  const orange=metal(0xff3901,.24,.37,{envMapIntensity:.36});
  const edge=[[1.39,.48],[1.47,.506],[1.54,.493],[1.62,.477],[1.69,.451],[1.74,.39],[1.76,.32]];
  lathe(tyre,[...edge,...edge.slice().reverse().map(([r,z])=>[r,-z]),edge[0]],dark);
  for(const z of [-.26,-.09,.09,.26])hoop(tyre,1.745,.019,carbon,0,0,z);
  for(const r of [1.47,1.515,1.59,1.674])hoop(tyre,r,.011,dark,0,0,.496-(r-1.47)*.21);
  for(let i=0;i<112;i++){
    const slice=group(tyre);
    slice.rotation.z=i*TAU/112;
    for(const side of [-1,1]){
      const tread=mesh(slice,new T.BoxGeometry(.024,.035,.33),carbon,0,1.748,side*.236);
      tread.rotation.y=side*.35;
    }
  }
  lathe(rim,[[1.38,-.5],[1.435,-.5],[1.438,.508],[1.42,.55],[1.38,.548],[1.36,.51],[1.38,-.5]],barrel);
  for(const [r,t,z,m] of [[1.43,.027,.52,lip],[1.38,.027,.52,alloy],[1.35,.014,.51,gunmetal],[1.36,.018,.47,lip],[1.4,.03,-.5,steel]])hoop(rim,r,t,m,0,0,z);
  // Forged, split Y spokes with a recessed hub and diamond turned edges.
  for(let i=0;i<5;i++){
    const axis=group(rim);
    axis.rotation.z=i*TAU/5;
    for(const side of [1,-1]){
      const outline=new T.Shape();
      outline.moveTo(-.035,.22);
      outline.lineTo(.137,.27);
      outline.lineTo(.116,.59);
      outline.bezierCurveTo(.18,.97,.34,1.22,.46,1.31);
      outline.lineTo(.293,1.36);
      outline.lineTo(.015,.67);
      outline.lineTo(-.035,.59);
      outline.closePath();
      const spoke=mesh(axis,new T.ExtrudeGeometry(outline,{depth:.105,bevelSize:.028,bevelThickness:.033,bevelSegments:3,curveSegments:12}),alloy,0,0,.26);
      spoke.rotation.x=.114;
      spoke.scale.x=side;
    }
    const bolt=group(axis,0,-.235,.416);
    drum(bolt,.074,.047,carbon,0);
    drum(bolt,.048,.059,steel,.012,6);
    drum(bolt,.024,.003,gunmetal,.043,6);
    for(let j=0;j<6;j++){
      const a=j*TAU/30;
      const rivet=group(axis,1.317*Math.sin(a),1.317*Math.cos(a),.478);
      drum(rivet,.023,.029,lip,0,8);
      drum(rivet,.012,.032,gunmetal,0,6);
    }
  }
  drum(rim,.337,.17,alloy,.324);
  drum(rim,.178,.065,gunmetal,.402);
  hoop(rim,.164,.011,lip,0,0,.441);
  for(const side of [-1,1])box(rim,.044,.177,.022,.004,orange,side*.045,0,.445).rotation.z=-side*.5;

  drum(brake,1.181,.153,gunmetal,0);
  for(const z of [-.085,.085])drum(brake,1.18,.046,steel,z);
  drum(brake,.604,.19,barrel,.08);
  hoop(brake,.61,.019,gunmetal,0,0,.15);
  for(let i=0;i<28;i++){
    const a=group(brake);
    a.rotation.z=TAU*i/28;
    for(let j=0;j<5;j++){
      const drill=group(a,.044*j,.736+j*.094,.109);
      drum(drill,.027,.003,gunmetal,0,9);
    }
    if(i%2===0){
      const screw=group(a,0,.524,.18);
      drum(screw,.048,.02,steel,0,6);
    }
  }
  const caliper=group(brake,-1,0,0);
  box(caliper,.394,1.03,.449,.136,orange);
  for(const y of [-.29,.29])box(caliper,.16,.31,.055,.024,orange,.135,y,.205);
  for(const y of [-.11,0,.11])box(caliper,.185,.033,.017,.006,gunmetal,-.02,y,.224);
  for(const part of [rim,brake,tyre])fuse(part);
  return (yaw,pitch,time,open)=>{
    root.rotation.set(.18+pitch,-.57+yaw-open*.52,-.14,'YXZ');
    rim.rotation.z=tyre.rotation.z=-.15*time;
    brake.position.z=-1.36*open;
    rim.position.z=1.33*open;
    root.scale.setScalar(1-.307*open);
  };
}
