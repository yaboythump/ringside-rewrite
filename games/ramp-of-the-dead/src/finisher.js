import {FIN} from './moves.js';
import {Quaternion,Vector3} from 'three';
const sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},v=new Vector3(),w=new Vector3();
function path(t){const p=FIN.path;let i=0;while(i<p.length-2&&t>p[i+1][0])i++;const a=p[i],b=p[i+1],e=sm((t-a[0])/(b[0]-a[0]));return [a[1]+(b[1]-a[1])*e,a[2],b[2],e]}
// Places the victim from the shared path in the attacker's space, then locks the attacker's hands to the victim's waist.
export function finPose(A,B,t,P){const root=A.root,yaw=root.rotation.y;FIN.vic.sample(t,P);const [z,h0,h1,e]=path(t);const own=P[1]*B.hip,ha=h0==null?own:h0,hb=h1==null?own:h1,hip=ha+(hb-ha)*e;
 B.root.position.copy(root.position).add(v.set(Math.sin(yaw)*z,0,Math.cos(yaw)*z));B.root.rotation.y=yaw+Math.PI;B.root.position.y=root.position.y+hip-own;B.apply(P);B.root.updateMatrixWorld(true);
 FIN.att.sample(t,P);const g=sm((t-.85)/.25)*(1-sm((t-2.86)/.12));
 for(const s of 'lr'){const R=A.reach[s];R.w=g;if(g>0){const o=s==='l'?1:-1; // attacker's left meets the victim's right
   v.set(-o*.20,.10,-.06).applyQuaternion(B.B.pelvis.w).add(B.B.pelvis.p);B.root.localToWorld(v);root.worldToLocal(v);R.p.copy(v)}}
 A.apply(P);A.reach.l.w=A.reach.r.w=0}
