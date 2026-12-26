'use strict';
{
const $=i=>document.getElementById(i), T=THREE, R=Math.random, PI=Math.PI, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), pick=a=>a[R()*a.length|0];

/* ================= tuning ================= */
const HALF=4.2, FAR=-70, MAXZ=280, MAXS=80, MAXB=520, MAXP=380, MAXG=150, SHOOTERS=30;
const speedAt=L=>Math.min(13,9.2+L*.3);          // how fast the ramp comes at you
const nominal=L=>1+.15*(L-1);                    // damage the level expects you to have bought
const toughness=L=>3.9+Math.min(3.2,L*.27);        // horde health per expected fighter
// d damage, rate shots a second, range, v bullet speed, n pellets, fan spread, k most muzzles drawn
const WEAPONS=[
  {id:'blaster',name:'Blaster',c:0x5fe6ff,d:1,rate:4.4,range:17,v:58,n:1,fan:.02,cost:0},
  {id:'shotgun',name:'Shotgun',c:0xffb12e,d:.95,rate:2.1,range:13,v:50,n:3,fan:.3,k:22,cost:150},
  {id:'minigun',name:'Minigun',c:0xfff06a,d:.5,rate:10.5,range:16,v:70,n:1,fan:.07,k:16,cost:300},
  {id:'flamer',name:'Flamer',c:0xff6a1f,d:.48,rate:8,range:12.5,v:32,n:1,fan:.24,k:18,pierce:1,cost:450},
  {id:'tesla',name:'Tesla',c:0xb58cff,d:1.35,rate:2.7,range:16,v:64,n:1,fan:.05,k:16,chain:3,cost:700},
  {id:'rocket',name:'Rockets',c:0xff4b4b,d:1.9,rate:1.5,range:19,v:34,n:1,fan:.1,k:9,blast:2,cost:1000},
  {id:'laser',name:'Laser',c:0x5dff9b,d:.95,rate:3.4,range:20,v:95,n:1,fan:0,k:14,pierce:1,cost:1500}];
const KINDS={ // hp, speed, size, bite, tint
  walker:{hp:1,v:5,s:1,bite:1,t:[1,1,1]}, runner:{hp:.55,v:9,s:.9,bite:1,t:[1.5,.62,.5]},
  brute:{hp:7,v:4.2,s:1.9,bite:6,t:[.8,.95,1.25]}, tank:{hp:3,v:4.6,s:1.12,bite:2,t:[.75,.8,.95]},
  thrower:{hp:1.6,v:3.4,s:1.1,bite:1,t:[1.15,.6,1.5]}, bomber:{hp:1.3,v:7,s:1.05,bite:5,t:[.7,1.7,.4]}};
const POWERS={shield:['Shield','#4fc3ff',6],rage:['Rage','#ff4b3a',6],freeze:['Freeze','#a8f0ff',5],bomb:['Bomb','#ffb12e',0],medic:['Medic','#5dff9b',0]};
const BOSSES=['The Undertow','Grave Digger Gus','Mortis Maximus','Big Rot','El Podrido','Coffin Drop Carl'];
const ARENAS=[ // haze, ramp tint, light strip, beams
  {name:'Main Event Arena',haze:0x3a0d18,ramp:0x8f879c,led:0xff3b2e,beam:0xff9a5a},
  {name:'Boiler Room',haze:0x3b1a08,ramp:0xa08876,led:0xffa21a,beam:0xffc36a},
  {name:'Graveyard Slam',haze:0x0b2a26,ramp:0x7f9a94,led:0x3dffb0,beam:0x7affd0},
  {name:'Steel Cage',haze:0x10203f,ramp:0x8794ad,led:0x3aa0ff,beam:0x9cc8ff}];

/* ================= save ================= */
const KEY='ramp-of-the-dead-v1';
let save={level:1,coins:0,squad:0,power:0,rate:0,mute:false,start:0,owned:1}; // owned is a bit mask of weapons
const native=window.RampNative; // present only inside the iPhone app
const load=d=>{for(const k in save)if(d&&typeof d[k]===typeof save[k])save[k]=d[k]};
try{load(JSON.parse(native?native.getItem(KEY):localStorage.getItem(KEY)))}catch{}
const store=()=>{try{const s=JSON.stringify(save);native?native.setItem(KEY,s):localStorage.setItem(KEY,s)}catch{}};
window.claude?.hot?.snapshot?.(()=>save);

/* ================= sound ================= */
let ac,out,mus,noise;
function wake(){
  try{
    native?.activateAudio();
    if(navigator.audioSession)navigator.audioSession.type='playback'; // play even with the iPhone silent switch on
    if(!ac){
      ac=new(window.AudioContext||window.webkitAudioContext)();
      const comp=ac.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=6;comp.connect(ac.destination);
      out=ac.createGain();out.gain.value=save.mute?0:1;out.connect(comp);mus=ac.createGain();mus.gain.value=.5;mus.connect(out);
      noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
    }
    if(ac.state!=='running')ac.resume().catch(()=>{});
  }catch{}
}
for(const e of['touchend','pointerup','click','keydown'])addEventListener(e,wake,{passive:true}); // iOS unlocks sound on release, not on press
const live=()=>ac&&ac.state==='running'&&!save.mute;
function tone(f,f2,d,v=.2,type='square',t=ac?.currentTime,bus=out){if(!live())return;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(bus);o.start(t);o.stop(t+d+.02)}
function hiss(f,f2,d,v=.3,type='lowpass',t=ac?.currentTime,bus=out){if(!live())return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(bus);s.start(t,R()*.5);s.stop(t+d+.02)}
const boom=(v=.7,d=.6)=>{hiss(1400,60,d,v);tone(130,28,d,v*.9,'sine')};
const cheer=(v=.3,d=2)=>{hiss(900,1500,d,v,'bandpass');hiss(1800,1100,d*.8,v*.5,'bandpass')};
const chime=()=>[523,784,1046].forEach((f,i)=>live()&&tone(f,f,.16,.17,'triangle',ac.currentTime+i*.055));
const SHOT=[()=>{tone(900,220,.07,.09);hiss(5000,900,.05,.08,'highpass')},()=>{hiss(2600,200,.18,.34);tone(200,50,.12,.2)},()=>{hiss(3800,900,.04,.15);tone(320,110,.04,.09)},()=>hiss(700,1300,.16,.16,'bandpass'),
  ()=>{tone(1900,180,.13,.09,'sawtooth');tone(70,60,.12,.12,'sawtooth')},()=>{hiss(500,2600,.28,.24,'bandpass');tone(180,60,.16,.18)},()=>tone(1500,420,.13,.11,'sawtooth')];
/* music: a stomping minor riff, denser when a boss is up */
let beatAt=0,beat=0;const RIFF=[0,0,12,0,3,0,5,3,0,0,12,0,7,6,5,3],ROOT=[41.2,41.2,49,36.7];
setInterval(()=>{
  if(!live()||document.hidden){beatAt=0;return}
  if(!beatAt||beatAt<ac.currentTime-.3)beatAt=ac.currentTime+.05;
  const hot=!!boss&&phase==='run',step=60/(hot?164:146)/4;mus.gain.value=paused?.12:phase==='run'?.55:.4;
  while(beatAt<ac.currentTime+.16){
    const b=beat%16,root=ROOT[(beat>>4)%4],t=beatAt;
    if(b%4===0||(hot&&b%4===3))tone(150,38,.16,.75,'sine',t,mus);
    if(b%8===4){hiss(3200,700,.16,.5,'bandpass',t,mus);tone(210,120,.09,.25,'triangle',t,mus)}
    if(b%2===0||hot)hiss(9000,7000,.035,b%4===2?.2:.1,'highpass',t,mus);
    if(phase!=='title'||b%2===0){const f=root*2*2**(RIFF[b]/12);tone(f,f,step*1.7,.2,'sawtooth',t,mus);tone(f/2,f/2,step*1.7,.3,'square',t,mus)}
    if(hot&&b%4===0){const f=root*8*2**([0,3,7,6][b/4]/12);tone(f,f*.99,step*3.4,.09,'sawtooth',t,mus);tone(f*1.5,f*1.49,step*3.4,.06,'sawtooth',t,mus)}
    beat++;beatAt+=step;
  }
},50);

/* ================= renderer ================= */
const gl=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
let quality=Math.min(devicePixelRatio||1,2);
const scene=new T.Scene();scene.background=new T.Color(0x3a0d18);scene.fog=new T.Fog(0x3a0d18,26,80);
const cam=new T.PerspectiveCamera(70,1,.1,160);
let baseFov=70;
function size(){const w=innerWidth,h=innerHeight;gl.setPixelRatio(quality);gl.setSize(w,h,false);cam.aspect=w/h;baseFov=clamp(2*Math.atan(4.9/13.4/cam.aspect)*180/PI,50,80)}
addEventListener('resize',size);size();
scene.add(new T.HemisphereLight(0xffe9d8,0x35203a,.72));
const key=new T.DirectionalLight(0xfff3df,.72);key.position.set(-5,12,9);scene.add(key);
const rim=new T.DirectionalLight(0x7fd8ff,.85);rim.position.set(5,7,-12);scene.add(rim);

/* merge simple coloured shapes: [geometry,colour,x,y,z,sx,sy,sz,rx,rz] */
function build(parts){
  const pos=[],nor=[],col=[],m=new T.Matrix4(),q=new T.Quaternion(),c=new T.Color();
  for(const [g,k,x,y,z,sx=1,sy=1,sz=1,rx=0,rz=0] of parts){
    const n=g.index?g.toNonIndexed():g.clone();
    m.compose(new T.Vector3(x,y,z),q.setFromEuler(new T.Euler(rx,0,rz)),new T.Vector3(sx,sy,sz));n.applyMatrix4(m);
    for(const v of n.attributes.position.array)pos.push(v);for(const v of n.attributes.normal.array)nor.push(v);c.set(k);
    for(let i=0;i<n.attributes.position.count;i++)col.push(c.r,c.g,c.b);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
  return g;
}
const ball=new T.SphereGeometry(1,12,9),hi=new T.SphereGeometry(1,24,16),tube=new T.CylinderGeometry(1,.86,1,10),box=new T.BoxGeometry(1,1,1),cone=new T.ConeGeometry(1,1,8);
const phong=()=>new T.MeshPhongMaterial({vertexColors:true,shininess:26,specular:0x17171c});
const solid=phong(),many=phong(),tinted=phong(); // three r128 cannot share a material between plain, instanced and tinted meshes
const dummy=new T.Object3D(),tint=new T.Color();
function inst(geo,mat,max,colour,order=0){
  const m=new T.InstancedMesh(geo,mat,max);m.frustumCulled=false;m.renderOrder=order;
  if(colour)for(let i=0;i<max;i++)m.setColorAt(i,tint.set(0xffffff));
  m.count=0;scene.add(m);return m; // count must stay at max until the colours are allocated
}
/* dark cartoon outline that shares the matrices of another instanced mesh */
const ink=(w)=>{const m=new T.MeshBasicMaterial({color:0x12060c,side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normal*${w.toFixed(3)};`)};return m};
const inkThin=ink(.028);
function outline(src){const m=new T.InstancedMesh(src.geometry,inkThin,1);m.instanceMatrix=src.instanceMatrix;m.frustumCulled=false;m.count=0;scene.add(m);src.ink=m;return src}
const put=(m,i,x,y,z,s=1,rx=0,ry=0,rz=0,sy=s,sz=s)=>{dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(s,sy,sz);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)};
const done=(m,n)=>{m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;if(m.ink)m.ink.count=n};

/* ---------- characters ---------- */
const SK=0xe8a06c,TE=0x0fc2bd,YE=0xffc21a,RE=0xf0332b,WH=0xffffff,DK=0x23232c;
const heroBody=outline(inst(build([ // luchador from behind, facing -z
  [ball,SK,0,.82,0,.27,.27,.19],[ball,SK,-.24,.98,0,.13,.13,.13],[ball,SK,.24,.98,0,.13,.13,.13],[ball,TE,0,.56,0,.22,.16,.18],[box,YE,0,.65,.0,.45,.08,.37],[ball,WH,0,.65,.18,.09,.07,.05],
  [ball,TE,0,1.3,0,.25,.26,.25],[box,YE,0,1.4,.12,.07,.32,.26],[cone,YE,0,1.6,.02,.05,.2,.16],[ball,WH,0,1.28,-.17,.19,.12,.1],[ball,RE,-.2,1.32,.1,.07,.1,.1],[ball,RE,.2,1.32,.1,.07,.1,.1],
  [tube,SK,-.29,.88,-.14,.085,.34,.085,1.15],[tube,SK,.29,.88,-.14,.085,.34,.085,1.15],[ball,WH,-.28,.8,-.3,.09,.09,.09],[ball,WH,.28,.8,-.3,.09,.09,.09]]),many,MAXS));
const heroCape=inst(build([[box,YE,0,-.3,0,.48,.6,.04],[box,RE,0,-.3,.025,.15,.52,.03],[box,RE,0,-.58,.01,.48,.06,.045]]),many,MAXS);
const heroLeg=inst(build([[tube,TE,0,-.15,0,.11,.34,.11],[tube,WH,0,-.37,0,.105,.2,.12],[box,WH,0,-.46,-.05,.18,.1,.28]]),many,MAXS*2);
const P=PI/2,GUNS=[
  [[tube,DK,0,0,-.3,.09,.7,.09,P],[tube,TE,0,0,-.62,.12,.12,.12,P],[box,WH,0,.1,-.15,.06,.08,.3]],
  [[tube,DK,-.07,0,-.3,.075,.75,.075,P],[tube,DK,.07,0,-.3,.075,.75,.075,P],[box,0x9a5427,0,-.03,.05,.16,.14,.34]],
  [[tube,0x6b6f7d,0,0,-.42,.05,.9,.05,P],[tube,0x9ea3b2,-.08,.05,-.42,.045,.9,.045,P],[tube,0x9ea3b2,.08,.05,-.42,.045,.9,.045,P],[tube,0x9ea3b2,0,-.09,-.42,.045,.9,.045,P],[tube,DK,0,0,-.05,.17,.3,.17,P]],
  [[tube,0xd9201f,0,0,-.05,.14,.4,.14,P],[tube,DK,0,0,-.45,.07,.5,.07,P],[tube,YE,0,0,-.72,.11,.1,.11,P]],
  [[tube,0x5a3fa8,0,0,-.2,.09,.6,.09,P],[ball,0xc9a8ff,0,0,-.62,.15,.15,.15],[tube,0xc9a8ff,0,0,-.3,.15,.05,.15,P],[tube,0xc9a8ff,0,0,-.42,.14,.05,.14,P]],
  [[tube,0x4d6b3c,0,.04,-.2,.15,1.05,.15,P],[tube,DK,0,.04,-.7,.18,.1,.18,P],[cone,RE,0,.04,-.82,.12,.24,.12,-P]],
  [[box,WH,0,0,-.25,.14,.17,.75],[box,0x2fe07a,0,.05,-.3,.17,.05,.6],[tube,DK,0,0,-.68,.07,.2,.07,P]]].map(build);
const heroGun=inst(GUNS[0],many,MAXS);
const ZG=0xa3c76e,ZD=0x84a853,HA=0x2b2420,EY=0xfff25a,GO=0x7a1420;
const zomA=outline(inst(build([ // undead wrestler facing +z, reaching
  [ball,ZG,0,.84,0,.29,.29,.2],[ball,0xc2303c,0,.56,0,.24,.17,.2],[box,GO,.06,.86,.17,.16,.05,.06],[box,GO,.06,.76,.17,.14,.05,.06],[box,GO,.06,.96,.16,.15,.05,.06],[box,0xc2303c,-.17,.92,.02,.09,.4,.38],
  [ball,ZG,0,1.27,.06,.23,.25,.22],[ball,HA,0,1.38,-.01,.235,.17,.21],[ball,EY,-.09,1.31,.25,.05,.05,.04],[ball,EY,.09,1.31,.25,.05,.05,.04],[box,0x32090d,0,1.15,.25,.18,.09,.06],[box,WH,-.04,1.17,.285,.035,.05,.02],[box,WH,.05,1.13,.285,.035,.05,.02],
  [tube,ZG,-.31,1,.28,.085,.6,.085,1.45],[tube,ZD,.31,.95,.26,.085,.56,.085,1.75],[ball,ZD,-.31,1.03,.6,.1,.08,.11],[ball,ZG,.31,.9,.55,.1,.08,.11]]),tinted,MAXZ,1));
const zomB=outline(inst(build([ // mohawk, vest, lurching arm
  [ball,ZG,0,.84,0,.28,.3,.2],[ball,0x2d4fae,0,.56,0,.25,.18,.21],[box,0x35303a,-.17,.88,.02,.2,.46,.42],[box,0x35303a,.17,.88,.02,.2,.46,.42],[box,YE,0,.66,.16,.2,.09,.08],
  [ball,ZG,0,1.27,.06,.22,.25,.22],[box,0xff4fa0,0,1.52,-.02,.06,.2,.34],[ball,EY,-.09,1.31,.25,.055,.055,.04],[ball,0xff5a3a,.09,1.31,.25,.04,.04,.04],[box,0x32090d,0,1.14,.25,.2,.11,.06],[box,WH,0,1.18,.285,.12,.03,.02],
  [tube,ZG,-.33,.8,.06,.09,.56,.09,.4],[tube,ZG,.31,1.05,.28,.085,.6,.085,1.3],[ball,ZD,-.33,.56,.16,.1,.1,.1],[ball,ZD,.31,1.14,.58,.1,.08,.11]]),tinted,MAXZ,1));
const zomLeg=inst(build([[tube,ZD,0,-.14,0,.115,.32,.115],[tube,DK,0,-.37,0,.12,.22,.12],[box,DK,0,-.46,.05,.19,.1,.29]]),many,MAXZ*2);
const disc=new T.CircleGeometry(.4,14);disc.rotateX(-PI/2);
const shade=inst(disc,new T.MeshBasicMaterial({color:0x0c0408,transparent:true,opacity:.42,depthWrite:false}),MAXZ+MAXS);

/* ---------- shots, sparks, glows ---------- */
const drop=new T.SphereGeometry(1,8,6);
const shotCore=inst(drop,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95}),MAXB);
const glowMat=()=>new T.MeshBasicMaterial({transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false});
const haloMat=glowMat(),shotHalo=inst(drop,haloMat,MAXB,0,2);
const chunk=inst(new T.BoxGeometry(.16,.16,.16),new T.MeshBasicMaterial(),MAXP,1);
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
const flareTex=canvasTex(128,128,(g)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.22,'#ffffffb8');r.addColorStop(.55,'#ffffff30');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,128,128)});
const flareMat=glowMat();flareMat.map=flareTex;flareMat.opacity=1;flareMat.fog=false;const flare=inst(new T.PlaneGeometry(1,1),flareMat,MAXG,1,3);
const ringTex=canvasTex(256,256,(g)=>{g.strokeStyle='#fff';g.lineWidth=20;g.shadowBlur=22;g.shadowColor='#fff';g.beginPath();g.arc(128,128,96,0,7);g.stroke()});
const ringMat=glowMat();ringMat.map=ringTex;ringMat.opacity=1;const ringGeo=new T.PlaneGeometry(1,1);ringGeo.rotateX(-P);const ring=inst(ringGeo,ringMat,24,1,2);
const boltMesh=inst(box,(()=>{const m=glowMat();m.color.set(0xd9c4ff);m.opacity=.95;return m})(),90,0,3);
const chairGeo=build([[box,0xc9ced8,0,0,0,.7,.08,.6],[box,0xc9ced8,0,.38,-.28,.7,.62,.08],[box,DK,-.3,-.25,.2,.06,.5,.06],[box,DK,.3,-.25,.2,.06,.5,.06],[box,DK,-.3,-.25,-.2,.06,.5,.06],[box,DK,.3,-.25,-.2,.06,.5,.06]]);
const chair=outline(inst(chairGeo,many,30));

/* ================= arena ================= */
const floorTex=canvasTex(512,512,(g,w,h)=>{
  g.fillStyle='#a39db0';g.fillRect(0,0,w,h);
  for(let i=0;i<2400;i++){g.fillStyle=`rgba(${R()<.5?'255,255,255':'0,0,0'},${R()*.08})`;g.fillRect(R()*w,R()*h,R()*70,1.5)}
  for(let x=0;x<2;x++)for(let y=0;y<2;y++){const a=x*256,b=y*256,l=g.createLinearGradient(a,b,a,b+256);l.addColorStop(0,'#ffffff22');l.addColorStop(.5,'#0000');l.addColorStop(1,'#00000038');g.fillStyle=l;g.fillRect(a,b,256,256);
    g.strokeStyle='#2c2633';g.lineWidth=6;g.strokeRect(a,b,256,256);g.strokeStyle='#ffffff30';g.lineWidth=2;g.strokeRect(a+6,b+6,244,244);
    for(const[p,q]of[[20,20],[236,20],[20,236],[236,236]]){g.fillStyle='#2c2633';g.beginPath();g.arc(a+p,b+q,6,0,7);g.fill();g.fillStyle='#ffffff70';g.beginPath();g.arc(a+p-1.5,b+q-2,2,0,7);g.fill()}}
  for(let i=0;i<7;i++){g.fillStyle=`rgba(96,10,22,${.1+R()*.2})`;const x=R()*w,y=R()*h;for(let k=0;k<9;k++){g.beginPath();g.arc(x+(R()-.5)*70,y+(R()-.5)*70,3+R()*13,0,7);g.fill()}}
});
floorTex.wrapS=floorTex.wrapT=T.RepeatWrapping;floorTex.repeat.set(1,11);
const floorMat=new T.MeshPhongMaterial({map:floorTex,shininess:30,specular:0x141016});
const floor=new T.Mesh(new T.PlaneGeometry(HALF*2+1,99,1,24),floorMat);floor.rotation.x=-P;floor.position.z=-37;scene.add(floor);
const ledTex=canvasTex(64,128,(g)=>{g.fillStyle='#555';g.fillRect(0,0,64,128);g.fillStyle='#fff';g.beginPath();g.moveTo(0,70);g.lineTo(32,30);g.lineTo(64,70);g.lineTo(64,110);g.lineTo(32,70);g.lineTo(0,110);g.fill()});
ledTex.wrapT=T.RepeatWrapping;ledTex.repeat.set(1,50);
const ledMat=new T.MeshBasicMaterial({map:ledTex}),spill=glowMat();spill.opacity=.32;spill.map=canvasTex(64,4,(g)=>{const l=g.createLinearGradient(0,0,64,0);l.addColorStop(0,'#000');l.addColorStop(.5,'#fff');l.addColorStop(1,'#000');g.fillStyle=l;g.fillRect(0,0,64,4)});
for(const s of[-1,1]){
  const e=new T.Mesh(new T.PlaneGeometry(.6,99),ledMat);e.rotation.x=-P;e.position.set(s*(HALF+.75),.2,-37);
  const g=new T.Mesh(new T.PlaneGeometry(3.4,99),spill);g.rotation.x=-P;g.position.set(s*(HALF+.6),.03,-37);g.renderOrder=1;
  const w=new T.Mesh(new T.BoxGeometry(.65,3,99),new T.MeshLambertMaterial({color:0x1b0c12}));w.position.set(s*(HALF+.75),-1.33,-37);scene.add(e,g,w);
}
/* crowd: two tiles that leapfrog */
const crowdMat=new T.MeshLambertMaterial({vertexColors:true}),TILE=60,crowds=[];
const fan=build([[ball,0xffffff,0,.35,0,.34,.5,.26],[ball,0xd89a74,0,1,0,.21,.24,.21],[tube,0xd89a74,-.33,.95,0,.07,.6,.07,0,.4],[tube,0xd89a74,.33,.95,0,.07,.6,.07,0,-.4]]);
{const spots=[];for(const s of[-1,1])for(let row=0;row<8;row++)for(let z=0;z<TILE;z+=1.45)if(R()<.84)spots.push([s*(6.8+row*1.35+R()*.4),-2.8+row*.5,-z-R()*.7,R()]);
 for(let k=0;k<2;k++){const m=new T.InstancedMesh(fan,crowdMat,spots.length);m.frustumCulled=false;
  spots.forEach(([x,y,z,r],i)=>{put(m,i,x,y,z,1.05,0,-Math.sign(x)*.5);m.setColorAt(i,tint.setHSL([0,.05,.55,.62,.93][i%5],.5,.13+r*.2))});scene.add(m);crowds.push(m)}}
const phoneMat=new T.PointsMaterial({color:0xfff2c9,size:.42,map:flareTex,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
const phones=new T.Points(new T.BufferGeometry(),phoneMat);
{const p=[];for(let i=0;i<260;i++){const s=R()<.5?-1:1,r=R()*10;p.push(s*(7+r),-1.2+r*.38,-R()*TILE*2+12)}phones.geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));phones.frustumCulled=false;scene.add(phones)}
/* light towers */
const towers=[],beamMat=glowMat();beamMat.opacity=.085;beamMat.side=T.DoubleSide;
{const c=new T.CylinderGeometry(.2,2.4,17,16,1,true);c.translate(0,-8.5,0);const post=build([[box,0x2a1a22,0,2,0,.35,14,.35],[box,0x2a1a22,.7,2,0,.35,14,.35]]);for(let y=-4;y<9;y+=1.2){}
 for(let i=0;i<8;i++){const s=i%2?1:-1,g=new T.Group(),lamp=new T.Mesh(new T.BoxGeometry(2,1,.5),new T.MeshBasicMaterial({color:0xfff6da,fog:false}));lamp.position.y=9;
  const beam=new T.Mesh(c,beamMat);beam.position.y=9;beam.rotation.z=-s*.8;g.add(new T.Mesh(post,solid),lamp,beam);g.position.x=s*11.5;g.beam=beam;scene.add(g);towers.push(g)}}
/* stage and big screen at the far end */
const screenC=document.createElement('canvas');screenC.width=1024;screenC.height=384;const screenT=new T.CanvasTexture(screenC);screenT.minFilter=T.LinearFilter;let screenSay='';
function titantron(a,b,bg='#c4161c'){if(screenSay===a+b+bg)return;screenSay=a+b+bg;const g=screenC.getContext('2d'),l=g.createRadialGradient(512,190,40,512,190,620);l.addColorStop(0,bg);l.addColorStop(1,'#12050a');g.fillStyle=l;g.fillRect(0,0,1024,384);
  g.fillStyle='#ffffff12';for(let i=-4;i<14;i++){g.beginPath();g.moveTo(i*90,384);g.lineTo(i*90+190,0);g.lineTo(i*90+225,0);g.lineTo(i*90+35,384);g.fill()}
  g.textAlign='center';g.lineJoin='round';const line=(t,y,s,c)=>{g.font=`${s}px "Lilita One",Impact`;const w=g.measureText(t).width;if(w>940)g.font=`${s*940/w}px "Lilita One",Impact`;g.lineWidth=20;g.strokeStyle='#12050a';g.strokeText(t,512,y);g.fillStyle=c;g.fillText(t,512,y)};
  line(a,b?205:240,150,'#fff');if(b)line(b,315,84,'#ffc21a');screenT.needsUpdate=true}
{const s=new T.Mesh(new T.PlaneGeometry(25,9.4),new T.MeshBasicMaterial({map:screenT,fog:false}));s.position.set(0,9.4,-72);
 const f=new T.Mesh(build([[box,0x241019,0,9.4,-73,27,11.4,1],[box,0x241019,-9.4,1,-72,7.5,7,2],[box,0x241019,9.4,1,-72,7.5,7,2]]),new T.MeshBasicMaterial({vertexColors:true,fog:false}));
 const m=new T.Mesh(new T.PlaneGeometry(11.4,4.6),new T.MeshBasicMaterial({color:0x0c0408,fog:false}));m.position.set(0,2.2,-71.8);scene.add(f,s,m)}
const signs=[];
function arena(L){const a=ARENAS[Math.floor((L-1)/3)%ARENAS.length];scene.background.set(a.haze);scene.fog.color.set(a.haze);floorMat.color.set(a.ramp).multiplyScalar(.72);ledMat.color.set(a.led);spill.color.set(a.led);beamMat.color.set(a.beam);rim.color.set(a.led).lerp(tint.set(0xffffff),.45);return a}

/* ================= labelled props ================= */
function label(w,h,pw=256,ph=128){
  const c=document.createElement('canvas');c.width=pw;c.height=ph;const t=new T.CanvasTexture(c);t.minFilter=T.LinearFilter;
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}));
  m.say=(txt,bg)=>{if(m.txt===txt+bg)return;m.txt=txt+bg;const g=c.getContext('2d');g.clearRect(0,0,pw,ph);
    if(bg){const l=g.createLinearGradient(0,0,0,ph);l.addColorStop(0,bg+'ff');l.addColorStop(1,bg+'a6');g.fillStyle=l;g.fillRect(0,0,pw,ph);g.fillStyle='#ffffff30';g.fillRect(0,0,pw,ph*.32);g.strokeStyle='#fff';g.lineWidth=ph*.07;g.strokeRect(4,4,pw-8,ph-8)}
    const f=ph*.7,F=s=>`${s}px "Lilita One",Impact,sans-serif`;g.font=F(f);const tw=g.measureText(txt).width;if(tw>pw*.86)g.font=F(f*pw*.86/tw);
    g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=ph*.15;g.strokeStyle='#14060a';g.strokeText(txt,pw/2,ph*.54);g.fillStyle='#fff';g.fillText(txt,pw/2,ph*.54);t.needsUpdate=true};
  return m;
}
const BLUE='#1f7df2',RED='#e0302c',GOLD='#f2a900';
const gateText=g=>g.mul?'x'+g.mul:(g.v>=0?'+':'')+Math.round(g.v);
const postGeo=build([[tube,WH,0,1.15,0,.11,2.4,.11],[ball,YE,0,2.4,0,.17,.17,.17]]);
function addGate(z,x,w,v,o={}){
  const g=new T.Group(),h=o.small?.95:1.75,m=label(w,h,o.small?160:256,o.small?90:120);m.position.y=h/2+(o.small?.1:.45);g.add(m);
  if(!o.small)for(const s of[-1,1]){const p=new T.Mesh(postGeo,solid);p.position.x=s*w/2;g.add(p)}
  g.position.set(x,0,z);scene.add(g);const i={kind:'gate',g,m,x,x0:x,w,v,base:Math.max(4,Math.abs(v)),...o};
  m.say(gateText(i),o.small?GOLD:v<0?RED:BLUE);items.push(i);return i;
}
const crateGeo=build([[box,0x8a4b22,0,.85,0,1.6,1.6,1.4],[box,0xffc21a,0,.85,0,1.68,.2,1.48],[box,0xffc21a,0,.12,0,1.68,.18,1.48],[box,0xffc21a,0,1.6,0,1.68,.18,1.48],[box,0x5e2f14,-.7,.85,.72,.18,1.5,.06],[box,0x5e2f14,.7,.85,.72,.18,1.5,.06]]);
const kegGeo=build([[new T.CylinderGeometry(.8,.8,1.7,20),0xc46a2c,0,.85,0],[new T.CylinderGeometry(.84,.84,.16,20),0x37303a,0,.35,0],[new T.CylinderGeometry(.84,.84,.16,20),0x37303a,0,1.35,0],[new T.CylinderGeometry(.7,.7,.06,20),0x5e2f14,0,1.7,0]]);
function addBarrel(z,x,hp,reward){
  const g=new T.Group(),gun=reward.gun,b=new T.Mesh(gun!==undefined?crateGeo:kegGeo,solid),m=label(1.6,.8),r=label(2,.72);m.position.set(0,.88,.9);r.position.set(0,2.95,0);g.add(b,m);
  if(gun!==undefined){const w=new T.Mesh(GUNS[gun],solid);w.scale.setScalar(1.9);w.position.y=2.15;g.add(w);g.spin=w;r.say(WEAPONS[gun].name,'#c2267a')}else{r.position.y=2.35;r.say('+'+reward.men,GOLD)}
  g.add(r);m.say(''+Math.ceil(hp));g.position.set(x,0,z);scene.add(g);items.push({kind:'barrel',g,m,b,x,w:1.7,hp,reward});
}
const orbMat={};for(const k in POWERS)orbMat[k]=new T.MeshPhongMaterial({color:POWERS[k][1],emissive:POWERS[k][1],emissiveIntensity:.35,transparent:true,opacity:.85,shininess:90});
function addOrb(z,x,type){const g=new T.Group(),b=new T.Mesh(hi,orbMat[type]),m=label(1.7,.62);b.scale.setScalar(.55);b.position.y=1;m.position.set(0,2,.1);m.say(POWERS[type][0],POWERS[type][1]);g.add(b,m);g.position.set(x,0,z);scene.add(g);items.push({kind:'orb',g,m,x,type,b,ph:R()*6})}
const rollerGeo=build([[new T.CylinderGeometry(.42,.42,3,14),0x9aa0ae,0,0,0,1,1,1,0,P],...Array.from({length:40},(_,i)=>{const a=i*2.4,x=-1.4+i*.0718;return[cone,0xf0332b,x,Math.cos(a)*.5,Math.sin(a)*.5,.1,.36,.1,a]})]);
function addRoller(z,x,move){const g=new T.Group(),b=new T.Mesh(rollerGeo,solid);b.position.y=.62;const warn=new T.Mesh(new T.PlaneGeometry(3.2,1.8),warnMat);warn.rotation.x=-P;warn.position.y=.04;g.add(b,warn);g.position.set(x,0,z);scene.add(g);items.push({kind:'roller',g,b,x,x0:x,w:3,move,ph:R()*6})}
const warnMat=glowMat();warnMat.color.set(0xff1a1a);warnMat.opacity=.4;
function makeBoss(L,hp){
  const v=(L-1)%4,skin=[0x9cc06a,0x9aa2ba,0xc79468,0xa988b8][v],suit=[0xc4242f,0x2f6fd0,0xe88a00,0x18996a][v],g=new T.Group(),limb=(geo,x,y)=>{const p=new T.Group(),m=new T.Mesh(geo,solid),o=new T.Mesh(geo,bossInk);p.add(m,o);p.position.set(x,y,0);g.add(p);return p};
  const hat=[[[cone,WH,-.42,4.25,.1,.13,.6,.13,0,.6],[cone,WH,.42,4.25,.1,.13,.6,.13,0,-.6]],[[box,DK,0,4.28,.1,1.15,.08,1.15],[tube,DK,0,4.6,.1,.42,.6,.42],[box,suit,0,4.38,.1,.88,.12,.88]],[...[0,1,2,3,4].map(i=>[cone,YE,0,4.4-Math.abs(i-1.5)*.08,.45-i*.22,.09,.55,.14])],[[tube,YE,0,4.2,.1,.46,.3,.46],...[0,1,2,3,4,5].map(i=>[cone,YE,Math.sin(i*1.05)*.42,4.45,.1+Math.cos(i*1.05)*.42,.1,.3,.1])]][v];
  limb(build([[hi,skin,0,2.8,0,1.12,.88,.66],[hi,skin,-.42,2.95,.42,.5,.42,.3],[hi,skin,.42,2.95,.42,.5,.42,.3],[hi,skin,0,2.05,.05,.82,.74,.58],[hi,suit,0,1.5,0,.78,.45,.58],[box,DK,0,1.78,.1,1.6,.34,1.06],[hi,YE,0,1.8,.66,.42,.34,.1],[hi,suit,0,1.8,.74,.2,.18,.06],
    [box,suit,-.5,2.6,.06,.2,1.55,1.3],[box,suit,.5,2.6,.06,.2,1.55,1.3],[box,GO,.2,2.3,.6,.5,.07,.1,0,.4],[box,GO,.2,2.12,.6,.45,.07,.1,0,.4],
    [hi,skin,0,3.8,.18,.5,.54,.5],[hi,suit,0,3.95,.1,.53,.46,.52],[hi,EY,-.19,3.87,.6,.13,.1,.07],[hi,EY,.19,3.87,.6,.13,.1,.07],[box,0x2a0a0c,0,3.5,.62,.46,.22,.1],...[-.15,-.05,.06,.16].map((x,i)=>[cone,WH,x,3.5+(i%2?.06:-.06),.68,.045,.13,.045,i%2?PI:0]),...hat]),0,0);
  const spikes=[0,1,2].map(i=>[cone,WH,(i-1)*.24,.46,0,.09,.34,.09,0,(1-i)*.4]),ag=build([[hi,skin,0,0,0,.52,.48,.48],[hi,suit,0,.12,0,.55,.42,.52],...spikes,[tube,skin,0,-.55,.05,.37,.9,.37],[hi,skin,0,-.98,.1,.33,.3,.33],[tube,skin,0,-1.3,.22,.33,.75,.33,-.35],[tube,DK,0,-1.42,.27,.37,.32,.37,-.35],[hi,skin,0,-1.8,.38,.42,.4,.42]]),lg=build([[tube,skin,0,-.35,0,.44,.8,.44],[tube,DK,0,-1,0,.42,.7,.42],[box,suit,0,-.72,.02,.9,.14,.9],[box,DK,0,-1.33,.14,.74,.28,1.05]]);
  const o={g,hp,max:hp,z:FAR,x:0,t:0,hit:0,next:1.6,L:limb(lg,-.45,1.42),R:limb(lg,.45,1.42),A:limb(ag,-1.3,3.1),B:limb(ag,1.3,3.1),name:BOSSES[(L-1)%BOSSES.length],size:1.45+Math.min(.5,L*.03)};
  g.position.z=FAR;scene.add(g);return o;
}
const bossInk=(()=>{const m=ink(.05);return m})();
const lane=new T.Mesh(new T.PlaneGeometry(1,1),warnMat.clone());lane.rotation.x=-P;lane.position.y=.05;lane.visible=false;lane.renderOrder=2;scene.add(lane);
const bubble=new T.Mesh(hi,(()=>{const m=glowMat();m.color.set(0x4fc3ff);m.opacity=.28;return m})());bubble.visible=false;bubble.renderOrder=4;scene.add(bubble);
const giant=new T.Group();{const b=new T.Mesh(heroBody.geometry,solid),c=new T.Mesh(heroCape.geometry,solid);c.position.set(0,1.1,.24);giant.add(b,c)}giant.visible=false;scene.add(giant);

/* ================= state ================= */
let phase='title',paused=false,items=[],zoms=[],shots=[],bits=[],glows=[],rings=[],bolts=[],chairs=[],plan=[],boss=null;
let SPEED=9,n=5,px=0,tx=0,runT=0,total=1,gun=0,gunLv=1,cool=0,clock=0,shake=0,kills=0,flash=0,endT=0,popT=0,meter=0,need=60,fin=0,slam=null,combo=0,comboT=0,best=0,white=0;
const buff={shield:0,rage:0,freeze:0};
const seats=[];for(let i=0;i<MAXS;i++){const r=.36*Math.sqrt(i+.3),a=i*2.39996;seats.push([r*Math.cos(a),r*Math.sin(a),R()*6])}
const shown=()=>Math.min(MAXS,Math.max(0,n)),radius=()=>.36*Math.sqrt(shown())+.15;
const power=()=>(1+save.power*.12)*Math.pow(1.22,gunLv-1)*(buff.rage>0?1.6:1),rate=()=>WEAPONS[gun].rate*(1+save.rate*.07)*(buff.rage>0?1.5:1);

function drops(i){scene.remove(i.g);i.g.traverse(o=>{if(o.say){o.material.map.dispose();o.material.dispose();o.geometry.dispose()}})}
function clear(){for(const i of items)drops(i);items=[];zoms=[];shots=[];bits=[];glows=[];rings=[];bolts=[];chairs=[];slam=null;fin=0;giant.visible=lane.visible=false;for(const k in buff)buff[k]=0;if(boss){scene.remove(boss.g);boss.g.traverse(o=>o.geometry?.dispose());boss=null}}
function setGun(i){gun=i;heroGun.geometry=GUNS[i];const f=WEAPONS[i].id==='flamer';haloMat.color.set(WEAPONS[i].c);haloMat.opacity=f?.16:.5;shotCore.material.color.set(f?0xffa030:0xffffff);shotCore.material.opacity=f?.42:.95}
function zombie(kind,x,z,hp){if(zoms.length>=MAXZ)return;const k=KINDS[kind];zoms.push({kind,k,x,z,hp:hp*k.hp,max:hp*k.hp,s:k.s*(.95+R()*.13),v:k.v*(.85+R()*.3),p:R()*6,c:.85+R()*.25,b:kind==='runner'||kind==='bomber'||R()<.4,cd:1+R()*2,dead:0,hit:0})}
function horde(z0,count,hp,L,x0=-HALF+.3,x1=HALF-.3){
  const cols=Math.max(2,Math.floor((x1-x0)/.66));
  for(let i=0;i<count;i++){const r=R(),kind=i%26===19?'brute':L>=4&&r<.09?'bomber':L>=3&&r<.16?'thrower':L>=2&&r<.28?'tank':'walker';
    zombie(kind,x0+(i%cols+.5+(R()-.5)*.7)*(x1-x0)/cols,z0-Math.floor(i/cols)*.74-R()*.4,hp)}
}
/* Everything is planned by the second it reaches you, so faster things simply start later. */
function plot(L){
  plan=[];SPEED=speedAt(L);const at=(t,v,fn)=>plan.push([t-(-FAR)/(SPEED+v),v,fn]);
  const D=nominal(L),K=toughness(L),rounds=6+Math.min(6,Math.floor(L*.7)),gap=Math.max(4.5,5.6-L*.07);let E=5+Math.min(save.squad,L-1),G=1,t=2.6,last=save.start,kinds=Object.keys(POWERS);
  for(let i=0;i<rounds;i++){
    const e=E,g=G,flip=R()<.5?-1:1,w=HALF-.1,good=Math.max(3,Math.round(e*.42)),ramp=Math.min(1.25,.42+i*.16),hpOf=c=>Math.max(.6,e*D*g*K*ramp/c); // each level builds up
    if(i%4===2){ // recruits down one edge, a weapon crate and a horde down the other
      const each=Math.max(1,Math.round(e*.035));for(let k=0;k<14;k++)at(t+k*.14,0,z=>addGate(z,-flip*(HALF-.75),1.45,each,{small:true}));
      let a=last;while(a===last)a=R()*WEAPONS.length|0;last=a;
      at(t+.5,0,z=>addBarrel(z,flip*1.9,e*D*g*4.4*1.05,{gun:a}));
      at(t+1.5,5,z=>horde(z,Math.min(110,12+e*.5|0),Math.max(1,D*g*1.2),L,flip>0?-.6:-HALF+.3,flip>0?HALF-.3:.6));
      E=e*1.38;G=g*1.22;
    }else{
      const r=i<2?.3+R()*.7:R(); // never two red gates at the start
      if(L>=3&&i%4===3)at(t,0,z=>addGate(z,0,2.9,good*1.2|0,{move:1.9}));
      else at(t,0,z=>{const bad=r<.65?-Math.max(4,Math.round(e*.45)):0,a=addGate(z,flip*HALF/2,w,r<.3?-Math.round(good*.5):good),b=addGate(z,-flip*HALF/2,w,bad||2,bad?{}:{mul:1.3});a.pair=b;b.pair=a});
      const c=Math.min(170,Math.round(10+e*.9+Math.min(L,i*3)));at(t+1.35,5,z=>horde(z,c,hpOf(c),L));
      if(L>=2||i>2)at(t+2.6,9,z=>{for(let k=0;k<Math.min(34,2+L*1.5,2+e*.45);k++)zombie('runner',(R()-.5)*7.4,z-R()*5,Math.max(1,D*g))});
      if(i%4===1)at(t+3.1,0,z=>addBarrel(z,(R()-.5)*4.6,e*D*g*4.4*.75,{men:Math.max(4,Math.round(e*.28))}));
      if((L>=2&&i%2===1)||(L>=5&&i))at(t+gap-1.15,0,z=>addRoller(z,(R()<.5?-1:1)*(1+R()*1.4),L>=4?1.7:0));
      E=e*(r<.3?1.22:1.4);
    }
    if(i%2===1||L===1&&i===0){const p=pick(kinds);at(t+2.2+R(),0,z=>addOrb(z,(R()-.5)*6.4,p))}
    t+=gap+(i%4===2?.8:0);
  }
  for(let q=3.4;q<t;q+=.75){const i=q/t;at(q+R()*.4,5,z=>{for(let k=0;k<2+L*.35+i*4;k++)zombie(L>1&&R()<.25?'runner':'walker',(R()-.5)*7.6,z-R()*4,Math.max(.7,D*(.6+i*.7)))})}
  total=t;at(t+.6,3,z=>{boss=makeBoss(L,Math.round(E*D*G*4.4*(5+Math.min(3.5,L*.25))));boss.z=z;titantron(boss.name,'Main event','#7a0fb0');boom(.6,1.2);say(boss.name,'#ff6a5e',1);cheer(.35,2)});
  plan.sort((a,b)=>a[0]-b[0]);
}
function start(){
  clear();n=5+save.squad;const a=arena(save.level);plot(save.level);px=tx=kills=cool=endT=runT=meter=combo=best=0;gunLv=1;setGun(save.start);need=55+save.level*7;phase='run';paused=false;
  $('ui').hidden=true;for(const i of['num','pause','chips','fin'])$(i).hidden=false;$('pause').textContent='Pause';hud();titantron(a.name,'Level '+save.level);say('Level '+save.level,'#ffc21a',1);cheer(.3,1.6);
}
function finish(win){
  phase=win?'win':'lose';endT=win?1.9:1.1;for(const i of['pause','boss','chips','fin','combo'])$(i).hidden=true;
  const earn=Math.round(win?50+save.level*22+best*.4:10+kills*.14);save.coins+=earn;
  $('ttl').textContent=win?'Ramp cleared':'Overrun';
  $('msg').textContent=win?`${n} left standing, best streak ${best}. +${earn} coins.`:`${kills} zombies dropped. +${earn} coins. Upgrade and run it back.`;
  if(win){save.level++;titantron('Winners!','','#0f9a6a');if(live())[523,659,784,1046,1318].forEach((f,i)=>tone(f,f,.3,.2,'triangle',ac.currentTime+i*.12));cheer(.6,3)}
  else{titantron('Overrun','');tone(300,40,1,.35,'sawtooth');hiss(500,250,1.2,.2,'bandpass')}
  store();
}

/* ================= shop and heads-up display ================= */
const UPS=[['squad','Squad','+1 starter',k=>5+k],['power','Power','+12% damage',k=>100+k*12+'%'],['rate','Speed','+7% fire rate',k=>100+k*7+'%']];
const cost=k=>Math.round(45*Math.pow(1.22,save[k])),hex=c=>'#'+c.toString(16).padStart(6,'0');
function shop(){
  $('ups').innerHTML=UPS.map(([k,t,s,f])=>`<button data-k="${k}" ${save.coins<cost(k)?'disabled':''}>${t} ${f(save[k])}<small>${s}</small><b>${cost(k)} coins</b></button>`).join('');
  $('arms').innerHTML=WEAPONS.map((w,i)=>`<button data-w="${i}" class="${i===save.start?'sel':''}" style="--c:${hex(w.c)}">${w.name}<small>${i===save.start?'Equipped':save.owned>>i&1?'Owned':w.cost+' coins'}</small></button>`).join('');
  $('go').textContent=phase==='lose'?'Try again':phase==='win'?'Next level':save.level>1?'Play level '+save.level:'Start';hud();
}
function hud(){$('lv').textContent='Level '+save.level;$('coins').textContent=save.coins+' coins';$('snd').textContent=save.mute?'Sound off':'Sound on'}
let chipKey='';
function chips(){
  const w=WEAPONS[gun],a=[[`${w.name} ${gunLv}`,hex(w.c)]];for(const k in buff)if(buff[k]>0)a.push([`${POWERS[k][0]} ${Math.ceil(buff[k])}`,POWERS[k][1]]);
  const s=a.map(([t,c])=>`<div style="--c:${c}">${t}</div>`).join('');if(s!==chipKey)$('chips').innerHTML=chipKey=s;
  const p=clamp(meter/need*100,0,100);$('fin').style.setProperty('--p',p+'%');$('fin').classList.toggle('on',p>=100);
}
const v3=new T.Vector3();
function onScreen(x,y,z){v3.set(x,y,z).project(cam);return[(v3.x+1)/2*innerWidth,(1-v3.y)/2*innerHeight]}
function pop(txt,col,x,y,big){const e=document.createElement('div');e.className=big?'pop big':'pop';e.textContent=txt;e.style.cssText=`left:${clamp(x,70,innerWidth-70)}px;top:${y}px;color:${col}`;document.body.append(e);setTimeout(()=>e.remove(),big?1500:900)}
const say=(t,c,big)=>{if(big)return pop(t,c,innerWidth/2,innerHeight*.36,1);const[a,b]=onScreen(px,2,0);pop(t,c,a,b-30)};

/* ================= effects ================= */
let buzzed=0;const buzz=()=>{if(native&&clock-buzzed>.12){buzzed=clock;native.haptic()}};
function burst(x,y,z,c,k,f=4){for(let i=0;i<k&&bits.length<MAXP;i++)bits.push({x,y,z,vx:(R()-.5)*f,vy:R()*f,vz:(R()-.5)*f,t:.35+R()*.4,c})}
function glow(x,y,z,s,c,t=.22,grow=1.6){if(glows.length<MAXG)glows.push({x,y,z,s,c,t,m:t,grow})}
function wave(x,z,s,c,t=.45){if(rings.length<24)rings.push({x,z,s,c,t,m:t})}
function blast(x,z,r,c=0xff8a2e,v=.45){glow(x,1,z,r*2.6,c,.32);glow(x,1,z,r*1.4,0xffffff,.16);wave(x,z,r*2.4,c,.35);burst(x,.8,z,c,8,8);if(clock-lastBoom>.07){lastBoom=clock;boom(v,.4)}}let lastBoom=0;
function bolt(x1,z1,x2,z2){let a=[x1,1,z1];for(let i=1;i<=3&&bolts.length<90;i++){const b=i<3?[x1+(x2-x1)*i/3+(R()-.5)*.6,.7+R()*.7,z1+(z2-z1)*i/3+(R()-.5)*.6]:[x2,.9,z2];bolts.push({a,b,t:.12});a=b}}

function lose(k,quiet){
  if(phase!=='run')return;if(buff.shield>0||fin>0){glow(px,1.2,-radius(),3,0x4fc3ff,.2);return}
  k=Math.min(n,Math.max(1,Math.round(k)));n-=k;buzz();for(let i=0;i<Math.min(k,6);i++)burst(px+(R()-.5)*radius(),.8,(R()-.5)*radius(),pick([TE,YE,RE]),4);
  if(!quiet)tone(260,90,.12,.18,'sawtooth');if(n<=0){n=0;finish(false)}
}
function kill(z,by){
  if(z.dead)return;z.dead=.0001;z.vy=3+R()*4;z.vz=-4-R()*7;z.vx=(R()-.5)*5;kills++;combo++;comboT=1.1;best=Math.max(best,combo);if(fin<=0)meter++;
  burst(z.x,.9*z.s,z.z,R()<.5?0xa3c76e:0x9c1626,z.s>1.5?16:4,z.s>1.5?8:5);
  if(clock-popT>.045){popT=clock;hiss(900+R()*500,160,.09,.16);tone(150+R()*70,50,.08,.12,'triangle')}
  if(z.kind==='bomber'&&by!=='squad'){blast(z.x,z.z,2.2,0x9dff4a);for(const o of zoms)if(!o.dead&&(o.x-z.x)**2+(o.z-z.z)**2<5)hurt(o,z.max*4)}
  if(z.kind==='brute'&&phase==='run'){shake=Math.max(shake,.25);if(R()<.3)addOrb(z.z,clamp(z.x,-3,3),pick(Object.keys(POWERS)))}
  if(combo%50===0)say(combo+' streak!','#ffc21a');
}
function hurt(z,d){z.hp-=d;z.hit=.07;if(z.hp<=0)kill(z)}
function take(type,x,z){
  say(POWERS[type][0]+'!',POWERS[type][1]);chime();buzz();flash=.3;wave(px,0,6,POWERS[type][1],.5);
  if(type in buff)buff[type]=POWERS[type][2];
  if(type==='medic')n+=Math.max(4,Math.round(n*.2));
  if(type==='bomb'){for(let i=0;i<5;i++)blast((R()-.5)*7,-5-i*5,3);white=.5;shake=.8;for(const o of zoms)if(!o.dead&&o.z>-22)hurt(o,o.max*(o.kind==='brute'?.7:1));if(boss)boss.hp-=boss.max*.05}
}
function finisher(){if(phase!=='run'||paused||meter<need||fin>0)return;meter=0;fin=1.15;giant.visible=true;say('From the top rope!','#ffc21a',1);tone(200,900,.7,.25,'sawtooth');cheer(.5,1.5)}

/* ================= simulation ================= */
function step(dt){
  clock+=dt;flash=Math.max(0,flash-dt);shake=Math.max(0,shake-dt*1.8);white=Math.max(0,white-dt*1.6);
  const run=phase==='run',adv=run?SPEED*dt:0,r=radius(),lim=Math.max(.7,HALF-r*.7),cold=buff.freeze>0?.25:1;
  for(const k in buff)buff[k]=Math.max(0,buff[k]-dt);if((comboT-=dt)<=0)combo=0;
  if(run){
    runT+=dt;tx=clamp(tx,-lim,lim);px+=(tx-px)*Math.min(1,dt*17);
    while(plan.length&&plan[0][0]<=runT){const[t,v,make]=plan.shift();make(FAR+(runT-t)*(SPEED+v))}
    if(fin>0){fin-=dt;const k=clamp(1-fin/1.0,0,1);giant.position.set(0,26*(1-k*k)-1,-13);giant.rotation.set(-1.25,0,Math.sin(k*3)*.3);giant.scale.setScalar(6.5);
      if(fin<=.05){fin=0;giant.visible=false;shake=1.3;white=1;boom(1,1.3);buzz();for(let i=0;i<9;i++)blast((R()-.5)*8,-3-i*3.4,3.4,0xffc21a);wave(0,-13,26,0xffc21a,.8);for(const z of zoms)if(!z.dead&&z.z>-28)hurt(z,z.max*1.1);if(boss)boss.hp-=boss.max*.12;chairs=[]}}
    const w=WEAPONS[gun];cool-=dt;
    if(cool<=0){cool+=1/rate();if(cool<-.1)cool=0;const S=shown(),k=Math.min(S,w.k?Math.min(SHOOTERS,w.k):SHOOTERS),d=n*power()*w.d/k;
      for(let i=0;i<k;i++){const s=seats[S<=k?i:R()*S|0],x=px+s[0]+.16;for(let j=0;j<w.n&&shots.length<MAXB;j++){const a=(w.n>1?(j-1)*w.fan*.5:0)+(R()-.5)*w.fan*(w.n>1?.4:1);shots.push({x,z:s[1]-.8-R()*.7,vx:Math.sin(a)*w.v,v:w.v,d,w,share:1/(k*w.n*rate()),far:-w.range-R()*2})}
        if(i%4===0)glow(x,.75,s[1]-1.05,.7+R()*.5,w.c,.07,1)}
      SHOT[gun]()}
  }
  const cells=[];
  for(const z of zoms){
    if(z.dead){z.dead+=dt;z.vy-=20*dt;z.y=Math.max(0,(z.y||0)+z.vy*dt);z.x+=z.vx*dt;z.z+=(z.vz+(run?SPEED*.4:0))*dt;continue}
    const rush=run&&z.z>-20;z.rush=rush; // the last stretch is a sprint
    z.z+=adv+z.v*dt*(phase==='title'||phase==='win'?0:cold)*(rush?1.35:1);
    if(run&&z.z>-20)z.x+=clamp(px-z.x,-1,1)*dt*(z.z>-9?6:3)*cold;
    if(run&&z.kind==='thrower'&&z.z>-34&&z.z<-9&&(z.cd-=dt*cold)<0){z.cd=2.4+R();toss(z.x,z.z,1.3)}
    const dx=z.x-px,rr=r+.32*z.s;
    if(run&&z.z>-rr&&dx*dx+z.z*z.z<rr*rr){const b=z.k.bite;kill(z,'squad');if(z.kind==='bomber')blast(z.x,z.z,2,0x9dff4a);lose(b*(1+n*.008));glow(z.x,1,z.z+.3,1.8,0xff2a2a,.18);shake=Math.min(.6,shake+.05*b);continue}
    if(z.z>-48)(cells[Math.floor((z.x+7)/.7)]||=[]).push(z);
  }
  for(const c of cells)c&&c.sort((a,b)=>b.z-a.z);
  for(const s of shots){
    const w=s.w,z0=s.z,z1=s.z-=s.v*dt;s.x+=s.vx*dt;if(s.z<s.far||Math.abs(s.x)>HALF+1.2){s.d=0;continue}
    for(const i of items){if(i.small||i.gone||i.kind==='orb'||i.kind==='roller'||s.d<=0)continue;const iz=i.g.position.z;if(iz>z0+.3||iz<z1-.3||Math.abs(s.x-i.x)>i.w/2)continue;
      if(i.kind==='barrel'){const h=i.hp,p=s.d*(w.blast?1.7:1);i.hp-=p;s.d=w.pierce&&i.hp<=0?s.d:p-h;i.punch=.08;if(R()<.4){burst(s.x,1,iz+.8,0xffc21a,1,4);glow(s.x,1,iz+1,.8,w.c,.1)}
        if(i.hp<=0){i.gone=1;blast(i.x,iz,1.8,0xffc21a);burst(i.x,1,iz,0x9a5427,22,10);shake=Math.max(shake,.35);buzz();flash=.3;
          if(i.reward.gun!==undefined){gunLv++;setGun(i.reward.gun);say(WEAPONS[gun].name+'!',hex(WEAPONS[gun].c),1);chime()}else{n+=i.reward.men;say('+'+i.reward.men,'#ffc21a');chime()}}}
      else{if(!i.mul){i.v=Math.min(i.v+i.base*1.0*s.share,i.base*2);i.punch=.06}s.d=0}}
    if(s.d>0&&boss&&boss.hp>0&&boss.z<=z0+1&&boss.z>=z1-.8&&Math.abs(s.x-boss.x)<1.9){boss.hp-=s.d*(w.blast?1.6:w.chain?1.5:w.pierce?1.15:1);s.d=0;boss.hit=.06;const y=1+R()*4;if(R()<.5)glow(s.x,y,boss.z+1.2,1.1,w.c,.12);if(w.blast)blast(s.x,boss.z+1,1.4);else if(R()<.25)burst(s.x,y,boss.z+1.2,w.c,1,5)}
    if(s.d>0){const c=Math.floor((s.x+7)/.7);out:for(let k=c-1;k<=c+1;k++)if(cells[k])for(const z of cells[k]){
      if(w.pierce){if(z.dead||z.z>z0||z.z<=z1||Math.abs(z.x-s.x)>.45*z.s+.1)continue;hurt(z,s.d);if(R()<.3)glow(z.x,.9,z.z,.9,w.c,.1);continue}
      if(z.dead||z.z>z0+.35||z.z<z1-.35||Math.abs(z.x-s.x)>.38*z.s)continue;
      if(w.blast){blast(z.x,z.z,w.blast*.8,0xff7a2e,.3);for(const o of zoms)if(!o.dead&&(o.x-z.x)**2+(o.z-z.z)**2<w.blast**2)hurt(o,s.d);s.d=0;break out}
      if(w.chain){let from=z,m=0;hurt(z,s.d);for(const o of zoms){if(m>=w.chain)break;if(!o.dead&&(o.x-from.x)**2+(o.z-from.z)**2<6){bolt(from.x,from.z,o.x,o.z);hurt(o,s.d*.75);from=o;m++}}glow(z.x,1,z.z,1.4,w.c,.12);s.d=0;break out}
      const h=z.hp;hurt(z,s.d);s.d-=h;if(R()<.25)glow(z.x,.9,z.z+.2,.8,w.c,.09);if(s.d<=.001)break out}}
  }
  shots=shots.filter(s=>s.d>.001);zoms=zoms.filter(z=>z.z<8&&z.dead<.7);
  for(const c of chairs){c.t+=dt;c.z+=c.vz*dt+adv*.3;c.x+=c.vx*dt;c.y=.9+Math.sin(Math.min(1,c.t/c.life)*PI)*2.4;if(run&&!c.gone&&c.z>-r*.8&&c.z<r&&Math.abs(c.x-px)<r*.75+.45){c.gone=1;lose(2+n*.05);shake=Math.max(shake,.35);burst(c.x,1,c.z,0xc9ced8,8,7);tone(500,140,.2,.3,'square')}}
  chairs=chairs.filter(c=>!c.gone&&c.z<9);
  for(const i of items){
    const g=i.g;g.position.z+=adv;const z=g.position.z;i.punch=Math.max(0,(i.punch||0)-dt);
    if(i.move){i.x=clamp(i.x0+Math.sin(clock*1.7+(i.ph||0))*i.move,-HALF+i.w/2-.2,HALF-i.w/2+.2);g.position.x=i.x}
    if(i.kind==='gate'){if(!i.small)i.m.say(gateText(i),i.v<0?RED:BLUE);i.m.scale.setScalar(i.punch?1.05:1)}
    else if(i.kind==='barrel'){i.m.say(''+Math.max(0,Math.ceil(i.hp)));i.b.scale.setScalar(i.punch?1.06:1);if(g.spin)g.spin.rotation.y=clock*2.5}
    else if(i.kind==='orb'){i.b.position.y=1+Math.sin(clock*4+i.ph)*.16;i.b.rotation.y=clock*2;if(R()<dt*9)glow(i.x,1,z,2.3,POWERS[i.type][1],.4,1.2)}
    else i.b.rotation.x+=dt*11;
    if(run&&!i.gone&&z>-r-1){
      const near=z>-r-.5&&z<r;
      if(i.kind==='barrel'){if(near&&Math.abs(px-i.x)<r*.85+.8){i.gone=1;blast(i.x,z,1.8);shake=.7;say('Crash!','#ff6a5e');lose(Math.max(3,n*.35))}}
      else if(i.kind==='roller'){if(near&&Math.abs(px-i.x)<r*.6+1.4&&!i.done){i.done=1;shake=.8;say('Shredded!','#ff6a5e');boom(.5,.4);lose(Math.max(3,n*.28))}}
      else if(i.kind==='orb'){if(near&&Math.abs(px-i.x)<r+.9){i.gone=1;take(i.type,i.x,z)}}
      else if(z>-.2&&z<1.2){const hit=i.small?Math.abs(px-i.x)<i.w/2+r*.65:i.pair?(px>=0)===(i.x>0):Math.abs(px-i.x)<i.w/2;
        if(hit){i.gone=1;if(i.pair)i.pair.gone=1;const a=n,v=Math.round(i.v);if(i.mul)n=Math.ceil(n*i.mul);else if(v<0){const s=buff.shield;buff.shield=0;lose(-v);buff.shield=s}else n+=v;
          if(phase==='run'){if(!i.small){buzz();say(gateText(i),v<0?'#ff6a5e':'#7fd0ff');wave(px,0,7,v<0?0xff3a2e:0x3aa0ff,.4);if(v>=0)for(const s of[-1,1])pyro(s)}if(n>a){tone(i.small?980:520,i.small?1470:1050,.14,.16,'triangle');flash=.2}else tone(200,80,.3,.3,'sawtooth')}}}
    }
    if(z>9)i.gone=1;
  }
  items=items.filter(i=>{if(i.gone)drops(i);return !i.gone});
  if(boss)fight(dt,run,r,cold);
  for(const p of bits){p.t-=dt;p.vy-=15*dt;p.x+=p.vx*dt;p.y=Math.max(.05,p.y+p.vy*dt);p.z+=p.vz*dt+adv*.4}
  for(const a of[glows,rings,bolts])for(const p of a)p.t-=dt;
  bits=bits.filter(p=>p.t>0);glows=glows.filter(p=>p.t>0);rings=rings.filter(p=>p.t>0);bolts=bolts.filter(p=>p.t>0);
  if(phase==='win'){if(R()<dt*40)burst((R()-.5)*8,5+R()*4,-R()*14,pick([YE,TE,RE,WH]),4,5);if(R()<dt*4)pyro(pick([-1,1]))}
  if(endT>0&&(endT-=dt)<=0){$('ui').hidden=false;$('num').hidden=true;shop()}
}
function pyro(s){for(let i=0;i<7;i++)glow(s*(HALF+.8),.4+i*.75,-7-R(),1.9-i*.15,i<3?0xffe08a:0xff6a1f,.3+i*.07,1.4);hiss(700,300,.4,.12)}
function toss(x,z,t,aim=px){const T0=Math.max(.8,(-z)/17);chairs.length<30&&chairs.push({x,z,y:1,vx:(aim-x)/T0,vz:-z/T0-SPEED*.3,t:0,life:T0,r:R()*6})}
/* Boss: a telegraphed ground slam, a fan of chairs, and runners. It gets quicker when hurt. */
function fight(dt,run,r,cold){
  const b=boss;b.t+=dt*cold;b.hit=Math.max(0,b.hit-dt);
  if(b.hp<=0){lane.visible=false;b.fall=(b.fall||0)+dt;b.g.rotation.x=-Math.min(1.5,b.fall*b.fall*3.4);if(run){for(let i=0;i<8;i++)blast(b.x+(R()-.5)*5,b.z+(R()-.5)*4,3,0xffc21a);burst(b.x,3,b.z,0xffc21a,90,16);shake=1.4;white=.8;boom(1,1.4);slam=null;chairs=[];for(const z of zoms)if(!z.dead)kill(z);finish(true)}return}
  if(!run)return;
  const angry=b.hp<b.max*.45,near=-r-2.2,hold=-10.5+Math.min(7,b.t*.4);
  b.z=Math.min(Math.min(near,hold),b.z+(b.z<-15?SPEED*2.6:4)*dt*cold);if(!slam)b.x+=clamp(px-b.x,-1,1)*dt*(angry?2.2:1.4)*cold;
  if(b.dash>0){b.dash-=dt;b.z=Math.min(-r*.5,b.z+34*dt);if(b.z>-r-1.6&&!b.bit){b.bit=1;shake=1;boom(.8,.6);if(Math.abs(px-b.x)<2+r*.4)lose(3+n*.17);else say('Dodged!','#5dff9b')}if(b.dash<=0)b.back=.8;return}
  if(b.back>0){b.back-=dt;b.z=Math.max(-12,b.z-14*dt);return}
  if(slam){slam.t-=dt*cold;lane.visible=true;lane.material.opacity=.3+.3*Math.abs(Math.sin(clock*16));lane.position.set(slam.x,.05,(b.z+4)/2);lane.scale.set(slam.w,-b.z+6,1);
    if(slam.t<=0&&slam.dash){lane.visible=false;b.dash=.55;b.bit=0;slam=null}
    else if(slam.t<=0){lane.visible=false;for(let z=b.z+2;z<3;z+=2.6)blast(slam.x+(R()-.5)*slam.w*.6,z,1.9,0xff3a2e,.7);shake=1;if(Math.abs(px-slam.x)<slam.w/2+r*.35)lose(3+n*.17);else say('Dodged!','#5dff9b');slam=null}}
  else if(b.z>-20&&(b.next-=dt*cold)<0){
    b.next=(angry?1.35:2.1)-Math.min(.5,save.level*.03);const a=R();
    if(a<.3){slam={x:b.x,w:4,t:angry?.6:.8,dash:1};tone(80,300,.7,.35,'sawtooth')}
    else if(a<.58){slam={x:clamp(px,-2.6,2.6),w:3.3,t:angry?.72:.95,m:1};tone(110,220,.7,.3,'sawtooth')}
    else if(a<.8){for(const o of[-2.6,0,2.6])toss(b.x,b.z,1.2,px+o);tone(300,120,.3,.25)}
    else{for(let k=0;k<Math.min(26,7+save.level*2);k++)zombie('runner',(R()-.5)*7.6,b.z-2-R()*6,Math.max(1,n*.02)*nominal(save.level));cheer(.2,.7)}
  }
  if(b.z>=near-.25){b.smash=(b.smash||0)+dt;if(b.smash>.8){b.smash=0;shake=.8;boom(.7,.5);lose(3+n*.16)}}else b.smash=0;
}

/* ================= drawing ================= */
const camAt=new T.Vector3();let scroll=0,slow=0,tick=0;
function draw(dt){
  const t=clock,run=phase==='run',moving=(run||phase==='title')&&!paused;if(moving)scroll+=(run?SPEED:4)*dt;
  floorTex.offset.y=(scroll/9)%1;ledTex.offset.y=(scroll/1.98)%1;
  crowds.forEach((m,k)=>{m.position.z=((scroll+k*TILE)%(TILE*2))-TILE+12;m.position.y=Math.abs(Math.sin(t*7+k))*.22});
  phoneMat.opacity=.55+.4*Math.sin(t*9);phones.position.y=Math.sin(t*3)*.1;
  towers.forEach((g,i)=>{g.position.z=((scroll+i*10)%80)-68;g.beam.rotation.x=Math.sin(t*1.1+i)*.5});
  let s=0;const m=shown(),lean=clamp((tx-px)*.25,-.35,.35);
  for(let i=0;i<m;i++){const[a,b,p]=seats[i],x=px+a,ph=t*16+p,joy=phase==='win'?Math.abs(Math.sin(t*7+p))*.7:0,y=moving?Math.abs(Math.sin(ph))*.08:joy,l=moving?Math.sin(ph)*.85:0;
    put(heroBody,i,x,y,b,.86,-.09,0,-lean);put(heroCape,i,x,y+.92,b+.2,.86,-(moving?.75:.25)-Math.sin(ph*.7)*.18,0,-lean);put(heroGun,i,x+.2,y+.74,b-.22,.95,0,0,0);
    put(heroLeg,i*2,x-.1,y+.42,b,.86,l);put(heroLeg,i*2+1,x+.1,y+.42,b,.86,-l);put(shade,s++,x,.03,b,.9)}
  for(const q of[heroBody,heroCape,heroGun])done(q,m);done(heroLeg,m*2);
  let ia=0,ib=0,il=0;const cold=buff.freeze>0;
  for(const z of zoms){const ph=t*(z.rush||z.kind==='runner'?17:9)*(cold?.3:1)+z.p,l=z.dead?.9:Math.sin(ph)*.7,y=z.y||0,tip=z.dead?-Math.min(1.6,z.dead*7):z.rush?.42:z.kind==='runner'?.36:.1,M=z.b?zomB:zomA,i=z.b?ib++:ia++,c=z.k.t;
    put(M,i,z.x,y+(z.dead?0:Math.abs(Math.sin(ph))*.04),z.z,z.s,tip,z.dead?z.dead*3*z.vx:0,z.dead?0:Math.sin(ph)*.12);
    M.setColorAt(i,z.hit>0?tint.setRGB(2.6,2.6,2.6):cold?tint.setRGB(.6,1.1,1.9):tint.setRGB(c[0]*z.c,c[1]*z.c,c[2]*z.c));z.hit-=dt;
    put(zomLeg,il++,z.x-.12*z.s,y+.47*z.s,z.z,z.s,l);put(zomLeg,il++,z.x+.12*z.s,y+.47*z.s,z.z,z.s,-l);if(!z.dead)put(shade,s++,z.x,.03,z.z,z.s)}
  done(zomA,ia);done(zomB,ib);done(zomLeg,il);done(shade,s);
  shots.forEach((b,i)=>{const w=b.w,a=Math.atan2(-b.vx,b.v);let q=.07,L=.45,h=2.5;
    if(w.id==='flamer'){q=.12+(-b.z)*.022;L=q*1.2;h=1.9}else if(w.blast){q=.13;L=.42;h=2.6}else if(w.id==='laser'){q=.05;L=1.7;h=3}else if(w.id==='minigun'){q=.045;L=.5}else if(w.chain){q=.11;L=.2;h=3}
    put(shotCore,i,b.x,.8,b.z,q,0,a,0,q,L);put(shotHalo,i,b.x,.8,b.z,q*h,0,a,0,q*h,L*1.35)});done(shotCore,shots.length);done(shotHalo,shots.length);
  bits.forEach((p,i)=>{put(chunk,i,p.x,p.y,p.z,.4+p.t*1.6,p.t*9,p.t*7);chunk.setColorAt(i,tint.set(p.c))});done(chunk,bits.length);
  glows.forEach((p,i)=>{const k=p.t/p.m;put(flare,i,p.x,p.y,p.z,p.s*(1+(1-k)*(p.grow-1)),-.6);flare.setColorAt(i,tint.set(p.c).multiplyScalar(k))});done(flare,glows.length);
  rings.forEach((p,i)=>{const k=p.t/p.m;put(ring,i,p.x,.08,p.z,p.s*(1.05-k));ring.setColorAt(i,tint.set(p.c).multiplyScalar(k))});done(ring,rings.length);
  bolts.forEach((p,i)=>{const[a,b]=[p.a,p.b];dummy.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);dummy.scale.set(.07,.07,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));dummy.lookAt(b[0],b[1],b[2]);dummy.updateMatrix();boltMesh.setMatrixAt(i,dummy.matrix)});done(boltMesh,bolts.length);
  chairs.forEach((c,i)=>put(chair,i,c.x,c.y,c.z,1.1,c.t*9,c.r));done(chair,chairs.length);
  bubble.visible=buff.shield>0;if(bubble.visible){const r=radius()+.9;bubble.position.set(px,.7,0);bubble.scale.set(r,Math.min(r,2.6),r);bubble.material.opacity=(buff.shield<1.5?Math.abs(Math.sin(t*10)):1)*.24}
  warnMat.opacity=.25+.2*Math.sin(t*10);
  if(boss){const b=boss,w=Math.sin(b.t*5),up=slam?-2.6*(1-clamp(slam.t/.6,0,1)):b.smash>0?-2.3*Math.sin(Math.min(1,b.smash/.8)*PI):0,k=b.size*(b.hit?1.03:1);b.g.position.set(b.x,Math.abs(w)*.14,b.z);b.g.rotation.z=w*.05;b.g.scale.setScalar(k);b.L.rotation.x=slam?0:w*.55;b.R.rotation.x=slam?0:-w*.55;b.A.rotation.x=(slam?0:-w*.5)+up;b.B.rotation.x=(slam?0:w*.5)+up;b.A.rotation.z=-.14;b.B.rotation.z=.14}
  const sh=shake*shake*.8,rage=buff.rage>0?5:0,intro=phase==='title'?1:0;
  cam.fov+=(baseFov+rage-cam.fov)*.1;cam.updateProjectionMatrix();
  cam.position.set(px*.3+(R()-.5)*sh+(intro?Math.sin(t*.3)*1.5:0),9.6+(R()-.5)*sh,9.4);cam.lookAt(camAt.set(px*.22,0,-9));cam.rotation.z+=-lean*.06+(R()-.5)*sh*.03;
  gl.render(scene,cam);
  $('flash').style.opacity=white*.65;$('fill').style.width=clamp(runT/total*100,0,100)+'%';
  if(run){chips();const e=$('num'),[a,b]=onScreen(px,0,radius()+.25);e.textContent=n;e.style.transform=`translate(${a}px,${Math.min(b,innerHeight-60)}px) translateX(-50%) scale(${1+flash})`;
    $('combo').hidden=combo<15;if(combo>=15)$('combo').textContent=combo+' streak';
    $('boss').hidden=!boss;if(boss){$('boss').firstChild.textContent=boss.name;$('boss').querySelector('i').style.width=clamp(boss.hp/boss.max*100,0,100)+'%'}}
}
let last=0;
function frame(now){
  const raw=(now-last)/1000||0,dt=Math.min(.05,raw);last=now;
  if(raw<.2&&!paused){slow+=(raw>.022?1:-.6);slow=Math.max(0,slow);if(slow>50&&quality>1){quality=Math.max(1,quality-.35);slow=0;size()}} // older phones: trade sharpness for speed
  if(!paused)for(let k=dt*(fin>0&&fin<.25?.4:1);k>1e-5;k-=1/60)step(Math.min(k,1/60));draw(paused?0:dt);requestAnimationFrame(frame);
}

/* ================= input ================= */
let grab=null;const c=$('c'),keys={};
c.addEventListener('pointerdown',e=>{grab={x:e.clientX,t:tx};try{c.setPointerCapture(e.pointerId)}catch{}});
c.addEventListener('pointermove',e=>{if(grab&&phase==='run'&&!paused){tx=grab.t+(e.clientX-grab.x)/Math.min(innerWidth,520)*13.5;if(Math.abs(tx)>HALF){tx=clamp(tx,-HALF,HALF);grab={x:e.clientX,t:tx}}}});
for(const k of['pointerup','pointercancel'])c.addEventListener(k,()=>grab=null);
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=1;if(/^Arrow/.test(e.key))e.preventDefault();if((e.key==='p'||e.key==='Escape')&&phase==='run')hold(!paused);if(e.key===' '&&phase==='run'){e.preventDefault();finisher()}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
setInterval(()=>{const d=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0);if(d&&!paused)tx=clamp(tx+d*.22,-HALF,HALF)},16);
function hold(p){paused=p;$('pause').textContent=p?'Resume':'Pause'}
$('pause').onclick=()=>hold(!paused);$('fin').onclick=finisher;
addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='run')hold(true)});
$('snd').onclick=()=>{save.mute=!save.mute;wake();if(out)out.gain.value=save.mute?0:1;store();hud()};
$('go').onclick=()=>{wake();start()};
$('ups').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k&&save.coins>=cost(k)){save.coins-=cost(k);save[k]++;store();chime();shop()}};
$('arms').onclick=e=>{const i=+(e.target.closest('button')?.dataset.w??-1);if(i<0)return;if(!(save.owned>>i&1)){if(save.coins<WEAPONS[i].cost){tone(180,120,.15,.2);return}save.coins-=WEAPONS[i].cost;save.owned|=1<<i}save.start=i;setGun(i);chime();store();shop()};

/* ================= boot ================= */
function boot(d){
  load(d);save.owned|=1;if(!WEAPONS[save.start]||!(save.owned>>save.start&1))save.start=0;n=14;arena(save.level);setGun(save.start);shop();
  horde(-7,90,1,5);const title=()=>titantron('','');title();
  document.fonts?.load('40px "Lilita One"').then(()=>{screenSay='';if(phase==='title')title();for(const i of items)if(i.m)i.m.txt=''}).catch(()=>{});requestAnimationFrame(frame);
}
// Test hook: lets the balance check drive the simulation without waiting for real time.
window.rampGame={step,start,save,finisher,setGun,WEAPONS,take,get audio(){return ac?.state},get s(){return{phase,n,px,r:radius(),zoms,items,boss,runT,total,gun,gunLv,kills,slam,chairs,meter,need,shots}},steer(x){tx=x},clearPops(){document.querySelectorAll('.pop').forEach(e=>e.remove())}};
const hot=window.claude?.hot;hot?.ready?hot.ready(boot):boot(hot?.data);
}
