'use strict';
/* Every character and gun in Ramp of the Dead. Edit this file to redesign them; game.js does not need to change.
   Read CHARACTERS.md first. Each part is one simple shape:
     [shape, colour, x, y, z, width, height, depth, tilt, roll]
   Shapes: ball, hi (smoother ball), tube, box, cone. Colours: 0xRRGGBB. Tilt and roll are in radians. */
window.CHARACTERS=(()=>{
const PI=Math.PI,P=PI/2;
/* ---------- the squad: seen from behind, facing -z, feet at y=0, about 1.7 tall ---------- */
const SK=0xe8a06c,TE=0x0fc2bd,YE=0xffc21a,RE=0xf0332b,WH=0xffffff,DK=0x23232c;
const heroBody=[ // luchador from behind, facing -z
  ['ball',SK,0,.82,0,.27,.27,.19],['ball',SK,-.24,.98,0,.13,.13,.13],['ball',SK,.24,.98,0,.13,.13,.13],['ball',TE,0,.56,0,.22,.16,.18],['box',YE,0,.65,.0,.45,.08,.37],['ball',WH,0,.65,.18,.09,.07,.05],
  ['ball',TE,0,1.3,0,.25,.26,.25],['box',YE,0,1.4,.12,.07,.32,.26],['cone',YE,0,1.6,.02,.05,.2,.16],['ball',WH,0,1.28,-.17,.19,.12,.1],['ball',RE,-.2,1.32,.1,.07,.1,.1],['ball',RE,.2,1.32,.1,.07,.1,.1],
  ['tube',SK,-.29,.88,-.14,.085,.34,.085,1.15],['tube',SK,.29,.88,-.14,.085,.34,.085,1.15],['ball',WH,-.28,.8,-.3,.09,.09,.09],['ball',WH,.28,.8,-.3,.09,.09,.09]];
// hangs down from its own top edge
const heroCape=[['box',YE,0,-.3,0,.48,.6,.04],['box',RE,0,-.3,.025,.15,.52,.03],['box',RE,0,-.58,.01,.48,.06,.045]];
// pivots at the hip, y=0
const heroLeg=[['tube',TE,0,-.15,0,.11,.34,.11],['tube',WH,0,-.37,0,.105,.2,.12],['box',WH,0,-.46,-.05,.18,.1,.28]];
/* ---------- guns: barrel points to -z. Same order as WEAPONS in game.js ---------- */
const guns=[
  [['tube',DK,0,0,-.3,.09,.7,.09,P],['tube',TE,0,0,-.62,.12,.12,.12,P],['box',WH,0,.1,-.15,.06,.08,.3]],
  [['tube',DK,-.07,0,-.3,.075,.75,.075,P],['tube',DK,.07,0,-.3,.075,.75,.075,P],['box',0x9a5427,0,-.03,.05,.16,.14,.34]],
  [['tube',0x6b6f7d,0,0,-.42,.05,.9,.05,P],['tube',0x9ea3b2,-.08,.05,-.42,.045,.9,.045,P],['tube',0x9ea3b2,.08,.05,-.42,.045,.9,.045,P],['tube',0x9ea3b2,0,-.09,-.42,.045,.9,.045,P],['tube',DK,0,0,-.05,.17,.3,.17,P]],
  [['tube',0xd9201f,0,0,-.05,.14,.4,.14,P],['tube',DK,0,0,-.45,.07,.5,.07,P],['tube',YE,0,0,-.72,.11,.1,.11,P]],
  [['tube',0x5a3fa8,0,0,-.2,.09,.6,.09,P],['ball',0xc9a8ff,0,0,-.62,.15,.15,.15],['tube',0xc9a8ff,0,0,-.3,.15,.05,.15,P],['tube',0xc9a8ff,0,0,-.42,.14,.05,.14,P]],
  [['tube',0x4d6b3c,0,.04,-.2,.15,1.05,.15,P],['tube',DK,0,.04,-.7,.18,.1,.18,P],['cone',RE,0,.04,-.82,.12,.24,.12,-P]],
  [['box',WH,0,0,-.25,.14,.17,.75],['box',0x2fe07a,0,.05,-.3,.17,.05,.6],['tube',DK,0,0,-.68,.07,.2,.07,P]]];
/* ---------- zombies: facing +z, towards the player ---------- */
const ZG=0xa3c76e,ZD=0x84a853,HA=0x2b2420,EY=0xfff25a,GO=0x7a1420;
const zombieA=[ // undead wrestler facing +z, reaching
  ['ball',ZG,0,.84,0,.29,.29,.2],['ball',0xc2303c,0,.56,0,.24,.17,.2],['box',GO,.06,.86,.17,.16,.05,.06],['box',GO,.06,.76,.17,.14,.05,.06],['box',GO,.06,.96,.16,.15,.05,.06],['box',0xc2303c,-.17,.92,.02,.09,.4,.38],
  ['ball',ZG,0,1.27,.06,.23,.25,.22],['ball',HA,0,1.38,-.01,.235,.17,.21],['ball',EY,-.09,1.31,.25,.05,.05,.04],['ball',EY,.09,1.31,.25,.05,.05,.04],['box',0x32090d,0,1.15,.25,.18,.09,.06],['box',WH,-.04,1.17,.285,.035,.05,.02],['box',WH,.05,1.13,.285,.035,.05,.02],
  ['tube',ZG,-.31,1,.28,.085,.6,.085,1.45],['tube',ZD,.31,.95,.26,.085,.56,.085,1.75],['ball',ZD,-.31,1.03,.6,.1,.08,.11],['ball',ZG,.31,.9,.55,.1,.08,.11]];
const zombieB=[ // mohawk, vest, lurching arm
  ['ball',ZG,0,.84,0,.28,.3,.2],['ball',0x2d4fae,0,.56,0,.25,.18,.21],['box',0x35303a,-.17,.88,.02,.2,.46,.42],['box',0x35303a,.17,.88,.02,.2,.46,.42],['box',YE,0,.66,.16,.2,.09,.08],
  ['ball',ZG,0,1.27,.06,.22,.25,.22],['box',0xff4fa0,0,1.52,-.02,.06,.2,.34],['ball',EY,-.09,1.31,.25,.055,.055,.04],['ball',0xff5a3a,.09,1.31,.25,.04,.04,.04],['box',0x32090d,0,1.14,.25,.2,.11,.06],['box',WH,0,1.18,.285,.12,.03,.02],
  ['tube',ZG,-.33,.8,.06,.09,.56,.09,.4],['tube',ZG,.31,1.05,.28,.085,.6,.085,1.3],['ball',ZD,-.33,.56,.16,.1,.1,.1],['ball',ZD,.31,1.14,.58,.1,.08,.11]];
const zombieLeg=[['tube',ZD,0,-.14,0,.115,.32,.115],['tube',DK,0,-.37,0,.12,.22,.12],['box',DK,0,-.46,.05,.19,.1,.29]];
/* ---------- bosses: four looks, used in turn. Facing +z, about 4.5 tall ---------- */
const bossSkins=[0x9cc06a,0x9aa2ba,0xc79468,0xa988b8],bossSuits=[0xc4242f,0x2f6fd0,0xe88a00,0x18996a];
function boss(look){
  const v=look%4,skin=bossSkins[v],suit=bossSuits[v];
  const hat=[[['cone',WH,-.42,4.25,.1,.13,.6,.13,0,.6],['cone',WH,.42,4.25,.1,.13,.6,.13,0,-.6]],[['box',DK,0,4.28,.1,1.15,.08,1.15],['tube',DK,0,4.6,.1,.42,.6,.42],['box',suit,0,4.38,.1,.88,.12,.88]],[...[0,1,2,3,4].map(i=>['cone',YE,0,4.4-Math.abs(i-1.5)*.08,.45-i*.22,.09,.55,.14])],[['tube',YE,0,4.2,.1,.46,.3,.46],...[0,1,2,3,4,5].map(i=>['cone',YE,Math.sin(i*1.05)*.42,4.45,.1+Math.cos(i*1.05)*.42,.1,.3,.1])]][v];
  const body=[['hi',skin,0,2.8,0,1.12,.88,.66],['hi',skin,-.42,2.95,.42,.5,.42,.3],['hi',skin,.42,2.95,.42,.5,.42,.3],['hi',skin,0,2.05,.05,.82,.74,.58],['hi',suit,0,1.5,0,.78,.45,.58],['box',DK,0,1.78,.1,1.6,.34,1.06],['hi',YE,0,1.8,.66,.42,.34,.1],['hi',suit,0,1.8,.74,.2,.18,.06],
    ['box',suit,-.5,2.6,.06,.2,1.55,1.3],['box',suit,.5,2.6,.06,.2,1.55,1.3],['box',GO,.2,2.3,.6,.5,.07,.1,0,.4],['box',GO,.2,2.12,.6,.45,.07,.1,0,.4],
    ['hi',skin,0,3.8,.18,.5,.54,.5],['hi',suit,0,3.95,.1,.53,.46,.52],['hi',EY,-.19,3.87,.6,.13,.1,.07],['hi',EY,.19,3.87,.6,.13,.1,.07],['box',0x2a0a0c,0,3.5,.62,.46,.22,.1],...[-.15,-.05,.06,.16].map((x,i)=>['cone',WH,x,3.5+(i%2?.06:-.06),.68,.045,.13,.045,i%2?PI:0]),...hat];
  const spikes=[0,1,2].map(i=>['cone',WH,(i-1)*.24,.46,0,.09,.34,.09,0,(1-i)*.4]);
  // arm pivots at the shoulder, leg at the hip, both at y=0
  const arm=[['hi',skin,0,0,0,.52,.48,.48],['hi',suit,0,.12,0,.55,.42,.52],...spikes,['tube',skin,0,-.55,.05,.37,.9,.37],['hi',skin,0,-.98,.1,.33,.3,.33],['tube',skin,0,-1.3,.22,.33,.75,.33,-.35],['tube',DK,0,-1.42,.27,.37,.32,.37,-.35],['hi',skin,0,-1.8,.38,.42,.4,.42]];
  const leg=[['tube',skin,0,-.35,0,.44,.8,.44],['tube',DK,0,-1,0,.42,.7,.42],['box',suit,0,-.72,.02,.9,.14,.9],['box',DK,0,-1.33,.14,.74,.28,1.05]];
  return{body,arm,leg};
}
return{heroBody,heroCape,heroLeg,guns,zombieA,zombieB,zombieLeg,boss};
})();
