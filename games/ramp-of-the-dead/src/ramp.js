// The entrance ramp: what stands on it, and how each run is laid out.
// Eleven stretches, each opened by a pair of gates. Most hold an obstacle and a pack of rivals; three are gauntlets of obstacles.
import * as T from 'three';
import {std,glow,box,merge,cyl,time,START,rnd,metalText} from './arena.js';
export const LANE=2.4,STRETCH=22,FIRST=12,STRETCHES=11;
const HALFW={rail:1.3,twin:1.3,case:1.02,fire:1.25,spear:.95},FIRE=.95;
export const CALL={rail:'BARRICADE!',twin:'FIND THE GAP!',case:'ROAD CASE!',fire:'FIRE!',spear:'HERE HE COMES!'};
const pick=a=>a[Math.floor(rnd()*a.length)],lane=()=>pick([-1,0,1]);

// ---------- layout: `c` is the match, 0 to 9
export function layout(c){const gates=[],hazards=[],waves=[];let last='',k=0;
 const hazard=(z,i)=>{const pool=i<1?['rail']:i<3&&c<3?['rail','case','spear']:i<6&&c<3?['rail','twin','case','spear']:['twin','case','spear','fire','twin'];let kind=pick(pool);for(let n=0;kind===last&&n<6;n++)kind=pick(pool);last=kind;
  hazards.push({kind,z,i,lane:kind==='rail'&&i<1?0:lane(),dir:rnd()>.5?1:-1,ph:rnd()*6.283,rate:1.5+c*.06+i*.05,wide:c>=5&&i>=5,x:0,done:false})};
 for(let i=0;i<STRETCHES;i++){const z=FIRST+i*STRETCH,gauntlet=i%3===2&&i<STRETCHES-1,rec=2+Math.floor(rnd()*3);
  // plain gates offer two good things; trap gates hide a bad one; shuffling gates trade places on the way in
  const trap=i%2===1||i===4||i===8,good=rnd()<.62?{type:'recruit',v:rec+1}:{type:'power',v:1.2},bad=rnd()<.6?{type:'lose',v:3+Math.floor(c/3)}:{type:'weak',v:.7};
  const pair=trap?[good,bad]:[{type:'recruit',v:rec},{type:'power',v:1.3}];if(rnd()<.5)pair.reverse();
  gates.push({z,index:i,left:pair[0],right:pair[1],shuffle:i>=(c<2?6:3)&&trap,flip:false,x:1,next:0,done:false,k:0});
  if(gauntlet)for(const d of [8.6,13.2,17.8])hazard(z+d,i);else{hazard(z+10.4,i);waves.push({z:z+17.6,n:packSize(k,c),done:false,i:k++,t:0,members:[],charge:0})}}
 return {gates,hazards,waves}}
export const packSize=(k,c)=>Math.round(4+k*2+c*(.35+k*.1));
export const optText=o=>o.type==='recruit'?['+'+o.v,'RECRUITS']:o.type==='lose'?['−'+o.v,'RECRUITS']:[+o.v+'X','POWER'];
export const isGood=o=>o.type==='recruit'||o.type==='power';

// ---------- rules
const caseX=(h,t)=>Math.sin(t*h.rate+h.ph)*2.75;
const burning=(h,l,t)=>{const s=Math.floor(t/FIRE+h.ph),hot=((s*h.dir+l)%3+3)%3;return hot===0||h.wide&&hot===1};
// would someone at `x` be hit if they reached the obstacle at time `t`?
export function blocked(h,x,t){const w=HALFW[h.kind];
 if(h.kind==='rail')return Math.abs(x-h.lane*LANE)<w;
 if(h.kind==='twin')return [-1,0,1].some(l=>l!==h.lane&&Math.abs(x-l*LANE)<w);
 if(h.kind==='case')return Math.abs(x-caseX(h,t))<w;
 if(h.kind==='fire')return [-1,0,1].some(l=>burning(h,l,t)&&Math.abs(x-l*LANE)<w);
 return Math.abs(x-h.x)<w}
// the clear spot nearest to `x`
export function clearSpot(h,x,t){let best=x,bd=1e9;for(let q=-2.8;q<=2.81;q+=.2){if(blocked(h,q-.2,t)||blocked(h,q+.2,t)||blocked(h,q,t))continue;const d=Math.abs(q-x);if(d<bd){bd=d;best=q}}return best}

// ---------- models
let kit;function parts(){if(kit)return kit;
 const steel=std({color:0x8f98a8,metalness:.95,roughness:.35}),dark=std({color:0x10121a,metalness:.35,roughness:.42}),red=std({color:0xb80f26,roughness:.4,metalness:.15}),lamp=glow(0xff2a3c,5),amber=glow(0xffa524,5),W=2.45;
 const rail={steel:merge([box(W,.09,.09,.03,1).translate(0,1.12,0),box(W,.09,.09,.03,1).translate(0,.16,0),...[-1,1].flatMap(s=>[box(.10,1.12,.10,.03,1).translate(s*W*.48,.58,0),box(.12,.07,.95,.03,1).translate(s*W*.42,.05,0)])]),
  pad:merge([box(W-.22,.72,.16,.06,1).translate(0,.64,0)]),lamp:merge([box(W-.3,.07,.03,.01,1).translate(0,.92,.10),box(W-.3,.07,.03,.01,1).translate(0,.36,.10),box(W+.1,.02,.10,.005,1).translate(0,.02,.55)])};
 const cs={dark:box(1.75,1.35,1.15,.05,1).translate(0,.86,0),steel:merge([...[-1,1].flatMap(s=>[box(.07,1.42,.07,.02,1).translate(s*.87,.86,.57),box(.07,1.42,.07,.02,1).translate(s*.87,.86,-.57)]),box(1.82,.07,.07,.02,1).translate(0,1.55,.57),box(1.82,.07,.07,.02,1).translate(0,.18,.57),box(1.82,.05,.05,.02,1).translate(0,1.12,.585),box(.34,.12,.05,.02,1).translate(0,.86,.60)].concat([-1,1].flatMap(s=>[-1,1].map(q=>cyl(.10,.08,10).rotateZ(Math.PI/2).translate(s*.7,.10,q*.4))))),lamp:merge([box(1.5,.06,.03,.01,1).translate(0,1.36,.60),box(1.5,.06,.03,.01,1).translate(0,.36,.60)])};
 const grate=merge([box(2.1,.05,.75,.02,1).translate(0,.025,0)]),ring=merge([box(2.2,.02,.05,.005,1).translate(0,.055,.40),box(2.2,.02,.05,.005,1).translate(0,.055,-.40)]);
 const flame=new T.PlaneGeometry(2.3,2.9).translate(0,1.42,0);
 return kit={steel,dark,red,lamp,amber,rail,cs,grate,ring,flame}}
const mesh=(g,m,cast=true)=>{const q=new T.Mesh(g,m);q.castShadow=cast;return q};
function flameMat(){return new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:time,k:{value:0},s:{value:rnd()*9}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform float t,k,s;varying vec2 u;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 p=vec2(u.x*6.+s,u.y*4.-t*7.);float q=n(p)*.6+n(p*2.1)*.4,x=abs(u.x-.5)*2.;float jets=.6+.4*cos(u.x*18.85);float y=u.y/max(k,.02);float b=smoothstep(1.,.15,y+q*.55-.12)*smoothstep(1.,.62,x+q*.25)*jets*step(.01,k);vec3 c=mix(vec3(1.5,.16,.02),vec3(3.,1.5,.35),smoothstep(.25,.9,b));gl_FragColor=vec4(c*b*1.25,1.);}`})}
export function buildHazard(h){const K=parts(),r=new T.Group();h.root=r;h.bits=[];r.position.z=START-h.z;
 const rail=x=>{const g=new T.Group();g.add(mesh(K.rail.steel,K.steel),mesh(K.rail.pad,h.i%2?K.dark:K.red),mesh(K.rail.lamp,K.lamp,false));g.children[2].layers.enable(1);g.position.x=x;r.add(g);h.bits.push({g,l:x/LANE})};
 if(h.kind==='rail')rail(h.lane*LANE);
 else if(h.kind==='twin'){for(const l of [-1,0,1])if(l!==h.lane)rail(l*LANE)}
 else if(h.kind==='case'){const g=new T.Group();g.add(mesh(K.cs.dark,K.dark),mesh(K.cs.steel,K.steel),mesh(K.cs.lamp,K.amber,false));g.children[2].layers.enable(1);r.add(g);h.bits.push({g})}
 else if(h.kind==='fire')for(const l of [-1,0,1]){const g=new T.Group(),m=flameMat(),lamp=glow(0xff7a1c,1);g.add(mesh(K.grate,K.dark,false),mesh(K.ring,lamp,false),mesh(K.flame,m,false));g.children[2].renderOrder=4;g.position.x=l*LANE;r.add(g);h.bits.push({g,l,m,lamp,k:0})}
 else{const m=mesh(new T.PlaneGeometry(1.7,15).rotateX(-Math.PI/2).translate(0,.03,-6),new T.MeshBasicMaterial({color:new T.Color(2.2,.12,.10),transparent:true,opacity:.42,depthWrite:false,blending:T.AdditiveBlending}),false);m.visible=false;r.add(m)}
 r.visible=false;return r}
export function dropHazard(h){for(const b of h.bits){b.m?.dispose();b.lamp?.dispose()}}
export function stepHazard(h,gap,t,dt){const near=gap<46&&gap>-7;h.root.visible=near;if(!near)return;const g=h.bits[0]?.g;
 if(h.kind==='case'&&!h.smashed){const x=caseX(h,t);g.rotation.y=(x-g.position.x)/Math.max(dt,.001)*.03;g.position.x=x}
 if(h.kind==='fire')for(const b of h.bits){const on=burning(h,b.l,t),soon=burning(h,b.l,t+.35);b.k+=((on?1:0)-b.k)*Math.min(1,dt*(on?16:9));b.m.uniforms.k.value=b.k;b.lamp.color.setRGB(1,.34,.05).multiplyScalar(on?7:soon?3+3*Math.sin(t*40):.5)}
 if(h.smashed){h.fly=(h.fly||0)+dt;for(const b of h.bits)if(b.hit){const f=h.fly;b.g.position.y=Math.max(0,3.6*f-6*f*f);b.g.position.z=-Math.min(f,1.1)*4.2;b.g.position.x+=b.vx*dt*(f<1?1:0);b.g.rotation.x=-Math.min(f*5,PI/2*3);b.g.rotation.z=Math.min(f,1)*b.vx*.4}}}
const PI=Math.PI;
export function smash(h,x){h.smashed=true;if(h.kind==='fire'||h.kind==='spear')return;let best=h.bits[0];for(const b of h.bits)if(Math.abs(b.g.position.x-x)<Math.abs(best.g.position.x-x))best=b;best.hit=true;best.vx=(Math.sign(best.g.position.x-x)||1)*1.6}

// ---------- the number over a pack: red means it will cost you people
export function buildTag(){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d'),map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));s.scale.set(2.3,1.15,1);s.renderOrder=6;s.visible=false;let was='';
 s.set=(n,bad)=>{const k=n+'|'+bad;if(k===was)return;was=k;g.clearRect(0,0,256,128);metalText(g,String(n),128,70,104,{fill:bad?['#ffd0c8','#ff3b30','#8d0a12']:['#ffffff','#cfd6e4','#6d7688']});map.needsUpdate=true};return s}
