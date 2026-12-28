// The polished surface reflects a procedural cyclorama. Long light strips
// and coloured flags wrap differently around every point of the trefoil.
export const vertex = `
attribute float cavity;
varying vec3 N;
varying vec3 V;
varying float shade;
uniform bool bead;
void main(){
  vec4 pos = modelViewMatrix * vec4(position, 1.);
  V = -pos.xyz;
  N = normalMatrix * normal;
  shade = bead ? 1. : cavity;
  gl_Position = projectionMatrix * pos;
}`;

export const fragment = `
varying vec3 N;
varying vec3 V;
varying float shade;
uniform vec3 deep;
uniform vec3 sky;
uniform vec3 hot;
uniform vec3 ice;
uniform float time;
float strip(float d, float width, float feather) {
  return 1.-smoothstep(width, width + feather, abs(d));
}
float lobe(vec3 r,vec3 c,float scale){
  return pow(max(0.,dot(r,normalize(c))),scale);
}

void main() {
  vec3 n = normalize(N), v = normalize(V);
  vec3 r = reflect(-v,n);
  float rim = 1.-clamp(dot(n,v),0.,1.);
  float drift = .09*sin(time*.5);
  float h = r.y + .29*r.x + .08*r.z + drift;
  float edge = r.x - r.z*.33 + r.y*.2;
  float film = sin(5.*r.x + 4.*r.y + 3.*r.z + time*.38);
  vec3 white = vec3(1.,.995,1.);
  vec3 ink = vec3(.018,.016,.06);
  vec3 c = mix(deep,sky,smoothstep(-.44,.68,h));
  c = mix(c,white,.92*smoothstep(.3,1.,h));
  c = mix(c,ice,.94*lobe(r,vec3(-.58,.31,1.),3.2));
  c = mix(c,hot,.9*lobe(r,vec3(.73,.2,.56),3.8));
  c = mix(c,white,.66*lobe(r,vec3(.92,.5,-.6),4.));
  c = mix(c,ink,.93*strip(h+.27+.22*r.z,.07,.23));
  c = mix(c,deep,.85*strip(h+.43,.08,.09));
  c = mix(c,hot,.96*smoothstep(.09,.68,-h-.2));
  c = mix(c,ice,.84*smoothstep(.0,.97,-r.y)*smoothstep(-.8,.8,-r.x));
  c = mix(c,white,.9*smoothstep(.82,1.06,-h));
  c = mix(c,deep,.78*lobe(r,vec3(-.13,.62,-.58),3.4));
  c = mix(c,sky,.9*lobe(r,vec3(.41,-.25,-1.),3.5));
  c = mix(c,ink,.9*strip(edge+.7,.046,.17)*smoothstep(-.62,.15,r.y));
  c = mix(c,ice,strip(edge+.91,.03,.085));
  c = mix(c,hot,.72*strip(edge-.68,.11,.25));
  c += vec3(.1,.08,.12)*film*rim;
  c = mix(c, deep, .54 * (1. - shade));
  c *= .35 + .65*shade;
  float panel = strip(h-.56,.086,.032)*smoothstep(-.92,-.52,r.z);
  float slit = strip(h-.702,.006,.018);
  float lamp = strip(edge-.23,.07,.05)*smoothstep(.48,.92,r.z);
  float led = strip(h+.62,.021,.046)*smoothstep(-.8,.3,-r.x);
  float kicker = strip(edge+.99,.009,.015)*smoothstep(.08,.56,-r.z);
  c = mix(c,white,clamp((panel*.9+slit*.72+lamp+led+kicker)*sqrt(shade),0.,1.));
  c += .48*lobe(r,vec3(.16,.76,.63),24.);
  c += .42*lobe(r,vec3(-.81,.13,.45),37.);
  c = mix(c, mix(hot,ice, .5+.5*film), pow(rim, 2.5)*.76);
  c = mix(c,white,smoothstep(.77,.99,rim));
  gl_FragColor=vec4(c,1.);
}`;
