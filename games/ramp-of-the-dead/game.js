'use strict';
{
const $=i=>document.getElementById(i), T=THREE, R=Math.random, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- tuning ---------- */
let SPAWN=-60;
const HALF=4.2, SPEED=6, RANGE=-36, MAXZ=260, MAXS=80, MAXB=420, MAXP=360, SHOOTERS=34;
const WEAPONS=[0x5fe6ff,0xffd23d,0xff7a2e,0xff4fa0,0xffffff];
const BOSSES=['The Undertow','Grave Digger Gus','Mortis Maximus','Big Rot','El Podrido','Coffin Drop Carl'];

/* ---------- save ---------- */
const KEY='ramp-of-the-dead-v1';
let save={level:1,coins:0,squad:0,power:0,rate:0,mute:false};
const native=window.RampNative; // present only inside the iPhone app
const load=d=>{for(const k in save)if(d&&typeof d[k]===typeof save[k])save[k]=d[k]};
try{load(JSON.parse(native?native.getItem(KEY):localStorage.getItem(KEY)))}catch{}
const store=()=>{try{const s=JSON.stringify(save);native?native.setItem(KEY,s):localStorage.setItem(KEY,s)}catch{}};
window.claude?.hot?.snapshot?.(()=>save);

/* ---------- scene ---------- */
const gl=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
gl.setPixelRatio(Math.min(devicePixelRatio||1,2));
const scene=new T.Scene(), HAZE=0x7c2424;
scene.background=new T.Color(HAZE); scene.fog=new T.Fog(HAZE,30,74);
const cam=new T.PerspectiveCamera(60,1,.1,140);
function size(){
  const w=innerWidth,h=innerHeight; gl.setSize(w,h,false); cam.aspect=w/h;
  cam.fov=clamp(2*Math.atan(5.1/17/cam.aspect)*180/Math.PI,46,82);
  cam.updateProjectionMatrix();
}
addEventListener('resize',size); size();
scene.add(new T.HemisphereLight(0xfff0dc,0x6a3040,.95));
const sun=new T.DirectionalLight(0xffffff,.75); sun.position.set(-6,14,9); scene.add(sun);

/* Merge simple coloured shapes into one mesh: [geometry,colour,x,y,z,sx,sy,sz,rx,rz] */
function build(parts){
  const pos=[],nor=[],col=[],m=new T.Matrix4(),q=new T.Quaternion(),c=new T.Color();
  for(const [g,k,x,y,z,sx=1,sy=1,sz=1,rx=0,rz=0] of parts){
    const n=g.index?g.toNonIndexed():g.clone();
    m.compose(new T.Vector3(x,y,z),q.setFromEuler(new T.Euler(rx,0,rz)),new T.Vector3(sx,sy,sz)); n.applyMatrix4(m);
    pos.push(...n.attributes.position.array); nor.push(...n.attributes.normal.array); c.set(k);
    for(let i=0;i<n.attributes.position.count;i++)col.push(c.r,c.g,c.b);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));
  return g;
}
const ball=new T.SphereGeometry(1,10,8), tube=new T.CylinderGeometry(1,.85,1,8), box=new T.BoxGeometry(1,1,1), hi=new T.SphereGeometry(1,20,14);
const lam=new T.MeshLambertMaterial({vertexColors:true});
// three r128 cannot share one material between tinted and untinted instanced meshes
const lamTint=new T.MeshLambertMaterial({vertexColors:true});
const dummy=new T.Object3D(), tint=new T.Color();
function inst(geo,mat,max,colour){
  const m=new T.InstancedMesh(geo,mat,max); m.frustumCulled=false;
  if(colour){for(let i=0;i<max;i++)m.setColorAt(i,tint.set(0xffffff))}
  m.count=0; scene.add(m); return m; // count must stay at max until the colours are allocated

}
const put=(m,i,x,y,z,s=1,rx=0,ry=0,rz=0)=>{dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.setScalar(s);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)};
const done=(m,n)=>{m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true};

/* Luchador, seen from behind, facing -z */
const heroBody=build([
  [ball,0xe9a876,0,.82,0,.23,.27,.17],[ball,0x12b5b0,0,.58,0,.21,.15,.17],[box,0xffc21a,0,.64,.01,.42,.06,.34],
  [ball,0x12b5b0,0,1.23,0,.19,.21,.19],[box,0xffc21a,0,1.3,.13,.06,.26,.14],[box,0xffffff,0,1.24,-.17,.24,.07,.05],
  [box,0xffc21a,0,.8,.2,.4,.5,.05,.16],[box,0xf0332b,0,.8,.232,.13,.42,.05,.16],
  [tube,0xe9a876,-.25,.9,-.12,.075,.34,.075,1.1],[tube,0xe9a876,.25,.9,-.12,.075,.34,.075,1.1],
  [tube,0x2b2b33,.2,1,-.35,.1,.75,.1,Math.PI/2],[tube,0xffc21a,.2,1,-.7,.13,.1,.13,Math.PI/2]]);
const heroLeg=build([[tube,0x12b5b0,0,-.16,0,.095,.34,.095],[tube,0xffffff,0,-.38,0,.09,.18,.1],[box,0xffffff,0,-.46,-.05,.16,.09,.26]]);
/* Undead wrestler, facing +z */
const zomBody=build([
  [ball,0x9dbb74,0,.84,0,.27,.29,.18],[ball,0xb8323c,0,.57,0,.23,.16,.18],[box,0x7a1a22,0,.8,.15,.09,.24,.07,.1,.5],
  [ball,0x9dbb74,0,1.24,.06,.17,.2,.18],[ball,0x2e2a22,0,1.34,.01,.175,.13,.175],[ball,0xffee66,-.07,1.27,.22,.035,.035,.03],[ball,0xffee66,.07,1.27,.22,.035,.035,.03],[box,0x3a0d10,0,1.14,.21,.13,.07,.05],
  [tube,0x9dbb74,-.27,1,.26,.075,.56,.075,1.45],[tube,0x86a55f,.27,.94,.24,.075,.52,.075,1.75],[ball,0x86a55f,-.27,1.02,.55,.08,.07,.09],[ball,0x9dbb74,.27,.9,.5,.08,.07,.09]]);
const zomLeg=build([[tube,0x86a55f,0,-.14,0,.1,.32,.1],[tube,0x2b2b33,0,-.38,0,.1,.22,.1],[box,0x2b2b33,0,-.46,.05,.17,.09,.27]]);
const hB=inst(heroBody,lam,MAXS),hL=inst(heroLeg,lam,MAXS*2),zB=inst(zomBody,lamTint,MAXZ,1),zL=inst(zomLeg,lam,MAXZ*2);
const disc=new T.CircleGeometry(.36,12); disc.rotateX(-Math.PI/2);
const shade=inst(disc,new T.MeshBasicMaterial({color:0x1d0a0d,transparent:true,opacity:.34,depthWrite:false}),MAXZ+MAXS);
const drop=new T.SphereGeometry(1,8,6); drop.scale(.075,.075,.46);
const bMat=new T.MeshBasicMaterial({color:0xffffff}), gMat=new T.MeshBasicMaterial({color:WEAPONS[0],transparent:true,opacity:.62,depthWrite:false});
const bCore=inst(drop,bMat,MAXB), halo=drop.clone(); halo.scale(2.3,2.3,1.35); const bGlow=inst(halo,gMat,MAXB);
const pMesh=inst(new T.BoxGeometry(.16,.16,.16),new T.MeshBasicMaterial(),MAXP,1);

/* ---------- arena ---------- */
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
const floorTex=canvasTex(512,512,(g,w,h)=>{
  g.fillStyle='#8b8690';g.fillRect(0,0,w,h);
  for(let i=0;i<1500;i++){g.fillStyle=`rgba(${R()<.5?'255,255,255':'0,0,0'},${R()*.07})`;g.fillRect(R()*w,R()*h,R()*50,1.5)}
  g.strokeStyle='#5c5661';g.lineWidth=5;for(let i=0;i<=2;i++){g.strokeRect(i*w/2,0,w/2,h/2);g.strokeRect(i*w/2,h/2,w/2,h/2)}
  g.fillStyle='#5c5661';for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(const[a,b]of[[18,18],[238,18],[18,238],[238,238]]){g.beginPath();g.arc(x*256+a,y*256+b,5,0,7);g.fill()}
});
floorTex.wrapS=floorTex.wrapT=T.RepeatWrapping; floorTex.repeat.set(1,11);
const floor=new T.Mesh(new T.PlaneGeometry(HALF*2+1,99),new T.MeshLambertMaterial({map:floorTex,color:0x9c96a6})); floor.rotation.x=-Math.PI/2; floor.position.z=-37; scene.add(floor);
const ledTex=canvasTex(64,128,(g,w,h)=>{g.fillStyle='#d9201f';g.fillRect(0,0,w,h);g.fillStyle='#ffc21a';g.beginPath();g.moveTo(0,70);g.lineTo(32,30);g.lineTo(64,70);g.lineTo(64,110);g.lineTo(32,70);g.lineTo(0,110);g.fill()});
ledTex.wrapT=T.RepeatWrapping; ledTex.repeat.set(1,50);
for(const s of[-1,1]){
  const e=new T.Mesh(new T.PlaneGeometry(.55,99),new T.MeshBasicMaterial({map:ledTex})); e.rotation.x=-Math.PI/2; e.position.set(s*(HALF+.75),.16,-37); scene.add(e);
  const w=new T.Mesh(new T.BoxGeometry(.6,3,99),new T.MeshLambertMaterial({color:0x2a1519})); w.position.set(s*(HALF+.75),-1.36,-37); scene.add(w);
}
/* crowd: two identical tiles that leapfrog */
const crowdGeo=build([[ball,0xffffff,0,.35,0,.34,.5,.28],[ball,0xe0a07c,0,1,0,.2,.23,.2]]), TILE=60, crowds=[];
{const spots=[];for(const s of[-1,1])for(let row=0;row<9;row++)for(let z=0;z<TILE;z+=1.35)if(R()<.86)spots.push([s*(6.6+row*1.25+R()*.4),-3+row*.42,-z-R()*.7,R()]);
 for(let k=0;k<2;k++){const m=new T.InstancedMesh(crowdGeo,lamTint,spots.length);m.frustumCulled=false;
  spots.forEach(([x,y,z,r],i)=>{put(m,i,x,y,z,1.05,0,-Math.sign(x)*.5);m.setColorAt(i,tint.setHSL([0,.03,.12,.5,.95][i%5],.45,.22+r*.25))});scene.add(m);crowds.push(m)}}
const phones=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0xfff2c9,size:.28,transparent:true,opacity:.9}));
{const p=[];for(let i=0;i<150;i++){const s=R()<.5?-1:1,r=R()*10;p.push(s*(7+r),-1.4+r*.34,-R()*TILE)}phones.geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));phones.frustumCulled=false;scene.add(phones)}
/* light towers with beams */
const towers=[];{const cone=new T.CylinderGeometry(.25,2.6,17,14,1,true);cone.translate(0,-8.5,0);
 for(let i=0;i<8;i++){const s=i%2?1:-1,g=new T.Group(),post=new T.Mesh(new T.BoxGeometry(.5,14,.5),new T.MeshLambertMaterial({color:0x2a1519}));post.position.y=2;
  const lamp=new T.Mesh(new T.BoxGeometry(1.7,.9,.5),new T.MeshBasicMaterial({color:0xfff0c0}));lamp.position.y=9;
  const beam=new T.Mesh(cone,new T.MeshBasicMaterial({color:i%4<2?0xffc88a:0xff7a6a,transparent:true,opacity:.055,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));beam.position.y=9;beam.rotation.z=-s*.75;
  g.add(post,lamp,beam);g.position.set(s*9.5,0,-i*10);g.beam=beam;scene.add(g);towers.push(g)}}

/* ---------- labelled props ---------- */
function label(w,h,pw=256,ph=128){
  const c=document.createElement('canvas');c.width=pw;c.height=ph;const t=new T.CanvasTexture(c);t.minFilter=T.LinearFilter;
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}));
  m.say=(txt,bg)=>{if(m.txt===txt+bg)return;m.txt=txt+bg;const g=c.getContext('2d');g.clearRect(0,0,pw,ph);if(bg){g.fillStyle=bg;g.fillRect(0,0,pw,ph);g.strokeStyle='#ffffffcc';g.lineWidth=8;g.strokeRect(4,4,pw-8,ph-8)}
    let f=ph*.7;g.font=`${f}px "Lilita One",Impact,sans-serif`;const tw=g.measureText(txt).width;if(tw>pw*.86)g.font=`${f*pw*.86/tw}px "Lilita One",Impact,sans-serif`;
    g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=ph*.14;g.strokeStyle='#1d0a0d';g.strokeText(txt,pw/2,ph*.54);g.fillStyle='#fff';g.fillText(txt,pw/2,ph*.54);t.needsUpdate=true};
  return m;
}
const BLUE='#1f7df2e6',RED='#e0302ce6',GOLD='#f2a900f2';
const gateText=g=>g.mul?'x'+g.mul:(g.v>=0?'+':'')+Math.round(g.v);
const postGeo=new T.CylinderGeometry(.1,.1,2.3,8),postMat=new T.MeshLambertMaterial({color:0xf5f0ea});
function addGate(x,w,v,mul=0,small=false){
  const g=new T.Group(),h=small?.95:1.75,m=label(w,h,small?160:256,small?90:120);m.position.y=h/2+(small?.1:.45);g.add(m);
  if(!small)for(const s of[-1,1]){const p=new T.Mesh(postGeo,postMat);p.position.set(s*w/2,1.15,0);g.add(p)}
  g.position.set(x,0,SPAWN);scene.add(g);const o={kind:'gate',g,m,x,w,v,mul,small,base:Math.max(4,Math.abs(v))};
  m.say(gateText(o),small?GOLD:v<0?RED:BLUE);items.push(o);return o;
}
const barrelGeo=build([[new T.CylinderGeometry(.78,.78,1.7,18),0xb5652d,0,.85,0],[new T.CylinderGeometry(.82,.82,.14,18),0x3b3138,0,.35,0],[new T.CylinderGeometry(.82,.82,.14,18),0x3b3138,0,1.35,0],[new T.CylinderGeometry(.68,.68,.06,18),0x5e2f14,0,1.7,0]]);
function addBarrel(x,hp,reward){
  const g=new T.Group(),b=new T.Mesh(barrelGeo,lam),m=label(1.7,.85),r=label(1.9,.8);m.position.set(0,.9,.86);r.position.set(0,2.3,0);g.add(b,m,r);
  r.say(reward.gun?'GUNS UP':'+'+reward.men,reward.gun?'#c2267ae6':GOLD);m.say(''+Math.ceil(hp));g.position.set(x,0,SPAWN);scene.add(g);items.push({kind:'barrel',g,m,b,x,w:1.7,hp,reward});
}
function makeBoss(L,hp){
  const skin=[0x8fae6a,0x8c93a8,0xb58a6a,0x9a7fa3][L%4],suit=[0xb8323c,0x2f6fd0,0xe08a00,0x208c62][L%4],g=new T.Group(),limb=(geo,x,y)=>{const m=new T.Mesh(geo,lam);m.position.set(x,y,0);g.add(m);return m};
  limb(build([[hi,skin,0,2.75,0,1.05,.85,.62],[hi,skin,0,2,.05,.78,.7,.55],[hi,suit,0,1.5,0,.74,.42,.55],[box,0xffc21a,0,1.75,.12,1.5,.24,1],[hi,0xffe27a,0,1.76,.62,.32,.27,.1],
    [box,suit,-.42,2.65,.03,.22,1.5,1.22],[box,suit,.42,2.65,.03,.22,1.5,1.22],[hi,skin,0,3.75,.18,.44,.5,.45],[hi,suit,0,3.88,.1,.47,.43,.47],[hi,0xffee66,-.17,3.82,.55,.1,.07,.06],[hi,0xffee66,.17,3.82,.55,.1,.07,.06],[box,0x2a0a0c,0,3.52,.6,.34,.15,.08],[box,0xffffff,-.08,3.56,.64,.06,.09,.04],[box,0xffffff,.09,3.5,.64,.06,.09,.04]]),0,0);
  const ag=build([[hi,skin,0,0,0,.46,.42,.42],[tube,skin,0,-.55,.05,.33,.9,.33],[tube,skin,0,-1.25,.2,.3,.8,.3,-.35],[tube,suit,0,-1.35,.25,.34,.3,.34,-.35],[hi,skin,0,-1.75,.36,.36,.34,.36]]),lg=build([[tube,skin,0,-.35,0,.4,.8,.4],[tube,0x241a20,0,-1,0,.38,.7,.38],[box,0x241a20,0,-1.33,.14,.66,.26,.95]]);
  const o={g,hp,max:hp,z:SPAWN,x:0,t:0,hit:0,L:limb(lg,-.42,1.42),R:limb(lg,.42,1.42),A:limb(ag,-1.18,3.05),B:limb(ag,1.18,3.05),name:BOSSES[(L-1)%BOSSES.length]};
  g.scale.setScalar(1.35);g.position.z=SPAWN;scene.add(g);return o;
}

/* ---------- sound ---------- */
let ac;const snd=(f,f2,d,v=.1,type='square')=>{if(save.mute||!ac||ac.state!=='running')return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)};
let buzzed=0;const buzz=()=>{if(native&&clock-buzzed>.12){buzzed=clock;native.haptic()}};
const wake=()=>{try{native?.activateAudio();ac=ac||new(window.AudioContext||webkitAudioContext)();if(ac.state!=='running')ac.resume().catch(()=>{})}catch{}};

/* ---------- game state ---------- */
let phase='title',paused=false,items=[],zoms=[],shots=[],bits=[],plan=[],boss=null,n=5,px=0,tx=0,dist=0,total=1,gun=0,cool=0,clock=0,shake=0,kills=0,flash=0,endT=0,popT=0;
const seats=[];for(let i=0;i<MAXS;i++){const r=.33*Math.sqrt(i+.3),a=i*2.39996;seats.push([r*Math.cos(a),r*Math.sin(a),R()*6])}
const shown=()=>Math.min(MAXS,Math.max(0,n)),radius=()=>.33*Math.sqrt(shown())+.15;
const power=()=>(1+save.power*.12)*Math.pow(1.35,gun),rate=()=>3.2*(1+save.rate*.07);
const nominal=L=>1+.11*(L-1);

function clear(){for(const i of items)drops(i);items=[];zoms=[];shots=[];bits=[];if(boss){scene.remove(boss.g);boss.g.traverse(o=>o.geometry?.dispose());boss=null}}
function drops(i){scene.remove(i.g);if(i.m){i.g.traverse(o=>{if(o.say){o.material.map.dispose();o.material.dispose();o.geometry.dispose()}})}}

function horde(count,hp,x0=-HALF+.3,x1=HALF-.3){
  const cols=Math.max(2,Math.floor((x1-x0)/.62));
  for(let i=0;i<count&&zoms.length<MAXZ;i++){const big=i%23===17;zoms.push({x:x0+(i%cols+.5+(R()-.5)*.7)*(x1-x0)/cols,z:SPAWN-Math.floor(i/cols)*.72-R()*.4,hp:big?hp*6:hp,s:big?1.75:.95+R()*.2,v:1.7+R()*1.1,p:R()*6,c:R(),bite:big?4:1,dead:0})}
}
function plot(L){
  plan=[];let d=0,E=5+save.squad,P=nominal(L);const base=E,rounds=4+Math.min(4,L>>1);E=5+Math.min(save.squad,L-1);
  for(let i=0;i<rounds;i++){
    const e=E,flip=R()<.5?-1:1,w=HALF-.1,good=Math.max(4,Math.round(e*.5));
    if(i%3===2){ // side lane of small signs against a guarded barrel
      const each=Math.max(1,Math.round(e*.045));
      for(let k=0;k<16;k++)plan.push([d+k*1.25,()=>addGate(-flip*(HALF-.75),1.45,each,0,true)]);
      plan.push([d+2,()=>addBarrel(flip*1.9,e*3.2*P*1.5,{gun:1})]);
      plan.push([d+16,()=>horde(Math.min(110,10+e*.6),Math.max(1,P*1.2),flip>0?-.8:-HALF+.3,flip>0?HALF-.3:.8)]);
      E=e*1.55;d+=33;
    }else{
      const r=R(),bad=r<.55?-Math.max(4,Math.round(e*.35)):r<.8?Math.max(1,Math.round(e*.15)):0;
      plan.push([d,()=>{const a=addGate(flip*HALF/2,w,good),b=addGate(-flip*HALF/2,w,bad||2,bad?0:1.5);a.pair=b;b.pair=a}]);
      const c=Math.min(150,Math.round(12+e*.8+L));
      plan.push([d+24,()=>horde(c,Math.max(1,e*P*(4+Math.min(3,L*.25))/c))]);
      if(i%3===1)plan.push([d+22,()=>addBarrel((R()-.5)*4,e*3.2*P*.9,{men:Math.max(5,Math.round(e*.4))})]);
      E=e*1.6;d+=i%3===1?34:28;
    }
  }
  plan.push([d+12,()=>{boss=makeBoss(L,Math.round(E*3.2*P*1.35*10));snd(90,40,.9,.25,'sawtooth')}]);
  total=d+12;plan.sort((a,b)=>a[0]-b[0]);return base;
}
function start(){
  clear();buzzed=0;n=plot(save.level);px=tx=gun=kills=cool=endT=0;gMat.color.set(WEAPONS[0]);dist=26; // open with the first gate already in range
  phase='run';paused=false;
  $('ui').hidden=true;$('num').hidden=false;$('pause').hidden=false;$('pause').textContent='Pause';hud();
}
function finish(win){
  phase=win?'win':'lose';endT=win?1.5:.9;$('pause').hidden=true;$('boss').hidden=true;
  const earn=Math.round(win?40+save.level*15+Math.min(n,400)*.15:8+kills*.12);save.coins+=earn;
  $('ttl').textContent=win?'Ramp cleared':'Overrun';
  $('msg').textContent=win?`${n} still standing. +${earn} coins.`:`${kills} zombies dropped. +${earn} coins. Spend them, then go again.`;
  if(win){save.level++;[523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,f,.25,.12,'triangle'),i*110))}else snd(300,50,.8,.2,'sawtooth');
  store();
}
const UPS=[['squad','Squad','+1 starter',k=>5+k],['power','Power','+12% damage',k=>100+k*12+'%'],['rate','Speed','+7% fire rate',k=>100+k*7+'%']];
const cost=k=>Math.round(40*Math.pow(1.22,save[k]));
function shop(){
  $('ups').innerHTML=UPS.map(([k,t,s,f])=>`<button data-k="${k}" ${save.coins<cost(k)?'disabled':''}>${t} ${f(save[k])}<small>${s}</small><b>${cost(k)} coins</b></button>`).join('');
  $('go').textContent=phase==='lose'?'Try again':phase==='win'?'Next level':save.level>1?'Play level '+save.level:'Start';hud();
}
function hud(){$('lv').textContent='Level '+save.level;$('coins').textContent=save.coins+' coins';$('snd').textContent=save.mute?'Sound off':'Sound on'}
const v3=new T.Vector3();
function screen(x,y,z){v3.set(x,y,z).project(cam);return[(v3.x+1)/2*innerWidth,(1-v3.y)/2*innerHeight]}
function pop(txt,col){const e=document.createElement('div'),[a,b]=screen(px,2,0);e.className='pop';e.textContent=txt;e.style.cssText=`left:${clamp(a,70,innerWidth-70)}px;top:${b-30}px;color:${col}`;document.body.append(e);setTimeout(()=>e.remove(),950)}
function burst(x,y,z,c,k,f=4){for(let i=0;i<k&&bits.length<MAXP;i++)bits.push({x,y,z,vx:(R()-.5)*f,vy:R()*f,vz:(R()-.5)*f,t:.35+R()*.35,c})}
function lose(k){k=Math.min(n,k);n-=k;if(k)buzz();for(let i=0;i<Math.min(k,5);i++)burst(px+(R()-.5)*radius(),.8,(R()-.5)*radius(),0x12b5b0,4);if(k)snd(220,110,.09,.06);if(n<=0&&phase==='run'){n=0;finish(false)}}
function kill(z){z.dead=.0001;z.vy=2.5+R()*3;z.vz=-3-R()*5;kills++;burst(z.x,.9,z.z,R()<.5?0x9dbb74:0xb8323c,3);if(clock-popT>.05){popT=clock;snd(170+R()*80,60,.08,.045)}}

/* ---------- simulation ---------- */
function step(dt){
  clock+=dt;flash=Math.max(0,flash-dt);shake=Math.max(0,shake-dt*2);
  const run=phase==='run',adv=(run||phase==='title')?SPEED*dt:0,r=radius(),lim=Math.max(.6,HALF-r*.75);
  if(run){
    dist+=adv;tx=clamp(tx,-lim,lim);px+=(tx-px)*Math.min(1,dt*13);
    while(plan.length&&plan[0][0]<=dist){const[at,make]=plan.shift();SPAWN=-60+dist-at;make()}SPAWN=-60;
    // fire
    cool-=dt;if(cool<=0){cool+=1/rate();const k=Math.min(shown(),SHOOTERS),d=n*power()/k;
      for(let i=0;i<k&&shots.length<MAXB;i++){const s=seats[shown()<=SHOOTERS?i:Math.floor(R()*shown())];shots.push({x:px+s[0]+.1,z:s[1]-.8-R()*.6,d,share:1/(k*rate())})}snd(700+gun*90,240,.05,.022)}
  }
  // zombies bucketed by x for quick bullet tests
  const cells=[];
  for(const z of zoms){
    if(z.dead){z.dead+=dt;z.vy-=16*dt;z.y=Math.max(0,(z.y||0)+z.vy*dt);z.z+=z.vz*dt;continue}
    z.z+=(run?adv:0)+z.v*dt*(phase==='lose'?.6:phase==='win'?0:1);
    if(run&&z.z>-17)z.x+=clamp(px-z.x,-1,1)*dt*(z.z>-7?3.6:1.3);
    const dx=z.x-px,rr=r+.3*z.s;
    if(run&&z.z>-rr&&dx*dx+z.z*z.z<rr*rr){kill(z);lose(z.bite);shake=Math.min(.5,shake+.06);continue}
    if(z.z>RANGE-1)(cells[Math.floor((z.x+6)/.6)]||=[]).push(z);
  }
  for(const c of cells)c&&c.sort((a,b)=>b.z-a.z);
  for(const s of shots){
    const z0=s.z,z1=s.z-=42*dt;if(s.z<RANGE)s.d=0;
    for(const i of items){if(i.small||i.gone||s.d<=0)continue;const iz=i.g.position.z;if(iz>z0+.3||iz<z1-.3||Math.abs(s.x-i.x)>i.w/2)continue;
      if(i.kind==='barrel'){const h=i.hp;i.hp-=s.d;s.d-=h;i.punch=.1;if(R()<.3)burst(s.x,1,iz+.8,0xffc21a,1,3);if(i.hp<=0){i.gone=1;burst(i.x,1,iz,0xb5652d,26,9);shake=.35;snd(140,35,.35,.2,'sawtooth');
          if(i.reward.gun){gun=Math.min(gun+1,WEAPONS.length-1);gMat.color.set(WEAPONS[gun]);pop('Guns up!','#ff8fd0')}else{n+=i.reward.men;pop('+'+i.reward.men,'#ffc21a')}flash=.3}}
      else if(!i.mul){i.v=Math.min(i.v+i.base*.3*s.share,i.base*3);i.punch=.07;s.d=0}
      else s.d=0}
    if(s.d>0&&boss&&boss.hp>0&&boss.z<=z0+1&&boss.z>=z1-.6&&Math.abs(s.x-boss.x)<1.75){boss.hp-=s.d;s.d=0;boss.hit=.07;if(R()<.35)burst(s.x,1+R()*3,boss.z+1,WEAPONS[gun],1,4)}
    if(s.d>0){const c=Math.floor((s.x+6)/.6);out:for(let k=c-1;k<=c+1;k++)if(cells[k])for(const z of cells[k]){if(z.dead||z.z>z0+.35||z.z<z1-.35||Math.abs(z.x-s.x)>.36*z.s)continue;const h=z.hp;z.hp-=s.d;s.d-=h;z.hit=.08;if(z.hp<=0)kill(z);if(s.d<=.001)break out}}
  }
  shots=shots.filter(s=>s.d>.001);zoms=zoms.filter(z=>z.z<7&&z.dead<.65);
  for(const i of items){
    const g=i.g;g.position.z+=adv;const z=g.position.z;i.punch=Math.max(0,(i.punch||0)-dt);
    if(i.kind==='gate'){if(!i.small)i.m.say(gateText(i),i.v<0?RED:BLUE);i.m.scale.setScalar(i.punch?1.05:1)}else{i.m.say(''+Math.max(0,Math.ceil(i.hp)));i.b.scale.setScalar(i.punch?1.07:1)}
    if(run&&!i.gone&&z>-.2){
      if(i.kind==='barrel'){if(z>-r-.6&&z<r&&Math.abs(px-i.x)<r+.8){i.gone=1;burst(i.x,1,z,0xb5652d,20,8);shake=.6;lose(Math.max(3,Math.ceil(n*.35)));pop('Crash!','#ff6a5e')}}
      else{const hit=i.small?Math.abs(px-i.x)<i.w/2+r*.7:(px>=0)===(i.x>0);
        if(hit&&z<1){i.gone=1;if(i.pair)i.pair.gone=1;const a=n,v=Math.round(i.v);if(i.mul)n=Math.ceil(n*i.mul);else if(v<0)lose(-v);else n+=v;
          if(phase==='run'){if(!i.small){buzz();pop(gateText(i),v<0?'#ff6a5e':'#7fd0ff')}if(n>a){snd(i.small?880:520,i.small?1300:1050,.14,.08,'triangle');flash=.2}else snd(200,90,.25,.12,'sawtooth')}}}
    }
    if(z>8)i.gone=1;
  }
  items=items.filter(i=>{if(i.gone)drops(i);return !i.gone});
  if(boss){
    const b=boss;b.t+=dt;b.hit=Math.max(0,b.hit-dt);
    if(b.hp<=0){b.fall=(b.fall||0)+dt;b.g.rotation.x=-Math.min(1.5,b.fall*b.fall*3.4);if(run){burst(b.x,2,b.z,0xffc21a,90,14);shake=1;snd(120,25,1,.3,'sawtooth');for(const z of zoms)if(!z.dead)kill(z);finish(true)}}
    else if(run){
      const near=-r-1.6;b.z=Math.min(near,b.z+(b.z<-30?SPEED*1.6:2.3)*dt);b.x+=clamp(px-b.x,-1,1)*dt*.9;
      if(b.z>=near-.25){b.smash=(b.smash||0)+dt;if(b.smash>.75){b.smash=0;shake=.7;snd(90,30,.3,.25,'sawtooth');lose(2+Math.ceil(n*.16))}}else b.smash=0;
      b.call=(b.call??2)-dt;if(b.call<0&&b.z>-31){b.call=3;horde(6+Math.min(16,save.level*2),nominal(save.level)*Math.max(1,n*.03))}
    }
  }
  for(const p of bits){p.t-=dt;p.vy-=13*dt;p.x+=p.vx*dt;p.y=Math.max(.05,p.y+p.vy*dt);p.z+=p.vz*dt+adv*.4}
  bits=bits.filter(p=>p.t>0);
  if(phase==='win'&&R()<dt*30)burst((R()-.5)*8,4+R()*4,-R()*12,[0xffc21a,0x12b5b0,0xf0332b,0xffffff][R()*4|0],4,5);
  if(endT>0&&(endT-=dt)<=0){$('ui').hidden=false;$('num').hidden=true;shop()}
}

/* ---------- drawing ---------- */
const camAt=new T.Vector3();let scroll=0;
function draw(dt){
  const t=clock,moving=(phase==='run'||phase==='title')&&!paused;if(moving)scroll+=SPEED*dt;
  floorTex.offset.y=(scroll/9)%1;ledTex.offset.y=(scroll/1.98)%1;
  crowds.forEach((m,k)=>{m.position.z=((scroll+k*TILE)%(TILE*2))-TILE+12;m.position.y=Math.abs(Math.sin(t*5+k))*.16});
  phones.position.z=scroll%TILE*.4;phones.material.opacity=.65+.35*Math.sin(t*9);
  towers.forEach((g,i)=>{g.position.z=((scroll+i*10)%80)-68;g.beam.rotation.x=Math.sin(t*.9+i)*.35});
  let s=0;const m=shown();
  for(let i=0;i<m;i++){const[a,b,p]=seats[i],x=px+a,ph=t*13+p,joy=phase==='win'?Math.abs(Math.sin(t*7+p))*.6:0,y=moving?Math.abs(Math.sin(ph))*.07:joy,l=moving?Math.sin(ph)*.75:0;
    put(hB,i,x,y,b,.8,-.07);put(hL,i*2,x-.09,y+.4,b,.8,l);put(hL,i*2+1,x+.09,y+.4,b,.8,-l);put(shade,s++,x,.03,b,.9)}
  done(hB,m);done(hL,m*2);
  zoms.forEach((z,i)=>{const ph=t*7+z.p,l=z.dead?.8:Math.sin(ph)*.6,y=z.y||0,lean=z.dead?-Math.min(1.5,z.dead*6):.08;
    put(zB,i,z.x,y,z.z,z.s,lean,0,z.dead?0:Math.sin(ph)*.09);zB.setColorAt(i,z.hit>0?tint.setRGB(2.2,2.2,2.2):tint.setHSL(.07+z.c*.22,.35,.72+z.c*.2));z.hit-=dt;
    put(zL,i*2,z.x-.11*z.s,y+.47*z.s,z.z,z.s,l);put(zL,i*2+1,z.x+.11*z.s,y+.47*z.s,z.z,z.s,-l);if(!z.dead)put(shade,s++,z.x,.03,z.z,z.s)});
  done(zB,zoms.length);done(zL,zoms.length*2);done(shade,s);
  shots.forEach((b,i)=>{put(bCore,i,b.x,.85,b.z);bGlow.setMatrixAt(i,dummy.matrix)});done(bCore,shots.length);done(bGlow,shots.length);
  bits.forEach((p,i)=>{put(pMesh,i,p.x,p.y,p.z,.4+p.t*1.6,p.t*9,p.t*7);pMesh.setColorAt(i,tint.set(p.c))});done(pMesh,bits.length);
  if(boss){const b=boss,w=Math.sin(b.t*4.5),k=b.smash>0?-2.3*Math.sin(Math.min(1,b.smash/.75)*Math.PI):0;b.g.position.set(b.x,Math.abs(w)*.12,b.z);b.g.rotation.z=w*.05;b.g.scale.setScalar(b.hit?1.39:1.35);b.L.rotation.x=w*.55;b.R.rotation.x=-w*.55;b.A.rotation.x=-w*.5+k;b.B.rotation.x=w*.5+k}
  const sh=shake*shake*.7;cam.position.set(px*.22+(R()-.5)*sh,12.6+(R()-.5)*sh,10.2);cam.lookAt(camAt.set(px*.16,0,-6.4));
  gl.render(scene,cam);
  $('fill').style.width=clamp(dist/total*100,0,100)+'%';
  if(phase==='run'){const e=$('num'),[a,b]=screen(px,0,radius()+.15);e.textContent=n;e.style.transform=`translate(${a}px,${b}px) translateX(-50%) scale(${1+flash})`;
    $('boss').hidden=!boss;if(boss){$('boss').firstChild.textContent=`${boss.name}  ${Math.max(0,Math.ceil(boss.hp))}`;$('boss').querySelector('i').style.width=clamp(boss.hp/boss.max*100,0,100)+'%'}}
}
let last=0;
function frame(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!paused)for(let k=dt;k>0;k-=1/60)step(Math.min(k,1/60));draw(paused?0:dt);requestAnimationFrame(frame)}

/* ---------- input ---------- */
let grab=null;const c=$('c'),keys={};
c.addEventListener('pointerdown',e=>{wake();grab={x:e.clientX,t:tx};try{c.setPointerCapture(e.pointerId)}catch{}});
c.addEventListener('pointermove',e=>{if(grab&&phase==='run'&&!paused)tx=clamp(grab.t+(e.clientX-grab.x)/Math.min(innerWidth,520)*11,-HALF,HALF)});
for(const k of['pointerup','pointercancel'])c.addEventListener(k,()=>grab=null);
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(/^Arrow/.test(e.key))e.preventDefault();if((e.key==='p'||e.key==='Escape')&&phase==='run')hold(!paused)});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
setInterval(()=>{const d=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0);if(d&&!paused)tx=clamp(tx+d*.17,-HALF,HALF)},16);
function hold(p){paused=p;$('pause').textContent=p?'Resume':'Pause'}
$('pause').onclick=()=>hold(!paused);
addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='run')hold(true)});
$('snd').onclick=()=>{save.mute=!save.mute;wake();store();hud()};
$('go').onclick=()=>{wake();start()};
$('ups').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k&&save.coins>=cost(k)){save.coins-=cost(k);save[k]++;store();snd(600,1200,.15,.1,'triangle');shop()}};

/* ---------- boot: the title screen shows a live horde ---------- */
function boot(d){load(d);n=14;shop();horde(110,1);for(const z of zoms){z.z+=52;z.v=0}for(const z of zoms)if(z.z>-5)z.z-=9;document.fonts?.load('40px "Lilita One"').then(()=>{for(const i of items)if(i.m)i.m.txt=''}).catch(()=>{});requestAnimationFrame(frame)}
// Test hook: lets the balance check drive the simulation without waiting for real time.
window.rampGame={step,start,save,get s(){return{phase,n,px,zoms,items,boss,dist,total,gun,kills}},steer(x){tx=x}};
const hot=window.claude?.hot;hot?.ready?hot.ready(boot):boot(hot?.data);
}
