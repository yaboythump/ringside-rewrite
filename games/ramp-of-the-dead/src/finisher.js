import {FIN,M,LIE} from './moves.js';
import {clip,run,walk,N,K} from './rig.js';
import {Vector3} from 'three';
const sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,v=new Vector3(),PI=Math.PI,tmp=new Float32Array(N);
const g={pyaw:0,sy:0,hy:0},FLAT={...LIE,...g};
const legs=(P,src,k)=>{for(let i=24;i<36;i++)P[i]=mix(P[i],src[i],k);P[K.py]=mix(P[K.py],src[K.py],k);P[K.pyaw]=mix(P[K.pyaw],src[K.pyaw],k);P[K.proll]=mix(P[K.proll],src[K.proll],k)};
const along=(p,t)=>{let i=0;while(i<p.length-2&&t>p[i+1][0])i++;const a=p[i],b=p[i+1],e=sm((t-a[0])/(b[0]-a[0]));return a.map((q,j)=>j&&q!=null?mix(q,b[j]??q,e):q)};

/* ---------- VOLTAGE DROP: dropkick, sprint to the corner, frog splash off the top rope ---------- */
const TOP=1.50,CX=3.13,CZ=-3.13,JUMP=2.30,LAND=2.68,FLY=3.42,SPLASH=4.10;
const perch=clip([{t:0,...g,py:.70,sx:.75,bx:.5,by:-.3,bz:.1,fx:.05,laz:.05,raz:-.05,fk:.5,hx:-.3},
 {t:.30,...g,py:.97,sx:-.08,hx:-.1,bx:.50,by:.70,bz:.06,bf:.9,fx:.05,laz:.05,raz:-.05,fk:.2},
 {t:.52,...g,py:.98,sx:-.10,hx:-.1,bx:.46,by:.78,bz:.04,bf:.9,fx:.05,laz:.05,raz:-.05,fk:.2},
 {t:.74,...g,py:.66,ppitch:.30,sx:.60,hx:-.6,bx:.35,by:-.55,bz:-.45,fx:.05,laz:.05,raz:-.05,fk:.45}]);
const splash=clip([{t:0,...g,py:.66,ppitch:.30,sx:.60,hx:-.6,bx:.35,by:-.55,bz:-.45,fx:.05,laz:.05,raz:-.05,fk:.45},
 {t:.12,...g,py:1.0,ppitch:.75,sx:-.10,hx:-.5,bx:.42,by:.60,bz:.45,bf:.2,air:.8,fx:.06,fy:.02,fz:-.10,fp:.8},
 {t:.32,...g,py:1.0,ppitch:1.25,sx:.70,hx:-.45,bx:.30,by:-.35,bz:.45,bf:.8,air:1,fx:.14,fy:.52,fz:.22,fp:.5,fk:.5},  // tuck
 {t:.54,...g,py:.75,ppitch:1.42,sx:-.22,hx:-.55,bx:.85,by:.40,bz:.20,bf:0,air:1,fx:.16,fy:.05,fz:-.14,fp:.9,fk:.2},       // spread out
 {t:.68,...g,py:.42,ppitch:1.50,sx:-.05,hx:-.30,bx:.85,by:.25,bz:.12,bf:.1,air:1,fx:.18,fy:.04,fz:-.05,fp:.9,fk:.2},
 {t:.84,...g,py:.52,ppitch:1.42,sx:.20,hx:-.35,bx:.6,by:-.2,bz:.3,bf:.4,air:1,fx:.16,fy:.14,fz:.04,fp:.7,fk:.3},
 {t:1.04,...g,py:.40,ppitch:1.45,sx:.10,hx:-.25,bx:.6,by:-.25,bz:.3,bf:.4,air:1,fx:.16,fy:.10,fz:0,fp:.8,fk:.3},
 {t:1.50,...g,py:.58,ppitch:.75,sx:.55,hx:-.5,bx:.25,by:-.75,bz:.35,bf:.3,air:0,fx:.12,laz:.25,raz:-.45,rap:1.0,ray:.05,fk:.3},
 {t:2.0,...g,py:.98,sx:-.22,hx:-.3,bx:.40,by:.80,bz:.06,bf:1,air:0,fx:.14,laz:.04,raz:-.04},{t:2.55,...g,py:.98,sx:-.24,hx:-.32,bx:.42,by:.82,bz:.06,bf:1,air:0,fx:.14,laz:.04,raz:-.04}]);
const crunch=clip([{t:0,...FLAT},{t:.07,...FLAT,py:.10,sx:.75,hx:.5,bx:.5,by:.1,bz:.6,bf:.1,fy:.22,fz:.34},{t:.30,...FLAT,py:.115,sx:.30,hx:.3,bx:.6,by:-.1,bz:.35,fy:.15,fz:.25},{t:.75,...FLAT},{t:3,...FLAT}]);
const volt={still:true,dur:6.65,hit:SPLASH,slow:[[LAND+.18,LAND+.55,.7],[FLY+.14,SPLASH-.14,.38],[SPLASH-.02,SPLASH+.10,.22]],marks:[[.46,.55,1.35]],wide:[2.05,42],
 // the boss lies where the dropkick left him, so he is placed in the starting frame rather than the attacker's
 chest(O){return [O.x,O.z-2.02-.42]},
 place(t,O,out){const [bx,bz]=this.chest(O);let dx=CX-O.x,dz=CZ-O.z,y=0;const d=Math.hypot(dx,dz);dx/=d;dz/=d;const ex=CX-dx*.95,ez=CZ-dz*.95,ry=Math.atan2(dx,dz)+2*PI; // turns by the short way round
  const fx=bx-CX,fz=bz-CZ,fl=Math.hypot(fx,fz),yaw=Math.atan2(fx,fz)+2*PI,lx=bx-fx/fl*.40,lz=bz-fz/fl*.40;
  if(t<1.12)return Object.assign(out,{x:O.x,z:O.z,y,yaw:PI});
  if(t<JUMP){const k=(t-1.12)/(JUMP-1.12),e=k*k*(1.6-.6*k);return Object.assign(out,{x:mix(O.x,ex,e),z:mix(O.z,ez,e),y,yaw:mix(PI,ry,sm(k*3.2))})}
  if(t<FLY){const k=Math.min(1,(t-JUMP)/(LAND-JUMP));y=TOP*k+.75*4*k*(1-k)*.55;return Object.assign(out,{x:mix(ex,CX,sm(k)),z:mix(ez,CZ,sm(k)),y,yaw:mix(ry,yaw<ry?yaw:yaw-2*PI,sm(k))})}
  const k=Math.min(1,(t-FLY)/(SPLASH-FLY)),b=sm((t-SPLASH-.5)/.5);y=TOP*(1-k)+4*.62*k*(1-k);
  return Object.assign(out,{x:mix(CX,lx,k)+(-fx/fl)*b*.55,z:mix(CZ,lz,k)+(-fz/fl)*b*.55,y,yaw:yaw<ry?yaw:yaw-2*PI})},
 att(t,P){if(t<1.12){M.dropkick.sample(t*1.18,P);return}
  if(t<JUMP){M.dropkick.sample(1.32,P);const k=sm((t-1.12)/.16);run(t*11.5,tmp,1,.42);for(let i=0;i<N;i++)P[i]=mix(P[i],tmp[i],k);return}
  if(t<FLY){const k=sm((t-JUMP)/.14);perch.sample(Math.max(0,t-LAND),P);if(t<LAND){const u=(t-JUMP)/(LAND-JUMP),q=Math.sin(PI*u);P[K.air]=.9*q;P[K.lay]=P[K.ray]=.42*q;P[K.laz]+=.18*q;P[K.raz]+=.18*q}if(k<1){run(JUMP*11.5,tmp,1,.42);for(let i=0;i<N;i++)P[i]=mix(tmp[i],P[i],k)}return}
  splash.sample(t-FLY,P)},
 vic(t,P,out){const u=t-.40;if(t<.40)M.idle.sample(0,P);else if(t<SPLASH-.03){if(u<1.2)M.knockdown.sample(u,P);else M.down.sample(u-1.2,P)}else crunch.sample(t-SPLASH+.03,P);out.z=mix(1.45,2.02,sm((t-.38)/.42));out.x=0;out.h=null},
 cam(t,c,tall){const {a,p,l,O}=c,[bx,bz]=this.chest(O);
  if(t<1.25){p.set(O.x-2.9,1.75,O.z+.55);l.set(O.x,1.45,O.z-.95);return tall?62:46}
  if(t<JUMP+.1){p.set(-1.6,1.55,2.7);l.set(a.x,a.y+1.05,a.z);return tall?56:40}
  if(t<FLY+.10){const k=sm((t-JUMP)/1.1);p.set(mix(-.2,.35,k),mix(1.5,1.0,k),mix(1.4,.55,k));l.set(CX-.15,3.15,CZ+.1);return tall?62:46}
  if(t<SPLASH-.06){const k=sm((t-FLY)/.68);p.set(mix(.9,-.7,k),mix(1.3,1.75,k),mix(-.1,1.1,k));l.set(mix(CX,a.x,.75),mix(2.75,a.y+.65,.8*k+.2),mix(CZ,a.z,.75));return tall?72:58}
  if(t<5.15){p.set(bx-1.75,2.35,bz+2.05);l.set(bx+.1,.75,bz+.05);return tall?64:50}
  const k=sm((t-5.15)/1.3);p.set(a.x-1.5+k*.4,1.0,Math.min(3.1,a.z+2.9));l.set(a.x,1.75,a.z);return tall?60:48}};

/* ---------- GOLD STANDARD: gut punch, hoist onto the shoulder, charge across the ring, slam ---------- */
const GX=-1.55,GZ=-.25,EX=.72,GO=2.45,DROP=3.18;
const slamA=clip([{t:0},
 {t:.14,sy:-.55,pyaw:-.4,rx:.15,ry:-.55,rz:-.05,rf:1,py:.88,sx:.25},{t:.28,sy:.65,pyaw:.45,rx:-.18,ry:-.42,rz:.85,rf:1,py:.84,sx:.42,pz:.16,hy:-.4,laz:.36},{t:.40,sy:.6,pyaw:.4,rx:-.18,ry:-.42,rz:.80,rf:1,py:.85,sx:.42,pz:.16,hy:-.4,laz:.36},
 {t:.80,...g,py:.70,ppitch:.40,sx:.72,hx:-.5,bx:.10,by:-.50,bz:.70,bf:.6,fx:.20,laz:.16,raz:-.22,fk:.45},       // shoulder in low
 {t:1.0,...g,py:.66,ppitch:.36,sx:.66,hx:-.45,bx:.05,by:-.35,bz:.62,bf:.7,fx:.22,laz:.14,raz:-.20,fk:.5},
 {t:1.42,...g,py:.95,ppitch:0,sx:.0,hx:-.05,bx:.05,by:.05,bz:.50,bf:.8,fx:.18,laz:.06,raz:-.06,fk:.35},
 {t:1.62,...g,py:.98,sx:-.10,hx:-.1,sz:-.10,hz:-.22,bx:.05,by:.10,bz:.45,bf:.8,fx:.18,laz:.06,raz:-.06,fk:.35},
 {t:2.35,...g,py:.96,sx:.02,hx:0,sz:-.08,hz:-.22,bx:.05,by:.10,bz:.45,bf:.8,fx:.14,fk:.3},
 {t:2.92,...g,py:.95,sx:.24,hx:-.2,sz:-.06,hz:-.2,bx:.05,by:.10,bz:.50,bf:.8,fx:.12,fk:.3},
 {t:3.06,...g,py:.80,ppitch:.70,sx:.20,hx:-.4,bx:.10,by:-.05,bz:.85,bf:.6,air:.5,fx:.14,fz:-.15,fy:.10,fp:.8},
 {t:DROP,...g,py:.52,ppitch:1.36,sx:.18,hx:-.55,bx:.25,by:-.15,bz:.75,bf:.6,air:1,fx:.18,fy:.03,fz:-.05,fp:.9},
 {t:3.34,...g,py:.58,ppitch:1.32,sx:.18,hx:-.55,bx:.25,by:-.15,bz:.70,bf:.6,air:1,fx:.18,fy:.08,fz:0,fp:.9},
 {t:3.75,...g,py:.47,ppitch:1.32,sx:.15,hx:-.5,bx:.3,by:-.25,bz:.65,bf:.6,air:1,fx:.18,fy:.03,fz:-.03,fp:.9},
 {t:4.25,...g,py:.56,ppitch:.60,sx:.55,hx:-.45,bx:.22,by:-.75,bz:.35,bf:.8,air:0,fx:.30,laz:.24,raz:-.40,rap:1.0,ray:.05,fk:.4},
 {t:4.8,...g,py:.97,sx:-.10,hx:-.2,bx:.42,by:.30,bz:.12,bf:1,be:-.9,bw:.8,air:0,fx:.30,laz:.02,raz:-.02},{t:5.7,...g,py:.96,sx:-.06,hx:-.18,bx:.36,by:.36,bz:.12,bf:1,be:-.9,bw:.9,air:0,fx:.30,laz:.02,raz:-.02}]);
const slamV=clip([{t:0},{t:.26},{t:.36,...g,py:.86,sx:.80,hx:.35,pz:-.06,bx:0,by:-.6,bz:.35,bf:.3},
 {t:.80,...g,py:.86,ppitch:.40,sx:.70,hx:.3,bx:.15,by:-.55,bz:.4,bf:.3,fx:.10},
 {t:1.05,...g,py:.92,ppitch:.85,sx:.55,hx:.2,bx:.5,by:-.2,bz:.5,bf:.2,air:.4,fx:.10,fy:.05},
 {t:1.42,...g,py:1,ppitch:1.42,sx:.62,hx:.35,bx:.35,by:.05,bz:.80,bf:.1,air:1,fx:.08,fy:.22,fz:.34,fk:.2,fp:.3},
 {t:2.35,...g,py:1,ppitch:1.40,sx:.70,hx:.40,bx:.30,by:.10,bz:.85,bf:.1,air:1,fx:.08,fy:.24,fz:.36,fk:.2,fp:.3},
 {t:2.90,...g,py:1,ppitch:1.32,sx:.62,hx:.35,bx:.40,by:.15,bz:.80,bf:.1,air:1,fx:.10,fy:.24,fz:.38,fk:.2,fp:.3},
 {t:3.05,...g,py:1,ppitch:-.10,sx:.25,hx:.3,bx:.75,by:.35,bz:.35,bf:.1,air:1,fx:.14,fy:.30,fz:.42,fk:.4},
 {t:DROP,...FLAT,py:1,ppitch:-1.55,sx:.20,hx:.45,bx:.85,by:.1,bz:.05,fx:.20,fy:.30,fz:.40},
 {t:3.40,...FLAT,py:1,sx:.12,hx:.3,bx:.75,fx:.24,fy:.12,fz:.18},{t:3.8,...FLAT,py:1,fx:.24},{t:5.7,...FLAT,py:1,fx:.24}]);
// [time, side, forward, pelvis height]
const slamPath=[[0,0,1.45,null],[.80,-.06,1.12,null],[1.05,-.24,.78,1.12],[1.42,-.37,.14,1.82],[2.90,-.37,.14,1.82],[3.05,-.06,.45,1.20],[DROP,.18,.10,.22],[3.30,.18,.10,.30],[3.48,.18,.10,.16],[5.7,.18,.10,.16]];
const gold={dur:5.7,hit:DROP,slow:[[1.32,1.62,.6],[2.95,DROP-.02,.40],[DROP-.02,DROP+.10,.22]],marks:[[.28,.45,1.25]],wide:[1.75,38],grip:[.80,1.05,2.94,3.06],
 hands:{l:[.10,-.26,.17],r:[.10,-.42,-.12]},
 place(t,O,out){if(t<1.55)return Object.assign(out,{x:O.x,y:0,z:O.z,yaw:PI});if(t<GO){const k=sm((t-1.55)/(GO-1.55));return Object.assign(out,{x:mix(O.x,GX,k),y:0,z:mix(O.z,GZ,k),yaw:mix(PI,PI/2,k)})}const k=Math.min(1,(t-GO)/(DROP-GO));return Object.assign(out,{x:mix(GX,EX,k*(.45+.55*k)),y:0,z:GZ,yaw:PI/2})},
 att(t,P){slamA.sample(t,P);if(t>1.55&&t<GO+.05){walk(-(t-1.55)*9,tmp,1,1);legs(P,tmp,sm((t-1.55)/.12)*(1-sm((t-GO+.08)/.12)))}if(t>GO-.05&&t<3.06){run((t-GO)*13,tmp,1,.2);legs(P,tmp,sm((t-GO+.05)/.14)*(1-sm((t-2.94)/.12)))}},
 vic(t,P,out){slamV.sample(t,P);const [,x,z]=along(slamPath,t);out.x=x;out.z=z;out.h=slamHeight(t);if(t>GO&&t<2.95){const b=Math.sin((t-GO)*26)*.02*sm((t-GO)/.1);out.h.a+=b;out.h.b+=b;P[K.sx]+=b*3}},
 cam(t,c,tall){const {a,p,l,O}=c;
  if(t<.75){p.set(O.x+2.9,1.7,O.z+.7);l.set(O.x,1.45,O.z-.7);return tall?62:46}
  if(t<1.6){const k=sm((t-.75)/.85);p.set(O.x+mix(2.5,2.0,k),mix(1.3,1.0,k),O.z+mix(1.0,1.7,k));l.set(O.x,mix(1.3,2.0,k),O.z-.3);return tall?64:50}
  if(t<GO){const k=(t-1.6);p.set(a.x+1.5-k*.4,1.0,2.95);l.set(a.x+.1,1.85,a.z);return tall?66:52}
  if(t<DROP-.03){p.set(a.x+1.35,1.15,2.85);l.set(a.x+.35,1.65,a.z);return tall?66:54}
  if(t<4.3){p.set(EX+1.3,1.35,2.6);l.set(EX+.35,.75,GZ);return tall?64:46}
  const k=sm((t-4.3)/1.2);p.set(EX+1.9-k*.5,.95,2.5);l.set(EX+.1,1.75,GZ);return tall?60:48}};
function slamHeight(t){const p=slamPath;let i=0;while(i<p.length-2&&t>p[i+1][0])i++;const a=p[i],b=p[i+1];return {a:a[3],b:b[3],e:sm((t-a[0])/(b[0]-a[0]))}}

/* ---------- CRIMSON DRIVER: the powerbomb ---------- */
const vex={dur:FIN.dur,hit:2.95,slow:[[1.7,2.55,.45],[2.93,3.05,.22]],marks:[],wide:[1.75,36],grip:[.85,1.10,2.86,2.98],hands:{l:[-.20,.10,-.06],r:[.20,.10,-.06]},
 place(t,O,out){return Object.assign(out,{x:O.x,y:0,z:O.z,yaw:PI})},att(t,P){FIN.att.sample(t,P)},
 vic(t,P,out){FIN.vic.sample(t,P);const p=FIN.path;let i=0;while(i<p.length-2&&t>p[i+1][0])i++;const a=p[i],b=p[i+1],e=sm((t-a[0])/(b[0]-a[0]));out.x=0;out.z=mix(a[1],b[1],e);out.h={a:a[2],b:b[2],e}},
 cam(t,c,tall){const {p,l,O}=c,X=O.x,mz=O.z-.7;if(t<.62){p.set(X+2.9,1.75,mz+1.5);l.set(X,1.5,mz);return tall?60:44}if(t<1.62){const k=sm((t-.62)/1);p.set(X+mix(2.9,2.1,k),mix(1.6,1.05,k),mz+mix(1.5,2.6,k));l.set(X,mix(1.35,2.05,k),mz);return tall?62:48}if(t<2.62){const k=(t-1.62);p.set(X-1.9+k*.7,.95,mz+2.75);l.set(X,2.35,mz+.1);return tall?72:60}if(t<3.75){p.set(X+2.9,1.35,mz+1.1);l.set(X,1.0,mz-.35);return tall?68:52}const k=sm((t-3.75)/1.3);p.set(X+1.1-k*.7,1.2,mz-2.0);l.set(X,1.95,mz+.7);return tall?56:46}};
export const FINS={vex,volt,gold};

const at={},fr={},off={};
// Poses both wrestlers at time t. O is the spot where the move started; floor is the mat height.
export function finPose(F,A,B,t,P,O,floor){const root=A.root;F.place(t,O,at);root.position.set(at.x,floor+at.y,at.z);root.rotation.y=at.yaw;root.updateMatrixWorld(true);
 // once the boss has landed he stays put while the attacker gets up
 if(F.still)Object.assign(fr,{x:O.x,z:O.z,yaw:PI});else F.place(Math.min(t,F.hit),O,fr);
 F.vic(t,P,off,O);const own=P[1]*B.hip;let hip=own;if(off.h){const {a,b,e}=off.h;hip=mix(a??own,b??own,e)}
 const s=Math.sin(fr.yaw),c=Math.cos(fr.yaw);B.root.position.set(fr.x+c*off.x+s*off.z,floor+hip-own,fr.z-s*off.x+c*off.z);B.root.rotation.y=fr.yaw+PI;B.apply(P);B.root.updateMatrixWorld(true);
 F.att(t,P,O);const G=F.grip,k=G?sm((t-G[0])/(G[1]-G[0]))*(1-sm((t-G[2])/(G[3]-G[2]))):0;
 for(const q of 'lr'){const R=A.reach[q];if(k>0&&F.hands[q]){R.w=k;v.set(...F.hands[q]).applyQuaternion(B.B.pelvis.w).add(B.B.pelvis.p);B.root.localToWorld(v);root.worldToLocal(v);R.p.copy(v)}}
 A.apply(P);A.reach.l.w=A.reach.r.w=0}
