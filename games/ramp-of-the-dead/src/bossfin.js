// Boss finishers. Each one plays only after the boss's signature attack has already connected: the warning, the dodge,
// the counter and the damage are those of the attack itself. The attacker is the boss, the victim your leader.
// O holds where the boss stood when the attack landed: {x, z, yaw, s} with s = +1 or -1, the side he swings from.
import {M,LIE} from './moves.js';
import {clip,run,N,K} from './rig.js';
const sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,PI=Math.PI,g={pyaw:0,sy:0,hy:0},FLAT={...LIE,...g};
const follow=(p,t,out)=>{let i=0;while(i<p.length-2&&t>p[i+1][0])i++;const a=p[i],b=p[i+1],e=sm((t-a[0])/(b[0]-a[0]));out.x=mix(a[1],b[1],e);out.z=mix(a[2],b[2],e);out.h={a:a[3],b:b[3],e}};
const still=(t,O,out)=>Object.assign(out,{x:O.x,y:0,z:O.z,yaw:O.yaw});
const make=(att,vic,path,o)=>({boss:true,slow:[],marks:[],wide:[1.4,40],place:still,att(t,P){att.sample(t,P)},vic(t,P,out){vic.sample(t,P);follow(path,t,out)},...o});
const rest=(t,x={})=>[{t,...FLAT,py:1,...x},{t:9,...FLAT,py:1,...x}];

/* GUTTER BREAKER: swings the chair and misses on purpose, drops it, then a swinging neckbreaker */
const SPIN0=.78,SPIN1=1.42,JH=1.62;
const jack=make(clip([{t:0,...g,py:.90,sy:-1.0,pyaw:-.55,hy:.95,rx:.50,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,bf:1,laz:.2,raz:-.2,rap:.4,fx:.10},
 {t:.14,...g,py:.86,sx:.2,sy:.4,pyaw:.2,rx:-.1,ry:.25,rz:.90,lx:-.05,ly:.2,lz:.86,bf:1,laz:.3,raz:-.1,fx:.12},{t:.30,...g,py:.90,sx:.1,sy:.9,pyaw:.5,hy:-.5,rx:-.3,ry:.1,rz:.7,lx:.4,ly:-.1,lz:.5,bf:.4,laz:.3,raz:-.2,rap:.4,fx:.12},
 {t:.52,...g,py:.86,sx:.42,sy:-.2,rx:.25,ry:-.02,rz:.80,lx:.3,ly:-.45,lz:.4,bf:.3,laz:.22,raz:-.18,fk:.4,fx:.14},
 {t:SPIN0,...g,py:.84,sx:.12,sy:-.35,hy:-.2,rx:-.05,ry:-.10,rz:.62,rf:.8,lx:.75,ly:.10,lz:.05,lf:.1,laz:.30,raz:-.30,fx:.20,fk:.5},
 {t:1.10,...g,py:.84,sx:-.22,sy:-.25,hx:-.25,rx:-.05,ry:-.08,rz:.58,rf:.9,lx:.85,ly:.18,lz:-.05,lf:.1,laz:.34,raz:-.34,fx:.22,fk:.6},
 {t:SPIN1,...g,py:.88,sx:-.30,hx:-.3,rx:-.05,ry:-.05,rz:.58,rf:.9,lx:.80,ly:.30,lz:.0,lf:.1,laz:.22,raz:-.24,fx:.18,fk:.4},
 {t:JH,...FLAT,py:.16,ppitch:-1.40,sx:.12,hx:.45,lx:.75,ly:.2,lz:.1,rx:.05,ry:.25,rz:.55,rf:.9,fz:.32,fy:.24,fk:.5},{t:1.78,...FLAT,py:.18,rx:.05,ry:.25,rz:.50,lx:.7,ly:.2,fz:.2,fy:.14},{t:2.05,...FLAT,rx:.1,ry:.2,rz:.45},
 {t:2.45,...g,py:.32,ppitch:-.7,air:.7,sx:.7,hx:.1,bx:.42,by:-.7,bz:-.2,fz:.34,fy:.2,fk:.4},{t:2.85,...g,py:.70,ppitch:.15,sx:.35,bx:.3,by:-.3,bz:.4,bf:1,laz:.24,raz:-.3,rap:.7,fx:.16},{t:3.3,...g,py:.97,sx:-.22,hx:-.35,bx:.62,by:.10,bz:.10,bf:1,fx:.16,be:-.5}]),
 clip([{t:0},{t:.16,...g,py:.70,sx:.75,hx:.2,bx:.3,by:.15,bz:.4,bf:.8,fk:.4},{t:.40,...g,py:.86,sx:.35,hx:-.2,bx:.25,by:.0,bz:.55,bf:.6},{t:.60,...g,py:.90,sx:.55,hx:.35,bx:.2,by:-.1,bz:.55,bf:.4},
 {t:SPIN0,...g,py:1,ppitch:.75,sx:.45,hx:.3,bx:.25,by:-.35,bz:.4,bf:.3,air:.6,fz:-.10,fx:.08},{t:1.06,...g,py:1,ppitch:1.30,sx:.10,hx:.1,bx:.42,by:-.35,bz:.25,bf:.2,air:1,fz:-.10,fy:.02,fx:.10,fp:.7},{t:SPIN1-.10,...g,py:1,ppitch:1.30,sx:.05,hx:.1,bx:.55,by:-.3,bz:.2,bf:.2,air:1,fz:-.12,fx:.12,fp:.7},
 {t:SPIN1+.06,...g,py:1,pyaw:-PI/2,ppitch:0,proll:-PI/2,sx:.10,bx:.65,by:.1,bz:.25,bf:.1,air:1,fz:.05,fy:.05,fx:.14},
 {t:JH,...FLAT,py:1,pyaw:-PI,ppitch:-1.52,sx:.20,hx:.45,bx:.85,by:.15,bz:.1,fy:.24,fz:.34,fk:.4},...rest(1.95,{pyaw:-PI,bx:.75})]),
 [[0,0,1.25,null],[.40,0,1.15,null],[.60,0,.95,null],[SPIN0,-.10,.98,1.10],[1.06,-.14,1.02,1.26],[SPIN1-.10,-.14,1.02,1.28],[SPIN1+.06,-.20,.95,.95],[JH,-.34,.82,.20],[1.74,-.34,.82,.30],[1.92,-.34,.82,.16],[9,-.34,.82,.16]],
 {name:'GUTTER BREAKER',dur:3.3,hit:JH,drop:.34,slow:[[1.36,JH-.02,.5],[JH-.02,JH+.10,.24]],grip:[.50,.70,JH,1.80],hands:{r:[-.05,.62,.12]},
  place(t,O,out){const k=sm((t-SPIN0)/(SPIN1-SPIN0));return Object.assign(out,{x:O.x,y:0,z:O.z,yaw:O.yaw+O.s*2*PI*k})},
  cam(t,c,tall){const {p,l,O}=c,x=O.x,z=O.z+.55;if(t<.60){p.set(x+O.s*2.5,1.7,z+2.1);l.set(x,1.35,z);return tall?64:48}if(t<SPIN1){const k=(t-.6);p.set(x+O.s*(1.6-k*1.6),1.15,Math.min(3.15,z+2.6));l.set(x,1.35,z-.4);return tall?68:54}if(t<2.4){p.set(x-O.s*2.0,1.35,Math.min(2.7,z+2.3));l.set(x,.55,z-.2);return tall?64:48}p.set(x-O.s*1.3,.95,Math.min(3.15,z+2.4));l.set(x,1.35,z-.6);return tall?60:46}});

/* FAULT LINE SLAM: the landing knocks you flat, then he goes up again and stamps the ring in two */
const UP=1.30,TH=1.78;
const titan=make(clip([{t:0,...g,py:.98,sx:0,bx:.35,by:.8,bz:.1,bf:1,fx:.16,fk:.5},{t:.10,...g,py:.62,sx:.72,ppitch:.2,hx:-.6,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.38,...g,py:.66,sx:.62,ppitch:.15,hx:-.5,bx:.45,by:-.5,bz:.3,bf:1,fx:.26,fk:.7},
 {t:.74,...g,py:.99,sx:-.30,hx:-.35,bx:.80,by:.12,bz:.15,bf:.3,fx:.18,fk:.2},{t:.92,...g,py:.98,sx:-.32,hx:-.38,bx:.82,by:.16,bz:.12,bf:.4,fx:.18,fk:.2},
 {t:1.18,...g,py:.66,sx:.70,ppitch:.15,hx:-.5,bx:.35,by:-.45,bz:-.5,bf:1,fx:.22,fk:.6},{t:UP,...g,py:1.0,sx:-.1,hx:-.1,bx:.7,by:.4,bz:.1,bf:.3,air:.8,fx:.14,fk:.3},
 {t:1.54,...g,py:1.0,sx:.25,hx:.25,bx:.85,by:.45,bz:.15,bf:.1,air:1,fx:.24,fy:.42,fz:.24,fk:.7,fp:-.2},{t:1.70,...g,py:1.0,sx:.2,hx:.3,bx:.85,by:.35,bz:.2,bf:.3,air:1,fx:.28,fy:.16,fz:.12,fk:.6,fp:-.1},
 {t:TH,...g,py:.70,sx:.55,ppitch:.1,hx:-.2,bx:.75,by:-.15,bz:.25,bf:1,fx:.32,fk:.9},{t:1.92,...g,py:.56,sx:.70,ppitch:.15,hx:-.4,bx:.6,by:-.5,bz:.3,bf:1,fx:.32,fk:.9},{t:2.20,...g,py:.60,sx:.66,ppitch:.15,hx:-.4,bx:.6,by:-.5,bz:.3,bf:1,fx:.32,fk:.9},
 {t:2.65,...g,py:.98,sx:-.25,hx:-.4,bx:.62,by:-.05,bz:.12,bf:1,fx:.28,be:-.6},{t:3.1,...g,py:.98,sx:-.30,hx:-.42,bx:.66,by:0,bz:.08,bf:1,fx:.28,be:-.6}]),
 clip([{t:0},{t:.10,...g,py:.90,sx:.2,bx:.5,by:.1,bz:.3,bf:.2,air:.4,fk:.3},{t:.30,...g,py:1,ppitch:-.7,sx:.35,hx:.4,bx:.75,by:.4,bz:.3,bf:.1,air:1,fz:.25,fy:.12},{t:.52,...FLAT,py:1,ppitch:-1.6,sx:.15,hx:.4,bx:.85,by:.2,fy:.2,fz:.3,fk:.4},{t:.80,...FLAT,py:1,bx:.7},
 {t:1.35,...FLAT,py:1,sx:.35,hx:.4,bx:.6,by:-.2,bz:.2},{t:1.70,...FLAT,py:1,sx:.30,hx:.4,bx:.55,by:.0,bz:.3},{t:TH,...FLAT,py:1,sx:.2,hx:.3,bx:.75,by:.0,bz:.2},{t:1.90,...FLAT,py:1,sx:.45,hx:.5,bx:.75,by:.2,bz:.35,fz:.28,fy:.2,fk:.4},{t:2.10,...FLAT,py:1,sx:.1,bx:.8},...rest(2.4,{bx:.78})]),
 [[0,0,1.45,null],[.10,0,1.50,1.0],[.30,0,1.75,.95],[.52,0,1.95,.17],[.62,0,2.0,.26],[.74,0,2.0,.15],[TH,0,2.0,.15],[1.92,0,2.0,.42],[2.10,0,2.0,.15],[9,0,2.0,.15]],
 {name:'FAULT LINE SLAM',dur:3.1,hit:TH,slow:[[1.40,1.70,.45],[TH-.02,TH+.10,.24]],marks:[],
  place(t,O,out){const u=Math.min(1,Math.max(0,(t-UP)/(TH-UP)));return Object.assign(out,{x:O.x,y:4*.95*u*(1-u),z:O.z+mix(0,1.42,u),yaw:O.yaw})},
  cam(t,c,tall){const {a,p,l,O}=c,x=O.x,z=O.z;if(t<.66){p.set(x+2.7,1.6,Math.min(3.15,z+2.9));l.set(x,1.0,z+1.1);return tall?66:50}if(t<1.24){const k=(t-.66);p.set(x+.9-k*.4,.95,Math.min(3.15,z+3.6));l.set(x,1.75,z);return tall?66:52}if(t<1.72){p.set(x-1.1,.90,Math.min(3.15,z+3.6));l.set(a.x,a.y+1.15,a.z);return tall?80:64}if(t<2.35){p.set(Math.min(2.7,x+2.4),2.2,Math.min(2.6,z+2.7));l.set(x-.25,1.2,z+1.45);return tall?80:60}p.set(x-1.5,1.75,Math.min(3.3,z+4.6));l.set(x,1.35,z+1.2);return tall?72:56}});

/* PHANTOM ECLIPSE: out of the dark, up across the shoulders, two full turns and down */
const E0=.62,E1=1.92,PH=2.16;
const phantom=make(clip([{t:0,py:1.01,...g,sx:-.30,bx:-.1,by:.85,bz:.1,bf:.4,fx:.16},{t:.16,...g,py:.84,sx:.5,bx:.05,by:-.1,bz:.85,bf:.5,fx:.18,laz:.2,raz:-.2,fk:.4},{t:.36,...g,py:.70,ppitch:.36,sx:.66,hx:-.5,bx:.08,by:-.40,bz:.66,bf:.6,fx:.20,laz:.14,raz:-.20,fk:.45},
 {t:E0,...g,py:.95,sx:.0,hx:-.05,bx:.05,by:.12,bz:.55,bf:.7,fx:.18,laz:.18,raz:-.18,fk:.4},{t:.90,...g,py:.93,sx:-.10,hx:-.1,sz:-.10,hz:-.25,bx:.08,by:.24,bz:.48,bf:.7,fx:.18,laz:.22,raz:-.22,fk:.45},{t:E1-.1,...g,py:.93,sx:-.08,hx:-.1,sz:-.10,hz:-.25,bx:.08,by:.24,bz:.48,bf:.7,fx:.18,laz:.22,raz:-.22,fk:.45},
 {t:PH,...g,py:.60,sx:.80,ppitch:.40,hx:-.4,bx:.10,by:-.45,bz:.80,bf:.4,fx:.24,laz:.34,raz:-.24,fk:.6},{t:2.50,...g,py:.62,sx:.75,ppitch:.36,hx:-.4,bx:.12,by:-.5,bz:.7,bf:.3,fx:.24,laz:.34,raz:-.24,fk:.6},{t:2.95,...g,py:.97,sx:-.12,hx:.10,bx:.78,by:-.2,bz:.12,bf:.1,fx:.08},{t:3.3,...g,py:.98,sx:-.16,hx:.12,bx:.82,by:-.14,bz:.12,bf:.1,fx:.08}]),
 clip([{t:0,sy:.3},{t:.18,...g,py:.92,sx:.2,hx:-.2,bx:.4,by:.1,bz:.5,bf:.4},{t:.38,...g,py:.92,ppitch:.45,sx:.65,hx:.3,bx:.3,by:-.4,bz:.45,bf:.3,air:.3,fx:.08},{t:E0,...g,py:1,ppitch:1.30,sx:.45,hx:.2,bx:.4,by:-.05,bz:.65,bf:.1,air:1,fx:.10,fy:.10,fz:.05,fk:.2,fp:.5},
 {t:.90,...g,py:1,ppitch:1.55,sx:.35,hx:.2,bx:.55,by:.15,bz:.6,bf:.1,air:1,fx:.16,fy:.10,fz:.0,fk:.2,fp:.6},{t:E1-.1,...g,py:1,ppitch:1.55,sx:.30,hx:.2,bx:.62,by:.25,bz:.55,bf:.1,air:1,fx:.20,fy:.08,fz:-.04,fk:.2,fp:.6},
 {t:E1+.05,...g,py:1,ppitch:.0,sx:.3,hx:.3,bx:.7,by:.4,bz:.4,bf:.1,air:1,fx:.16,fy:.25,fz:.35,fk:.3},{t:PH,...FLAT,py:1,ppitch:-1.55,sx:.22,hx:.45,bx:.85,by:.1,bz:.05,fy:.30,fz:.40,fk:.4},...rest(2.50,{bx:.74})]),
 [[0,0,1.05,null],[.18,0,.98,null],[.38,0,.86,1.0],[E0,-.10,.50,1.46],[.90,-.16,.16,1.70],[E1-.1,-.16,.16,1.72],[E1+.05,-.06,.55,1.45],[PH,0,1.15,.22],[2.28,0,1.18,.34],[2.44,0,1.18,.16],[9,0,1.18,.16]],
 {name:'PHANTOM ECLIPSE',dur:3.3,hit:PH,slow:[[E1-.06,PH-.03,.42],[PH-.02,PH+.10,.24]],grip:[.30,.50,E1+.08,PH],hands:{l:[.12,-.20,.16],r:[-.12,.24,.14]},swirl:[E0-.05,PH],
  place(t,O,out){const k=(t-E0)/(E1-E0),e=k<=0?0:k>=1?1:k<.2?k*k*2.778:k>.8?1-(1-k)**2*2.778:.1111+(k-.2)*1.2963;return Object.assign(out,{x:O.x,y:0,z:O.z,yaw:O.yaw+O.s*4*PI*e})},
  cam(t,c,tall){const {p,l,O}=c,x=O.x,z=O.z,w=z-.2;if(t<.5){p.set(x+O.s*2.5,1.55,Math.max(-1.6,z-1.7));l.set(x,1.35,z-.5);return tall?66:50}if(t<E1){const k=(t-.5)/1.4;p.set(x+O.s*mix(2.4,1.4,k),mix(1.0,1.35,k),z-mix(2.0,2.7,k));l.set(x,1.55,w);return tall?72:56}if(t<2.6){p.set(x-O.s*2.6,1.35,z-1.9);l.set(x,.75,z-.75);return tall?66:50}p.set(x-O.s*1.1,.9,z-3.3);l.set(x,1.45,z-.4);return tall?60:46}});

/* IRON VERDICT: catches you round the waist, one long turn, and a spinebuster */
const K0=.52,K1=1.30,KH=1.52;
const king=make(clip([{t:0,py:1.01,...g,sx:-.34,bx:-.14,by:.90,bz:-.06,bf:1,fx:.16},{t:.16,...g,py:.86,sx:.4,bx:.0,by:-.1,bz:.85,bf:.5,fx:.18,laz:.25,raz:-.2,fk:.4},{t:.32,...g,py:.80,sx:.42,ppitch:.1,hx:-.2,bx:.02,by:-.25,bz:.62,bf:.7,fx:.20,laz:.20,raz:-.20,fk:.45},
 {t:K0,...g,py:.96,sx:-.10,hx:-.15,bx:.0,by:-.12,bz:.55,bf:.8,fx:.18,laz:.18,raz:-.18,fk:.4},{t:.90,...g,py:.95,sx:-.24,hx:-.35,bx:.0,by:-.08,bz:.52,bf:.8,fx:.18,laz:.24,raz:-.24,fk:.45},{t:K1-.08,...g,py:.96,sx:-.22,hx:-.35,bx:.0,by:-.06,bz:.52,bf:.8,fx:.18,laz:.24,raz:-.24,fk:.45},
 {t:KH,...g,py:.52,sx:.62,ppitch:.62,hx:-.5,bx:.08,by:-.45,bz:.78,bf:.6,laz:.42,raz:-.42,rap:1.0,ray:.05,fx:.20,fk:.5},{t:1.90,...g,py:.52,sx:.58,ppitch:.60,hx:-.5,bx:.10,by:-.5,bz:.72,bf:.6,laz:.42,raz:-.42,rap:1.0,ray:.05,fx:.20,fk:.5},{t:2.35,...g,py:.92,sx:.1,bx:.3,by:-.5,bz:.2,bf:1,laz:.18,raz:-.18,fx:.16},{t:2.75,...g,py:.99,sx:-.24,hx:-.35,bx:.55,by:.55,bz:.12,bf:1,fx:.16,be:-.4},{t:3.1,...g,py:.99,sx:-.26,hx:-.38,bx:.55,by:.62,bz:.10,bf:1,fx:.16,be:-.4}]),
 clip([{t:0},{t:.16,...g,py:.94,sx:.15,bx:.4,by:.1,bz:.5,bf:.4},{t:.32,...g,py:.95,sx:.30,hx:.1,bx:.35,by:.05,bz:.60,bf:.2,air:.3},{t:K0,...g,py:1,ppitch:.30,sx:.45,hx:.2,bx:.25,by:.15,bz:.75,bf:.2,air:1,fx:.10,fy:.08,fz:-.10,fk:.2,fp:.5},
 {t:.90,...g,py:1,ppitch:.42,sx:.50,hx:.2,bx:.22,by:.15,bz:.78,bf:.2,air:1,fx:.16,fy:.14,fz:-.32,fk:.2,fp:.8},{t:K1-.08,...g,py:1,ppitch:.36,sx:.48,hx:.2,bx:.25,by:.18,bz:.76,bf:.2,air:1,fx:.18,fy:.12,fz:-.28,fk:.2,fp:.8},
 {t:K1+.08,...g,py:1,ppitch:-.75,sx:.30,hx:.35,bx:.6,by:.35,bz:.45,bf:.1,air:1,fx:.16,fy:.22,fz:.32,fk:.3},{t:KH,...FLAT,py:1,ppitch:-1.55,sx:.22,hx:.45,bx:.85,by:.1,bz:.05,fy:.30,fz:.38,fk:.4},...rest(1.86,{bx:.76})]),
 [[0,0,1.25,null],[.16,0,1.0,null],[.32,0,.62,null],[K0,0,.44,1.32],[.90,0,.42,1.44],[K1-.08,0,.42,1.46],[K1+.08,0,.72,1.05],[KH,0,1.02,.22],[1.64,0,1.04,.34],[1.80,0,1.04,.16],[9,0,1.04,.16]],
 {name:'IRON VERDICT',dur:3.1,hit:KH,slow:[[K1-.05,KH-.03,.42],[KH-.02,KH+.10,.24]],grip:[.18,.34,KH-.06,KH+.08],hands:{l:[-.10,.12,-.17],r:[.10,.02,-.17]},swirl:[K0-.05,KH],
  place(t,O,out){const k=(t-K0+.06)/(K1-K0+.06);return Object.assign(out,{x:O.x,y:0,z:O.z,yaw:O.yaw+O.s*2*PI*sm(k)})},
  cam(t,c,tall){const {p,l,O}=c,x=O.x,z=O.z;if(t<.40){p.set(x+O.s*2.7,1.6,Math.min(3.15,z+2.1));l.set(x,1.4,z+.4);return tall?66:50}if(t<K1+.10){const k=Math.min(1,(t-.4)/.9);p.set(x+O.s*mix(1.9,.6,k),mix(.95,1.15,k),Math.min(3.15,z+2.9));l.set(x,1.5,z);return tall?70:54}if(t<2.15){p.set(x-O.s*2.4,1.45,Math.min(2.7,z+2.6));l.set(x,.7,z+.6);return tall?66:50}p.set(x-O.s*1.1,.8,Math.min(3.15,z+3.2));l.set(x,1.55,z);return tall?62:48}});
export const BOSSFIN={jack,titan,phantom,king};
// how each finisher looks: light colour, and what the mat does when it lands
export const STYLE={jack:{c:[1.0,2.6,.5]},titan:{c:[3.4,1.2,.25],crack:true},phantom:{c:[1.7,.7,3.4]},king:{c:[3.2,2.1,.6]},vex:{c:[3.6,.5,.5]},volt:{c:[.5,2.2,3.6]},gold:{c:[3.4,2.2,.5]}};
