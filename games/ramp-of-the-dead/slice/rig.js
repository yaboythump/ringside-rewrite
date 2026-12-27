// Wrestler rig: hand-authored key poses solved with IK, so every move adapts to each body's proportions.
import * as T from 'three';
export const KEYS='px py pz pyaw ppitch proll sx sy sz hx hy hz lx ly lz le lf lw rx ry rz re rf rw lax lay laz lap law lak rax ray raz rap raw rak air'.split(' ');
export const N=KEYS.length, K=Object.fromEntries(KEYS.map((k,i)=>[k,i]));
const BOTH={bx:['lx','rx'],by:['ly','ry'],bz:['lz','rz'],be:['le','re'],bf:['lf','rf'],bw:['lw','rw'],fx:['lax','rax'],fy:['lay','ray'],fz:['laz','raz'],fp:['lap','rap'],fw:['law','raw'],fk:['lak','rak']};
// Fighting stance: every clip key inherits from this unless it says otherwise.
export const STANCE=pose({py:.925,sx:.16,sy:-.18,pyaw:-.22,hx:-.10,hy:.36,lx:-.02,ly:-.10,lz:.66,lf:.9,rx:-.16,ry:-.12,rz:.50,rf:.9,lax:.05,laz:.20,law:.05,rax:.10,raz:-.18,raw:.45,rap:.10,ray:.015,fk:.22});
export function pose(o,base){const p=new Float32Array(N);if(base)p.set(base);else p[K.py]=1;for(const [k,v] of Object.entries(o)){if(k==='t')continue;if(BOTH[k])for(const q of BOTH[k])p[K[q]]=v;else if(k in K)p[K[k]]=v;else throw Error('pose key '+k)}return p}
export function clip(keys,{base=STANCE,loop=false}={}){let prev=base;const ks=keys.map(k=>{const p=pose(k,k.hold?prev:base);prev=p;return {t:k.t,p}});const n=ks.length;
 // monotone cubic tangents: flowing motion without overshoot
 const m=ks.map((k,i)=>{const out=new Float32Array(N);if(i===0||i===n-1)return out;const a=ks[i-1],b=ks[i+1],h0=k.t-a.t,h1=b.t-k.t;for(let j=0;j<N;j++){const d0=(k.p[j]-a.p[j])/h0,d1=(b.p[j]-k.p[j])/h1;out[j]=d0*d1<=0?0:2*d0*d1/(d0+d1)}return out});
 return {dur:ks[n-1].t,loop,sample(t,out){if(loop)t%=this.dur;t=Math.min(Math.max(t,0),this.dur);let i=0;while(i<n-2&&t>ks[i+1].t)i++;const a=ks[i],b=ks[i+1]||a,h=Math.max(1e-5,b.t-a.t),s=(t-a.t)/h,s2=s*s,s3=s2*s,A=2*s3-3*s2+1,B=(s3-2*s2+s)*h,C=3*s2-2*s3,D=(s3-s2)*h;for(let j=0;j<N;j++)out[j]=a.p[j]*A+m[i][j]*B+b.p[j]*C+(m[i+1]||m[i])[j]*D;return out}}}
const V=()=>new T.Vector3(),Q=()=>new T.Quaternion();
const a=V(),b=V(),c=V(),d=V(),e=V(),f=V(),g=V(),pole=V(),q0=Q(),q1=Q(),q2=Q(),m0=new T.Matrix4(),eu=new T.Euler(),X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0),Z=new T.Vector3(0,0,1);
const bx=V(),by=V(),bz=V();
function basis(dir,pl,out){bx.copy(dir).normalize();bz.copy(pl).addScaledVector(bx,-pl.dot(bx));if(bz.lengthSq()<1e-8)bz.set(0,0,1).addScaledVector(bx,-bx.z);bz.normalize();by.crossVectors(bz,bx);m0.makeBasis(bx,by,bz);return out.setFromRotationMatrix(m0)}
export class Rig{
 constructor(root){this.root=root;this.bones={};root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert();this.list=[];root.traverse(o=>{if(o.isBone){this.bones[o.name]=o;const r=V().setFromMatrixPosition(o.matrixWorld).applyMatrix4(inv);const B={o,name:o.name,rest:r,parent:o.parent?.isBone?this.list.find(x=>x.o===o.parent):null,off:o.position.clone(),w:Q(),p:V()};o.userData.b=B;this.list.push(B)}});
  this.B=Object.fromEntries(this.list.map(x=>[x.name,x]));const B=this.B;this.hip=B.pelvis.rest.y;this.reach={l:{w:0,p:V()},r:{w:0,p:V()}};this.side={};
  for(const s of 'lr'){const A=B['upperarm_'+s].rest,E=B['lowerarm_'+s].rest,W=B['hand_'+s].rest,H=B['thigh_'+s].rest,Kn=B['calf_'+s].rest,F=B['foot_'+s].rest;const o={};
   o.u0=E.clone().sub(A);o.f0=W.clone().sub(E);o.la=o.u0.length();o.lb=o.f0.length();const l=W.clone().sub(A).normalize();o.ap=E.clone().sub(A);o.ap.addScaledVector(l,-o.ap.dot(l)).normalize();o.ua=basis(o.u0,o.ap,Q()).invert();o.fa=basis(o.f0,o.ap,Q()).invert();
   o.t0=Kn.clone().sub(H);o.c0=F.clone().sub(Kn);o.lt=o.t0.length();o.lc=o.c0.length();o.ut=basis(o.t0,Z,Q()).invert();o.uc=basis(o.c0,Z,Q()).invert();
   o.palm=B['pinky_01_'+s].rest.clone().sub(B['index_01_'+s].rest).normalize();o.sg=s==='l'?1:-1;o.fing=[];for(const n of ['index','middle','ring','pinky'])for(const i of [1,2,3]){const bn=B[`${n}_0${i}_${s}`];if(bn)o.fing.push([bn,i])}o.th=[1,2,3].map(i=>B[`thumb_0${i}_${s}`]).filter(Boolean);const mid=B['middle_01_'+s].rest.clone().sub(W).normalize();o.curl=o.palm.clone().multiplyScalar(1).normalize();o.nrm=V().crossVectors(mid,o.palm).normalize();o.hd=mid;this.side[s]=o}
  this.leg=this.side.l.lt+this.side.l.lc;this.arm=this.side.l.la+this.side.l.lb}
 set(bn){const p=bn.parent;if(p){q0.copy(p.w).invert().multiply(bn.w);bn.o.quaternion.copy(q0)}else bn.o.quaternion.copy(bn.w)}
 fwd(bn){const p=bn.parent;if(p)bn.p.copy(bn.off).applyQuaternion(p.w).add(p.p)}
 apply(P){const B=this.B,L=this.leg,pel=B.pelvis;pel.p.set(P[0]*L,P[1]*this.hip,P[2]*L);pel.w.setFromEuler(eu.set(P[4],P[3],P[5],'YXZ'));pel.o.position.copy(pel.p);this.set(pel);
  const sp=[['spine_01',.30],['spine_02',.35],['spine_03',.35]];for(const [n,w] of sp){const s=B[n];this.fwd(s);s.w.copy(s.parent.w).multiply(q1.setFromEuler(eu.set(P[6]*w,P[7]*w,P[8]*w,'YXZ')));this.set(s)}
  for(const [n,w] of [['neck_01',.45],['head',.55]]){const s=B[n];this.fwd(s);s.w.copy(s.parent.w).multiply(q1.setFromEuler(eu.set(P[9]*w,P[10]*w,P[11]*w,'YXZ')));this.set(s)}
  const ch=B.spine_03;for(const s of 'lr'){const o=this.side[s],i=s==='l'?12:18,sg=o.sg,cl=B['clavicle_'+s],ua=B['upperarm_'+s],la=B['lowerarm_'+s],h=B['hand_'+s],R=this.reach[s];
   const up=Math.max(0,P[i+1]),fw=Math.max(0,P[i+2]);this.fwd(cl);cl.w.copy(ch.w).multiply(q1.setFromEuler(eu.set(0,-sg*.28*fw*fw,sg*.42*up*up)));this.set(cl);this.fwd(ua);
   d.set(P[i]*sg,P[i+1],P[i+2]).multiplyScalar(this.arm).applyQuaternion(ch.w).applyAxisAngle(Y,-(P[3]+P[7])*(1-P[36])*.92).add(ua.p);if(R.w>0)d.lerp(R.p,R.w);
   pole.set(sg*.55,-.85,-.45);if(up>.4)pole.lerp(f.set(sg*1,-.1,-.25),Math.min(1,(up-.4)*2));pole.applyQuaternion(ch.w);
   this.ik(ua,la,d,pole,o.la,o.lb,P[i+3]*sg);ua.w.copy(basis(a,pole,q1)).multiply(o.ua);this.set(ua);this.fwd(la);la.w.copy(basis(b,pole,q1)).multiply(o.fa);q2.setFromAxisAngle(e.copy(b).normalize(),P[i+5]*.5*sg);la.w.premultiply(q2);this.set(la);this.fwd(h);h.w.copy(la.w);h.w.premultiply(q2);const fist=P[i+4];h.w.multiply(q1.setFromAxisAngle(o.curl,-.25*fist*0));this.set(h);
   for(const [bn,k] of o.fing)bn.o.quaternion.setFromAxisAngle(o.curl,sg*(.12+fist*(k===1?1.25:k===2?1.55:1.0)));
   if(o.th[0])o.th[0].o.quaternion.setFromAxisAngle(o.hd,sg*fist*.5);if(o.th[1])o.th[1].o.quaternion.setFromAxisAngle(o.nrm,sg*fist*.75);if(o.th[2])o.th[2].o.quaternion.setFromAxisAngle(o.nrm,sg*fist*.7)}
  const air=P[36];q2.setFromAxisAngle(Y,P[3]);for(const s of 'lr'){const o=this.side[s],i=s==='l'?24:30,sg=o.sg,th=B['thigh_'+s],ca=B['calf_'+s],ft=B['foot_'+s],ba=B['ball_'+s];this.fwd(th);
   d.set(ft.rest.x*.62+P[i]*sg*L,ft.rest.y+P[i+1]*L,ft.rest.z+P[i+2]*L);if(air>0){e.copy(d).sub(f.set(0,this.hip,0)).applyQuaternion(pel.w).add(pel.p);d.lerp(e,air)}
   pole.set(sg*(P[i+5]+P[i+4]*.5),0,1).applyQuaternion(q2);if(air>0){e.set(sg*P[i+5],0,1).applyQuaternion(pel.w);pole.lerp(e,air)}
   this.ik(th,ca,d,pole,o.lt,o.lc,0);th.w.copy(basis(a,pole,q1)).multiply(o.ut);this.set(th);this.fwd(ca);ca.w.copy(basis(b,pole,q1)).multiply(o.uc);this.set(ca);this.fwd(ft);
   ft.w.setFromEuler(eu.set(P[i+3],P[i+4]*sg+(1-air)*0,0,'YXZ'));if(air>0){q1.copy(pel.w).multiply(ft.w);ft.w.slerp(q1,air)}this.set(ft);if(ba)ba.o.quaternion.setFromAxisAngle(X,air>.5?0:-Math.min(.7,Math.max(0,P[i+3])))}}
 // two-bone solve: a/b become the bone directions, pole is made orthogonal to the reach line
 ik(up,lo,t,pl,l1,l2,swivel){c.copy(t).sub(up.p);let D=c.length();c.normalize();D=Math.min(Math.max(D,Math.abs(l1-l2)*1.02),(l1+l2)*.9985);pl.addScaledVector(c,-pl.dot(c));if(pl.lengthSq()<1e-6)pl.set(0,0,1).addScaledVector(c,-c.z);pl.normalize();if(swivel)pl.applyAxisAngle(c,swivel);const x=(l1*l1-l2*l2+D*D)/(2*D),y=Math.sqrt(Math.max(0,l1*l1-x*x));a.copy(c).multiplyScalar(x).addScaledVector(pl,y);b.copy(c).multiplyScalar(D).sub(a)}
}
const TAU=Math.PI*2;
export function run(ph,out,amt=1,lean=.34){out.set(STANCE);const s=Math.sin(ph),c2=Math.cos(ph*2);const foot=(p)=>{p=((p/TAU)%1+1)%1; // 0..0.36 stance, then swing
  const st=.36;if(p<st){const k=p/st;return [.42-1.02*k,.0+.10*Math.max(0,k-.55),.05+Math.max(0,k-.45)*1.5-.25*Math.max(0,.25-k)*4*.3]}const k=(p-st)/(1-st),e=k*k*(3-2*k);return [-.60+1.02*e,.05+.46*Math.sin(Math.PI*Math.min(1,k*1.05))**1.2*(1-.35*k),.85*(1-k)-.12*k]};
 const l=foot(ph),r=foot(ph+Math.PI);out[K.py]=.945+.035*c2*-1*amt;out[K.pyaw]=.20*Math.cos(ph)*-1;out[K.proll]=.05*Math.cos(ph);out[K.sx]=lean;out[K.sy]=.42*Math.cos(ph);out[K.hx]=-lean*.8;out[K.hy]=-.22*Math.cos(ph);out[K.pz]=0;
 for(const [i,f0] of [[24,l],[30,r]]){out[i]=0;out[i+1]=f0[1];out[i+2]=f0[0];out[i+3]=f0[2];out[i+4]=0;out[i+5]=.06}
 const A=(i,v)=>{out[i]=.02-.10*Math.max(0,v);out[i+1]=-.62+.46*Math.max(0,v)-.02*Math.max(0,-v);out[i+2]=.18+.46*v;out[i+3]=0;out[i+4]=.75;out[i+5]=0};A(12,Math.cos(ph)*-1);A(18,Math.cos(ph));return out}
export function walk(ph,out,guard=1,dir=1){out.set(STANCE);const foot=p=>{p=((p/TAU)%1+1)%1;const st=.6;if(p<st){const k=p/st;return [dir*(.26-.52*k),.03*Math.max(0,k-.7),.45*Math.max(0,k-.7)/.3*.6]}const k=(p-st)/(1-st);return [dir*(-.26+.52*k*k*(3-2*k)),.03+.12*Math.sin(Math.PI*k),.25*(1-k)-.15*k]};const l=foot(ph),r=foot(ph+Math.PI);out[K.py]=.965-.012*Math.cos(ph*2);out[K.pyaw]=-.10*Math.cos(ph);out[K.proll]=.06*Math.cos(ph);out[K.sy]=.2*Math.cos(ph);out[K.hy]=-.1*Math.cos(ph);out[K.sx]=.12;
 for(const [i,f0] of [[24,l],[30,r]]){out[i]=.10;out[i+1]=f0[1];out[i+2]=f0[0];out[i+3]=f0[2];out[i+4]=.18;out[i+5]=.2}
 for(const [i,v] of [[12,-Math.cos(ph)],[18,Math.cos(ph)]]){out[i]=out[i]*guard+(.18)*(1-guard);out[i+1]=out[i+1]*guard+(-.86)*(1-guard);out[i+2]=out[i+2]*guard+(.12+.22*v)*(1-guard);out[i+4]=.8}return out}
