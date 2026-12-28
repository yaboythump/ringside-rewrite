import {clip,pose,STANCE} from './rig.js';
const N0=pose({py:.985,bx:.16,by:-.90,bz:.14,bf:.55,fx:.06,fk:.12,fw:.2});           // relaxed upright
export const LIE={pyaw:0,sy:0,py:.115,ppitch:-1.52,air:1,sx:.05,hx:.18,bx:.62,by:-.50,bz:.10,bf:.35,fx:.13,fy:.02,fz:.02,fp:.55,fw:.35,fk:.5,laz:.16,lay:.10}; // flat on the back
export const M={
 idle:clip([{t:0},{t:.55,py:.905,sx:.19,ly:-.07,ry:-.15,hx:-.12,lz:.68},{t:1.1}],{loop:true}),
 bossIdle:clip([{t:0,py:.95,sx:.10,pyaw:0,sy:0,hy:0,bx:.34,by:-.52,bz:.36,bf:.7,fx:.16,laz:.08,raz:-.06,fw:.3},{t:.8,py:.93,sx:.16,pyaw:0,sy:.08,hy:-.05,hz:.06,bx:.38,by:-.46,bz:.38,bf:.95,fx:.16,laz:.08,raz:-.06,fw:.3},{t:1.6,py:.95,sx:.10,pyaw:0,sy:0,hy:0,bx:.34,by:-.52,bz:.36,bf:.7,fx:.16,laz:.08,raz:-.06,fw:.3}],{loop:true}),
 jab:clip([{t:0},{t:.08,sy:-.40,pyaw:-.35,lz:.45,py:.90},{t:.17,sy:.38,pyaw:.10,lx:-.10,ly:.06,lz:1.0,lw:-.8,pz:.10,hy:-.15,laz:.36},{t:.24,sy:.30,pyaw:.05,lx:-.08,ly:.04,lz:.92,lw:-.6,pz:.09,laz:.34},{t:.46}]),
 cross:clip([{t:0},{t:.12,sy:-.55,pyaw:-.45,rx:.06,ry:-.18,rz:.18,py:.90,pz:-.05},{t:.24,sy:.75,pyaw:.55,rx:-.18,ry:.08,rz:1.0,rw:-.8,pz:.20,sx:.26,hy:-.55,rap:.7,ray:.06,laz:.34,py:.90},{t:.32,sy:.70,pyaw:.5,rx:-.18,ry:.03,rz:.95,rw:-.6,pz:.20,sx:.28,hy:-.5,rap:.7,ray:.06,laz:.34,py:.90},{t:.58}]),
 clothesline:clip([{t:0},{t:.14,sy:-.7,pyaw:-.5,rx:.85,ry:.08,rz:-.15,rf:1,py:.90,pz:-.06,re:1.2},{t:.28,sy:.55,pyaw:.45,rx:.45,ry:.20,rz:.86,rf:1,re:1.2,pz:.30,py:.93,sx:.10,laz:.46,rap:.8,ray:.10,hy:-.4},{t:.40,sy:1.05,pyaw:.75,rx:-.45,ry:.10,rz:.72,rf:1,re:1.0,pz:.34,py:.90,sx:.24,laz:.46,rap:.8,ray:.08,hy:-.7},{t:.68}]),
 uppercut:clip([{t:0},{t:.14,py:.80,sx:.42,sy:-.5,pyaw:-.4,rx:.10,ry:-.72,rz:.25,rf:1,fk:.35},{t:.28,py:1.0,sx:-.16,sy:.6,pyaw:.5,rx:-.25,ry:.62,rz:.66,rf:1,rw:1.2,pz:.16,hx:-.25,rap:.8,ray:.10,laz:.30},{t:.38,py:.99,sx:-.14,sy:.6,pyaw:.5,rx:-.25,ry:.68,rz:.56,rf:1,rw:1.2,pz:.16,hx:-.25,rap:.8,ray:.10,laz:.30},{t:.66}]),
 // flying dropkick: load, launch, both boots, land on the back, kip up
 dropkick:clip([{t:0},{t:.16,py:.78,sx:.45,by:-.5,bz:-.3,fk:.3,fz:.02},{t:.34,py:1.08,ppitch:-.75,air:1,sx:.35,fz:.62,fy:.62,fx:-.05,fp:-.2,bx:.5,by:.1,bz:.3,pz:.10},{t:.46,py:1.10,ppitch:-1.35,air:1,sx:.18,fz:.15,fy:.02,fx:-.05,fp:-.3,bx:.62,by:.12,bz:.1,pz:.30},{t:.56,py:1.02,ppitch:-1.42,air:1,sx:.15,fz:.12,fy:.02,fx:-.04,fp:-.3,bx:.62,by:0,bz:.0,pz:.28},{t:.78,py:.14,ppitch:-1.45,air:1,sx:.2,fz:.35,fy:.35,fx:.06,bx:.7,by:-.35,bz:-.12,hx:.4,pz:.0},{t:1.0,py:.32,ppitch:-1.0,air:.6,sx:.7,fz:.30,fy:.25,bx:.5,by:-.6,bz:-.2,pz:-.2},{t:1.22,py:.72,ppitch:.1,air:0,sx:.5,bz:.3,by:-.4},{t:1.45}]),
 hit:clip([{t:0},{t:.07,sx:-.30,hx:-.45,sy:.35,hy:.5,py:.94,pz:-.10,bx:.35,by:-.25,bz:.35,bf:.3},{t:.18,sx:-.18,hx:-.2,sy:.25,hy:.3,py:.90,pz:-.14,bx:.35,by:-.35,bz:.35,bf:.4,raz:-.34},{t:.42}]),
 hitGut:clip([{t:0},{t:.08,sx:.75,hx:.3,py:.86,pz:-.10,bx:.0,by:-.55,bz:.45,bf:.3},{t:.24,sx:.6,hx:.1,py:.85,pz:-.10,bx:.0,by:-.55,bz:.42,bf:.4},{t:.5}]),
 stagger:clip([{t:0,py:.86,sx:.42,hx:.30,pyaw:0,bx:.22,by:-.88,bz:.20,bf:.2,fk:.3,hz:.15,fx:.12},{t:.5,py:.88,sx:.34,sz:.14,hx:.35,pyaw:.1,bx:.26,by:-.88,bz:.16,bf:.2,fk:.3,hz:-.2,px:.05,fx:.12},{t:1,py:.86,sx:.42,hx:.30,pyaw:0,bx:.22,by:-.88,bz:.20,bf:.2,fk:.3,hz:.15,fx:.12}],{loop:true}),
 // blasted off the feet: used by rivals and by anyone caught in a slam
 knockdown:clip([{t:0},{t:.08,sx:-.35,hx:-.5,bx:.5,by:.1,bz:.45,bf:.2,py:.97},{t:.26,py:.92,ppitch:-.75,air:.8,sx:-.12,hx:-.2,bx:.7,by:.35,bz:.3,bf:.2,fz:.30,fy:.16,laz:.5,lay:.35},{t:.46,...LIE,py:.20,ppitch:-1.45,bx:.75,by:.15,bz:.1,laz:.4,lay:.4,raz:.2,ray:.2,hx:.35},{t:.58,...LIE,py:.17,laz:.3,lay:.25,raz:.12,ray:.08},{t:.76,...LIE},{t:1.2,...LIE}]),
 down:clip([{t:0,...LIE},{t:1.2,...LIE,sx:.09,hx:.22,hy:.1},{t:2.4,...LIE}],{loop:true}),
 getup:clip([{t:0,...LIE},{t:.35,py:.30,ppitch:-.75,air:.8,sx:.7,bx:.45,by:-.72,bz:-.25,fz:.35,fy:.22,hx:.2},{t:.7,py:.52,ppitch:.35,air:0,sx:.55,laz:.30,raz:-.35,rap:.9,ray:.05,lx:-.05,ly:-.55,lz:.5,rx:.1,ry:-.8,rz:.2,fk:.2},{t:1.05}]),
 windup:clip([{t:0,pyaw:0,sy:0,hy:0},{t:.35,py:1.0,pyaw:0,sy:0,hy:0,sx:-.26,hx:.05,bx:-.12,by:.92,bz:.05,bf:1,be:.2,fx:.16,laz:.12,raz:-.12},{t:.75,py:1.01,pyaw:0,sy:0,hy:0,sx:-.34,hx:.12,bx:-.14,by:.90,bz:-.06,bf:1,be:.2,fx:.16,laz:.12,raz:-.12}]),
 slam:clip([{t:0,py:1.01,pyaw:0,sy:0,hy:0,sx:-.34,bx:-.14,by:.90,bz:-.06,bf:1,fx:.16},{t:.10,py:.84,pyaw:0,sy:0,hy:0,ppitch:.25,sx:.55,bx:-.14,by:.25,bz:.88,bf:1,fx:.18,laz:.3,raz:-.2,pz:.14,fk:.4},{t:.18,py:.66,pyaw:0,sy:0,hy:0,ppitch:.45,sx:.95,bx:-.14,by:-.60,bz:.72,bf:1,fx:.20,laz:.3,raz:-.2,pz:.14,fk:.5,hx:-.5},{t:.42,py:.68,pyaw:0,sy:0,hy:0,ppitch:.42,sx:.9,bx:-.14,by:-.62,bz:.70,bf:1,fx:.20,laz:.3,raz:-.2,pz:.14,fk:.5,hx:-.5},{t:.85,pyaw:0,sy:0,hy:0}]),
 bossPunch:clip([{t:0,pyaw:0,sy:0,hy:0},{t:.20,sy:-.8,pyaw:-.35,rx:.62,ry:.12,rz:-.15,rf:1,py:.94,re:1},{t:.34,sy:.75,pyaw:.4,rx:-.05,ry:.0,rz:.98,rf:1,pz:.18,py:.90,sx:.28,hy:-.4,laz:.36},{t:.46,sy:1.0,pyaw:.55,rx:-.45,ry:-.10,rz:.75,rf:1,pz:.18,py:.89,sx:.32,hy:-.6,laz:.36},{t:.8,pyaw:0,sy:0,hy:0}]),
 roar:clip([{t:0},{t:.3,py:.92,sx:.3,bx:.3,by:-.5,bz:.3,bf:1,pyaw:0,sy:0,hy:0},{t:.65,py:.99,sx:-.35,hx:-.35,bx:.62,by:-.05,bz:.12,bf:1,pyaw:0,sy:0,hy:0,fx:.14,be:-.6},{t:1.2,py:.98,sx:-.38,hx:-.4,bx:.66,by:-.02,bz:.08,bf:1,pyaw:0,sy:0,hy:0,fx:.14,be:-.6},{t:1.6}]),
 victory:clip([{t:0,py:.99,sx:-.10,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.10,bf:.95,fx:.10,laz:.02,raz:-.02,fk:.1},{t:.4,py:.96,sx:-.16,hx:-.28,pyaw:0,sy:.12,hy:0,bx:.30,by:.93,bz:.06,bf:1,fx:.10,laz:.02,raz:-.02,fk:.1},{t:.8,py:.99,sx:-.10,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.10,bf:.95,fx:.10,laz:.02,raz:-.02,fk:.1},{t:1.2,py:.96,sx:-.16,hx:-.28,pyaw:0,sy:-.12,hy:0,bx:.30,by:.93,bz:.06,bf:1,fx:.10,laz:.02,raz:-.02,fk:.1},{t:1.6,py:.99,sx:-.10,hx:-.18,pyaw:0,sy:0,hy:0,bx:.34,by:.86,bz:.10,bf:.95,fx:.10,laz:.02,raz:-.02,fk:.1}],{loop:true}),
 flex:clip([{t:0,py:.985,pyaw:0,sy:0,hy:0,sx:.05,bx:.42,by:.30,bz:.12,bf:1,be:-.9,bw:.8,fx:.08,laz:.05,raz:-.05},{t:.7,py:.965,pyaw:0,sy:.08,hy:.25,sx:.12,bx:.34,by:.36,bz:.12,bf:1,be:-.9,bw:.9,fx:.08,laz:.05,raz:-.05},{t:1.4,py:.985,pyaw:0,sy:0,hy:0,sx:.05,bx:.42,by:.30,bz:.12,bf:1,be:-.9,bw:.8,fx:.08,laz:.05,raz:-.05}],{loop:true}),
 // belt held overhead with both hands
 title:clip([{t:0,py:.99,pyaw:0,sy:0,hy:0,sx:-.12,hx:-.3,bx:-.06,by:.94,bz:.18,bf:1,fx:.10,laz:.05,raz:-.05},{t:.6,py:.965,pyaw:0,sy:.07,hy:0,sx:-.18,hx:-.36,bx:-.06,by:.96,bz:.12,bf:1,fx:.10,laz:.05,raz:-.05},{t:1.2,py:.99,pyaw:0,sy:0,hy:0,sx:-.12,hx:-.3,bx:-.06,by:.94,bz:.18,bf:1,fx:.10,laz:.05,raz:-.05}],{loop:true}),
 // crowd
 fanClap:clip([{t:0,py:.99,pyaw:0,sy:0,hy:0,sx:.05,bx:-.10,by:-.12,bz:.55,bf:.1,laz:0,raz:0},{t:.25,py:.98,pyaw:0,sy:0,hy:0,sx:.05,bx:-.36,by:-.08,bz:.55,bf:.1,laz:0,raz:0},{t:.5,py:.99,pyaw:0,sy:0,hy:0,sx:.05,bx:-.10,by:-.12,bz:.55,bf:.1,laz:0,raz:0}],{loop:true,base:N0}),
};
/* THE CRIMSON DRIVER: a powerbomb. Both performers share one timeline in seconds.
   att = attacker clip; vic = victim clip; path = victim root offset from attacker (metres: forward, up). */
const g={pyaw:0,sy:0,hy:0};
export const FIN={dur:5.2,
 att:clip([{t:0},
  {t:.22,...g,py:.92,air:0,sx:-.15,raz:.10,ray:.42,rap:.4,rak:.1,by:-.3,bz:.4},               // boot to the gut
  {t:.36,...g,py:.96,sx:-.32,raz:.62,ray:.80,rap:.5,rak:0,laz:0,by:-.35,bz:.2,bx:.3},
  {t:.60,...g,py:.90,sx:.15,fx:.12},
  {t:.95,...g,py:.86,sx:.62,ppitch:.25,bx:.10,by:-.55,bz:.62,bf:.7,fx:.22,laz:.05,raz:-.05,fk:.4,hx:-.3},   // waistlock
  {t:1.30,...g,py:.72,sx:.62,ppitch:.35,bx:.08,by:-.55,bz:.62,bf:.8,fx:.26,laz:.05,raz:-.05,fk:.5,hx:-.35,pz:-.05},
  {t:1.62,...g,py:.93,sx:.05,ppitch:0,bx:.05,by:.15,bz:.80,bf:.8,fx:.24,laz:.05,raz:-.05,fk:.4,hx:-.2},     // hoist
  {t:1.90,...g,py:.99,sx:-.16,bx:.05,by:.62,bz:.62,bf:.8,fx:.22,laz:.05,raz:-.05,fk:.3,hx:-.3},
  {t:2.55,...g,py:1.0,sx:-.20,bx:.05,by:.64,bz:.58,bf:.8,fx:.22,laz:.05,raz:-.05,fk:.3,hx:-.35},           // hold it at the top
  {t:2.78,...g,py:.86,sx:.35,ppitch:.15,bx:.05,by:.05,bz:.90,bf:.7,fx:.22,laz:.26,raz:-.18,fk:.4},
  {t:2.95,...g,py:.60,sx:.75,ppitch:.45,bx:.10,by:-.55,bz:.75,bf:.5,fx:.24,laz:.34,raz:-.24,fk:.5,hx:-.4,pz:.10}, // impact
  {t:3.35,...g,py:.60,sx:.72,ppitch:.45,bx:.10,by:-.58,bz:.72,bf:.5,fx:.24,laz:.34,raz:-.24,fk:.5,hx:-.45,pz:.10},
  {t:3.95,...g,py:.95,sx:.05,bx:.25,by:-.6,bz:.25,bf:1,fx:.14},
  {t:4.4,...g,py:.98,sx:-.25,hx:-.35,bx:.62,by:.25,bz:.12,bf:1,fx:.14,be:-.7},
  {t:5.2,...g,py:.98,sx:-.26,hx:-.35,bx:.60,by:.30,bz:.12,bf:1,fx:.14,be:-.7}]),
 vic:clip([{t:0},{t:.34},
  {t:.44,...g,py:.86,sx:.80,hx:.35,pz:-.06,bx:0,by:-.6,bz:.35,bf:.3},
  {t:.75,...g,py:.86,ppitch:.45,sx:.75,hx:.35,bx:.1,by:-.65,bz:.35,bf:.3,fx:.10},
  {t:1.15,...g,py:.88,ppitch:1.05,sx:.45,hx:.25,bx:.45,by:-.35,bz:.50,bf:.4,fx:.12,fk:.3},
  {t:1.34,...g,py:.92,ppitch:1.25,sx:.45,hx:.2,bx:.5,by:-.1,bz:.5,bf:.3,air:.3,fx:.10},
  {t:1.62,...g,py:1,ppitch:.2,sx:.75,hx:.3,bx:.6,by:.2,bz:.4,bf:.2,air:1,fx:.12,fz:.55,fy:.45,fk:.6},
  {t:1.90,...g,py:1,ppitch:-.10,sx:.12,hx:-.1,bx:.72,by:.42,bz:.10,bf:.1,air:1,fx:.10,fz:.72,fy:.42,fk:.5},
  {t:2.50,...g,py:1,ppitch:-.22,sx:-.12,hx:-.35,bx:.70,by:.55,bz:.05,bf:.1,air:1,fx:.10,fz:.72,fy:.42,fk:.5},
  {t:2.78,...g,py:1,ppitch:-1.05,sx:.25,hx:.25,bx:.75,by:.45,bz:.1,bf:.1,air:1,fx:.10,fz:.62,fy:.50,fk:.4},
  {t:2.95,...g,py:1,ppitch:-1.62,sx:.22,hx:.45,bx:.8,by:.0,bz:-.10,bf:.1,air:1,fx:.14,fz:.55,fy:.62,fk:.4},
  {t:3.12,...g,py:1,ppitch:-1.55,sx:.05,hx:.15,bx:.75,by:-.1,bz:-.14,bf:.1,air:1,fx:.16,fz:.35,fy:.30,fk:.4},
  {t:3.45,...LIE,py:1,laz:.10,lay:.06},{t:5.2,...LIE,py:1}]),
 // [time, forward, pelvis height] of the victim's hips; before 1.15 they follow their own feet
 path:[[0,1.45,null],[.6,1.35,null],[1.15,1.05,1.08],[1.34,.95,1.16],[1.62,.62,1.62],[1.90,.30,1.98],[2.50,.24,2.02],[2.78,.92,1.35],[2.95,1.45,.24],[3.05,1.48,.36],[3.20,1.52,.18],[3.45,1.52,.15],[5.2,1.52,.15]]};
M.pin=clip([{t:0,py:.50,ppitch:.55,sx:.55,sy:0,hy:0,pyaw:0,hx:-.5,laz:-.34,raz:-.40,fp:1.1,ray:.06,lay:.06,fx:.10,bx:.10,by:-.62,bz:.66,bf:.1,fk:.3},{t:.5,py:.47,ppitch:.62,sx:.62,sy:0,hy:0,pyaw:0,hx:-.4,laz:-.34,raz:-.40,fp:1.1,ray:.06,lay:.06,fx:.10,bx:.10,by:-.66,bz:.62,bf:.1,fk:.3},{t:1,py:.50,ppitch:.55,sx:.55,sy:0,hy:0,pyaw:0,hx:-.5,laz:-.34,raz:-.40,fp:1.1,ray:.06,lay:.06,fx:.10,bx:.10,by:-.62,bz:.66,bf:.1,fk:.3}],{loop:true});
// ---------- counters, pins and boss signature attacks
const lean={pyaw:0,sy:0,hy:0};
M.counter=clip([{t:0},{t:.09,...lean,py:.93,sx:-.15,raz:.12,ray:.45,rap:.4,rak:.1,by:-.3,bz:.4,law:.4},{t:.20,...lean,py:.97,sx:-.40,hx:.1,raz:.60,ray:.88,rap:.4,rak:0,laz:0,by:-.3,bz:.15,bx:.4,law:.4},{t:.34,...lean,py:.96,sx:-.34,raz:.55,ray:.80,rap:.4,rak:0,laz:0,by:-.3,bz:.2,bx:.4,law:.4},{t:.62}]);
M.hop=clip([{t:0,...lean,py:.80,sx:.4,by:-.6,bz:-.3},{t:.14,...lean,py:1.0,air:1,sx:.2,bx:.5,by:.2,bz:.1,fy:.28,fz:.12,fk:.4},{t:.48,...lean,py:1.0,air:1,sx:.3,bx:.5,by:.1,bz:.2,fy:.34,fz:.16,fk:.4},{t:.62,...lean,py:.80,sx:.45,bx:.3,by:-.5,bz:.2},{t:.85}]);
M.kickout=clip([{t:0,...LIE},{t:.10,...LIE,py:.30,sx:.75,hx:.4,bx:.4,by:.1,bz:.75,bf:.6,fy:.40,fz:.30,fk:.6},{t:.26,...LIE,py:.24,sx:.45,bx:.6,by:.2,bz:.6,bf:.5,fy:.50,fz:.10,fk:.6},{t:.6,...LIE}]);
M.thrownOff=clip([{t:0,py:.55,...lean,ppitch:.5,sx:.5,bx:.4,by:.2,bz:.5},{t:.18,py:.72,...lean,ppitch:-.4,air:.5,sx:-.2,hx:-.3,bx:.6,by:.3,bz:.3,fz:.3,fy:.1},{t:.42,...LIE,py:.20,ppitch:-1.1,sx:.4,fz:.3,fy:.2,fk:.5},{t:.85,py:.55,...lean,ppitch:.2,sx:.5,by:-.7,bz:.3,laz:.25,raz:-.35,rap:.9},{t:1.15}]);
// Gutter Jack: grab a steel chair, load it over the shoulder, swing it flat across half the ring
const two={bf:1,...lean};
M.chairWind=clip([{t:0,...two},{t:.16,...two,py:.70,sx:.95,ppitch:.3,hx:-.4,rx:.10,ry:-.75,rz:.35,lx:.2,ly:-.6,lz:.3,fk:.5,fx:.14},{t:.42,...two,py:.94,sx:-.05,sy:-.85,pyaw:-.45,hy:.8,rx:.46,ry:.42,rz:-.05,lx:-.42,ly:.28,lz:.42,laz:.2,raz:-.2,rap:.4,fx:.10},{t:.95,...two,py:.90,sx:.0,sy:-1.0,pyaw:-.55,hy:.95,rx:.50,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,laz:.2,raz:-.2,rap:.4,fx:.10}]);
M.chairSwing=clip([{t:0,...two,py:.90,sy:-1.0,pyaw:-.55,hy:.95,rx:.50,ry:.46,rz:-.12,lx:-.48,ly:.32,lz:.36,laz:.2,raz:-.2,fx:.10},{t:.09,...two,py:.86,sx:.2,sy:.1,pyaw:.1,rx:.0,ry:.12,rz:.92,lx:-.12,ly:.08,lz:.88,laz:.34,raz:-.1,fx:.12,pz:.12},{t:.19,...two,py:.85,sx:.28,sy:1.0,pyaw:.6,hy:-.6,rx:-.42,ry:.05,rz:.72,lx:.36,ly:.05,lz:.62,laz:.36,rap:.7,fx:.12,pz:.16},{t:.42,...two,py:.86,sx:.3,sy:1.1,pyaw:.6,hy:-.6,rx:-.48,ry:-.05,rz:.62,lx:.4,ly:-.05,lz:.52,laz:.36,rap:.7,fx:.12,pz:.16},{t:.85,...lean}]);
// Titan Maul: crouch, leap, and land with both feet
M.quakeUp=clip([{t:0,...lean},{t:.40,...lean,py:.70,sx:.65,ppitch:.15,hx:-.5,bx:.3,by:-.5,bz:-.45,bf:1,fx:.18,fk:.6},{t:.74,...lean,py:.66,sx:.7,ppitch:.15,hx:-.5,bx:.3,by:-.45,bz:-.5,bf:1,fx:.18,fk:.6},{t:.84,...lean,py:1.0,sx:-.2,hx:-.2,bx:.35,by:.85,bz:.05,bf:1,air:.9,fx:.10,fk:.3},{t:1.05,...lean,py:1.0,sx:-.05,bx:.35,by:.85,bz:.1,bf:1,air:1,fx:.12,fy:.26,fz:.10,fk:.6}]);
M.quakeLand=clip([{t:0,...lean,py:.98,sx:0,bx:.35,by:.8,bz:.1,bf:1,fx:.16,fk:.5},{t:.08,...lean,py:.60,sx:.75,ppitch:.2,hx:-.6,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.40,...lean,py:.62,sx:.7,ppitch:.2,hx:-.5,bx:.45,by:-.55,bz:.3,bf:1,fx:.26,fk:.8},{t:.85,...lean}]);
// The Phantom folds into the dark, then swings from behind
M.fold=clip([{t:0,...lean},{t:.22,...lean,py:.82,sx:.8,hx:.4,bx:-.30,by:-.05,bz:.35,bf:.5,fx:.04},{t:.5,...lean,py:.80,sx:.85,hx:.4,bx:-.30,by:-.05,bz:.35,bf:.5,fx:.04}]);
M.spread=clip([{t:0,py:.99,...lean,sx:-.14,hx:.18,bx:.80,by:-.20,bz:.12,bf:.1,fx:.05},{t:.9,py:.975,...lean,sx:-.20,hx:.10,bx:.84,by:-.10,bz:.10,bf:.1,fx:.05},{t:1.8,py:.99,...lean,sx:-.14,hx:.18,bx:.80,by:-.20,bz:.12,bf:.1,fx:.05}],{loop:true});
// waiting on the apron for a tag, one hand over the top rope
M.apron=clip([{t:0,py:.97,...lean,sx:.12,rx:.12,ry:.10,rz:.75,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06},{t:.6,py:.95,...lean,sx:.18,hy:.15,rx:.12,ry:.18,rz:.78,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06},{t:1.2,py:.97,...lean,sx:.12,rx:.12,ry:.10,rz:.75,rf:.2,lx:.16,ly:-.45,lz:.35,lf:.8,fx:.06}],{loop:true});
// ---------- entrance poses
// Gutter Jack rolls his shoulders and knocks his fists together
M.swagger=clip([{t:0,...lean,py:.95,sx:.16,sy:.22,proll:.05,bx:.40,by:-.55,bz:.34,bf:1,fx:.16,laz:.08,raz:-.06},{t:.55,...lean,py:.94,sx:.18,sy:-.22,proll:-.05,bx:.40,by:-.52,bz:.36,bf:1,fx:.16,laz:.08,raz:-.06},{t:1.0,...lean,py:.95,sx:.10,bx:.34,by:.02,bz:.56,bf:1,fx:.16,laz:.08,raz:-.06},{t:1.14,...lean,py:.94,sx:.14,bx:-.12,by:.0,bz:.62,bf:1,fx:.16,laz:.08,raz:-.06},{t:1.34,...lean,py:.95,sx:.10,bx:.30,by:.02,bz:.58,bf:1,fx:.16,laz:.08,raz:-.06},{t:1.48,...lean,py:.94,sx:.14,bx:-.12,by:.0,bz:.62,bf:1,fx:.16,laz:.08,raz:-.06},{t:2.1,...lean,py:.95,sx:.16,sy:.22,proll:.05,bx:.40,by:-.55,bz:.34,bf:1,fx:.16,laz:.08,raz:-.06}],{loop:true});
// Titan Maul spreads his arms and stares down the camera
M.looming=clip([{t:0,...lean,py:.97,sx:.02,hx:.10,bx:.72,by:-.30,bz:.22,bf:.8,fx:.24},{t:1.1,...lean,py:.955,sx:-.10,hx:.14,bx:.82,by:-.14,bz:.20,bf:.5,fx:.24},{t:2.2,...lean,py:.97,sx:.02,hx:.10,bx:.72,by:-.30,bz:.22,bf:.8,fx:.24}],{loop:true});
// Gold Rush rolls one shoulder, then a slow double flex
M.proud=clip([{t:0,...lean,py:.98,sx:-.04,hx:-.06,bx:.42,by:.30,bz:.12,bf:1,be:-.9,bw:.8,fx:.14},{t:.8,...lean,py:.965,sx:.08,sy:.14,hx:0,hy:.25,bx:.34,by:.37,bz:.12,bf:1,be:-.9,bw:.95,fx:.14},{t:1.6,...lean,py:.98,sx:-.06,sy:-.18,hy:-.2,bx:.40,by:-.62,bz:.10,bf:1,fx:.14},{t:2.1,...lean,py:.97,sx:-.02,sy:.10,bx:.38,by:-.60,bz:.16,bf:1,fx:.14},{t:2.8,...lean,py:.98,sx:-.04,hx:-.06,bx:.42,by:.30,bz:.12,bf:1,be:-.9,bw:.8,fx:.14}],{loop:true});
