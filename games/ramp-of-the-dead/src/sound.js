// Sound: original entrance themes, crowd, ring announcer and impact effects.
// Each wrestler has a recorded entrance track; the note patterns below are only the fallback if a file cannot be read.
import {VOICE} from './voice.js';
import {COMMENT, NEWFX} from './commentary.js';
import {TRACKS,CUES} from './tracks.js';
let talk,fxNew,commentSources=[],announcerSources=[],commentUntil=0,announcerUntil=0,lastEvent={},lastPriority=0,commentHistory=[];
let ac,master,music,dip,voice,bed,clips,cues,noise,get,muted=false,loops={},rendering={},playing=null,current='',seq=0;
// volume groups the player can set, 0 to 1
const vol={music:1,crowd:1,sfx:1,ui:1,voice:1},bus={};
const clampv=(v,a,b)=>Math.min(b,Math.max(a,v));

/* ---------- themes ----------
   root: midi note of the key. Patterns are 16 steps per bar; digits are semitones above the root (a=10, c=12, f=15),
   "." is a rest and "-" holds the last note. Four bars make a loop. */
const T4=(...b)=>b.join('');
const THEMES={
 // hard rock in E minor
 vex:{bpm:138,root:40,lead:'saw',drive:14,bass:T4('0.00.00.3.0.5.3.','0.00.00.3.0.a.7.','0.00.00.3.0.5.3.','8.8.8.8.a.a.a.a.'),top:T4('................','................','c---f---a---7---','8-------a-------'),drums:['x.....x.x.......','....x.......x...','x.x.x.x.x.x.x.x.']},
 // fast synth anthem
 volt:{bpm:150,root:45,lead:'square',drive:2,bass:T4('0.0.0.0.0.0.0.0.','8.8.8.8.8.8.8.8.','3.3.3.3.3.3.3.3.','a.a.a.a.a.a.a.a.'),top:T4('c..f..c..7..c.f.','c..f..c..8..c.f.','f..c..f..7..c.7.','a..e..a..e..a.c.'),drums:['x...x...x...x...','....x.......x...','..x...x...x...x.']},
 // slow swaggering brass
 gold:{bpm:94,root:38,lead:'brass',drive:3,bass:T4('0-----0...3-5---','0-----0...3-5---','8-----8...7-----','5-----5...7-----'),top:T4('0..0..3.....5.3.','0..0..3.....7.5.','8..8..7.....5.7.','5..5..3.....7...'),drums:['x.....x...x.....','....x.......x..x','x.xxx.x.x.xxx.x.']},
 // coronation march
 king:{bpm:88,root:36,lead:'brass',drive:2,choir:true,bass:T4('0---0-0-7---7-7-','8---8-8-3---3-3-','5---5-5-0---0-0-','7---7-7-7---7-7-'),top:T4('0---3---7-----7.','8---7---3-------','5---8---c-----a.','b---7---b-------'),drums:['x...x.x.x...x.x.','....x.......x.xx','................']},
 // scrappy punk
 jack:{bpm:168,root:42,lead:'saw',drive:18,bass:T4('0000000000005555','3333333333337777','0000000000005555','aaaa7777aaaa7777'),top:T4('................','................','7.7.7.5.3.5.7...','a.a.a.7.5.7.a...'),drums:['x.x...x.x.x...x.','....x.......x...','x.x.x.x.x.x.x.x.']},
 // crushing and slow
 titan:{bpm:70,root:33,lead:'saw',drive:26,bass:T4('0-----0-----1---','0-----0-----6-5-','0-----0-----1---','8-----7-----6-5-'),top:T4('................','................','c-------d-------','c-------7-------'),drums:['x.....x...x.....','........x.......','x...x...x...x...']},
 // haunted music box
 phantom:{bpm:104,root:41,lead:'bell',drive:2,choir:true,bass:T4('0-------0-------','1-------1-------','8-------8-------','7-------b-------'),top:T4('c.f.j.f.c.f.j.f.','d.g.k.g.d.g.k.g.','c.f.k.f.c.f.k.f.','b.e.j.e.b.e.h.e.'),drums:['x.........x.....','............x...','..x...x...x...x.']}};
const freq=m=>440*2**((m-69)/12),val=c=>c==='.'||c==='-'?null:parseInt(c,36);
async function render(name){const s=THEMES[name],beat=60/s.bpm/4,len=beat*64,rate=ac.sampleRate,tail=1.2,O=window.OfflineAudioContext||window.webkitOfflineAudioContext,o=new O(2,Math.ceil((len+tail)*rate),rate);
 const out=o.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=5;out.connect(o.destination);
 const nb=o.createBuffer(1,rate,rate),nd=nb.getChannelData(0);let q=1;for(let i=0;i<rate;i++){q=(q*16807)%2147483647;nd[i]=q/1073741823.5-1}
 const env=(node,t,a,peak,d)=>{const g=o.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak,t+Math.max(a,d*.7));g.gain.linearRampToValueAtTime(.0001,t+d);node.connect(g);return g};
 const drive=o.createWaveShaper(),curve=new Float32Array(1024);for(let i=0;i<1024;i++)curve[i]=Math.tanh((i/511.5-1)*s.drive);drive.curve=curve;drive.oversample='2x';
 const cab=o.createBiquadFilter();cab.type='lowpass';cab.frequency.value=s.drive>8?3600:2200;const gg=o.createGain();gg.gain.value=s.drive>8?.20:.26;drive.connect(cab).connect(gg).connect(out);
 const each=(pat,f)=>{for(let i=0;i<pat.length;i++){const n=val(pat[i]);if(n===null)continue;let h=1;while(pat[i+h]==='-')h++;f(n,i*beat,h*beat)}};
 const osc=(type,f,t,d,det=0)=>{const x=o.createOscillator();x.type=type;x.frequency.value=f;x.detune.value=det;x.start(t);x.stop(t+d+.02);return x};
 // rhythm part: power chords through the drive stage, plus a clean low octave
 each(s.bass,(n,t,d)=>{const m=s.root+n;for(const [k,v] of s.drive>8?[[0,.5],[7,.36],[12,.3]]:[[0,.55],[12,.2]])for(const c of [-6,6])env(osc('sawtooth',freq(m+k),t,d,c),t,.006,v*.5,d*.96).connect(drive);env(osc('sine',freq(m<40?m:m-12),t,d),t,.008,.34,d*.96).connect(out)});
 each(s.top,(n,t,d)=>{const m=s.root+24+n+(s.lead==='brass'?-12:0),p=o.createStereoPanner?.()||o.createGain();if(p.pan)p.pan.value=Math.sin(t*3)*.25;p.connect(out);
  if(s.lead==='bell'){for(const [k,v,l] of [[1,.20,1.1],[2.76,.07,.5],[5.4,.03,.25]]){const g=o.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+l);osc('sine',freq(m)*k,t,l).connect(g).connect(p)}return}
  const f=o.createBiquadFilter();f.type='lowpass';f.Q.value=1.5;f.frequency.setValueAtTime(s.lead==='brass'?500:2600,t);f.frequency.linearRampToValueAtTime(s.lead==='brass'?2600:3400,t+.07);f.frequency.linearRampToValueAtTime(1300,t+d);
  for(const c of s.lead==='brass'?[-9,0,9]:[-7,7])env(osc(s.lead==='square'?'square':'sawtooth',freq(m),t,d,c),t,s.lead==='brass'?.035:.01,s.lead==='square'?.05:.075,Math.max(.12,d*.95)).connect(f);f.connect(p);
  if(s.lead==='brass')env(osc('sawtooth',freq(m-5),t,d,4),t,.035,.05,Math.max(.12,d*.95)).connect(f)});
 if(s.choir)for(let b=0;b<4;b++){const n=val(s.bass[b*16]),t=b*16*beat,d=16*beat;for(const k of [0,s.lead==='bell'?6:7,12])for(const c of [-12,0,11]){const f1=o.createBiquadFilter();f1.type='bandpass';f1.frequency.value=720;f1.Q.value=1.6;env(osc('sawtooth',freq(s.root+24+n+k),t,d,c),t,.22,.055,d).connect(f1).connect(out)}}
 // drums
 const hit=(t,hz,type,v,d)=>{const n=o.createBufferSource(),f=o.createBiquadFilter(),g=o.createGain();n.buffer=nb;f.type=type;f.frequency.value=hz;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);n.connect(f).connect(g).connect(out);n.start(t,(t*7.3)%.6);n.stop(t+d+.02)};
 for(let b=0;b<4;b++)for(let i=0;i<16;i++){const t=(b*16+i)*beat;if(s.drums[0][i]==='x'){const x=o.createOscillator(),g=o.createGain();x.frequency.setValueAtTime(150,t);x.frequency.exponentialRampToValueAtTime(44,t+.11);g.gain.setValueAtTime(.95,t);g.gain.exponentialRampToValueAtTime(.001,t+.30);x.connect(g).connect(out);x.start(t);x.stop(t+.32);hit(t,2400,'highpass',.10,.02)}
  if(s.drums[1][i]==='x'){hit(t,1500,'highpass',.42,.19);hit(t,260,'bandpass',.5,.10)}if(s.drums[2][i]==='x')hit(t,7800,'highpass',i%4?.08:.13,.05)}
 hit(0,5200,'highpass',.26,1.1);
 const r=await new Promise((ok,no)=>{o.oncomplete=e=>ok(e.renderedBuffer);const p=o.startRendering();p?.catch?.(no)});
 // fold the ringing tail back onto the start, then level every theme alike
 const n=Math.round(len*rate),b=ac.createBuffer(2,n,rate);let sum=0,peak=0;for(let c=0;c<2;c++){const src=r.getChannelData(c),d=b.getChannelData(c);d.set(src.subarray(0,n));for(let i=n;i<src.length&&i-n<n;i++)d[i-n]+=src[i];for(let i=0;i<n;i++){sum+=d[i]*d[i];peak=Math.max(peak,Math.abs(d[i]))}}
 const k=Math.min(.17/Math.sqrt(sum/n/2),.95/peak);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]*=k}return b}

// recorded track: decoded when needed, levelled, and its end blended into its opening so it loops without a seam
const decode=b=>new Promise((ok,no)=>{const p=ac.decodeAudioData(b,ok,no);p?.catch?.(()=>{})});
async function loadTrack(name){const {end,x}=TRACKS[name],src=await decode(await get('audio/'+name+'.mp3')),sr=src.sampleRate,n=Math.round((end+x)*sr),f=Math.round(x*sr);if(src.length<n)throw Error('track too short: '+name);
 const b=ac.createBuffer(2,n,sr);let sum=0,peak=0;for(let c=0;c<2;c++){const s=src.getChannelData(Math.min(c,src.numberOfChannels-1)),d=b.getChannelData(c);d.set(s.subarray(0,n));for(let i=0;i<f;i++){const k=i/f*Math.PI/2;d[n-f+i]=s[n-f+i]*Math.cos(k)+s[i]*Math.sin(k)}for(let i=0;i<n;i++){sum+=d[i]*d[i];peak=Math.max(peak,Math.abs(d[i]))}}
 const k=Math.min(.16/Math.sqrt(sum/n/2),.95/peak);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]*=k}b.from=x;b.recorded=true;return b}
const NEWMIX={hit:'punch',big:'slam',bell:'bell',finisher:'finisher',power:'power',win:'victory',tap:'menu',chair:'chair',cage:'cage',whoosh:'whoosh',pyro:'pyro',counter:'counter'};
const MIX={hit:['punch',.8],big:['slam',1],bell:['bell',.9],finisher:['finisher',.9],power:['power',.8],win:['victory',.9],tap:['menu',.8]};

export const sound={
 // volume 0 to 1 for music, crowd, sfx, ui or voice
 volume(k,v){vol[k]=clampv(v,0,1);if(bus[k])bus[k].gain.setTargetAtTime(vol[k],ac.currentTime,.02)},
 // pull the music down for a moment so a big impact or a call stands out
 duck(to=.45,hold=.35){if(!ac)return;const g=dip.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(to,t,.02);g.setTargetAtTime(1,t+hold,.18)},
 cue(name,{gain=1,delay=0,to='sfx'}={}){if(!cues||ac.state!=='running')return false;const [a,d]=CUES[name],s=ac.createBufferSource(),g=ac.createGain();s.buffer=cues;g.gain.value=gain;s.connect(g).connect(bus[to]);s.start(ac.currentTime+delay,a,d);return true},
 get commentaryReady(){return !!talk},get effectsReady(){return !!fxNew},get commentaryHistory(){return commentHistory.slice()},
 stopComment(){for(const s of commentSources){try{s.stop()}catch{}}commentSources=[];commentUntil=0;lastPriority=0},
 clearAnnouncer(){for(const s of announcerSources){try{s.stop()}catch{}}announcerSources=[];announcerUntil=0},
 resetComment(){this.stopComment();this.clearAnnouncer();lastEvent={};commentHistory=[]},
 comment(name,{priority=1,reply=null,delay=0}={}){if(!talk||ac.state!=='running'||muted||vol.voice===0||!COMMENT[name])return false;const now=ac.currentTime;if(now-(lastEvent[name]??-100)<12)return false;if(now<announcerUntil){if(priority<4)return false;delay=Math.max(delay,announcerUntil-now+.12)}if(commentUntil>0&&now<commentUntil+1.4){if(priority<=lastPriority||priority<3)return false;this.stopComment()}lastPriority=priority;lastEvent[name]=now;let t=now+delay;for(const n of [name,reply]){if(!n||!COMMENT[n])continue;const [a,d]=COMMENT[n],s=ac.createBufferSource(),g=ac.createGain();s.buffer=talk;g.gain.value=.93;s.connect(g).connect(voice);s.start(t,a,d);commentSources.push(s);s.onended=()=>{commentSources=commentSources.filter(x=>x!==s)};commentHistory.push(n);t+=d+.24}commentHistory=commentHistory.slice(-40);commentUntil=t;this.duck(.30,t-now);return true},
 newCue(name,to){if(!fxNew||!NEWFX[name]||ac.state!=='running')return false;const [a,d]=NEWFX[name],s=ac.createBufferSource(),g=ac.createGain();s.buffer=fxNew;g.gain.value=to==='ui'?.52:.86;s.connect(g).connect(bus[to]);s.start(ac.currentTime,a,d);return true},
 get playing(){return playing?{name:current,recorded:!!playing.s.buffer.recorded,sources:1}:null},get cached(){return Object.keys(loops)},get volumes(){return {...vol}},get graph(){return {master,bus,music,dip}},
 get state(){return ac?.state},get context(){return ac},themes:Object.keys(THEMES),render:n=>render(n),
 // `files` returns the bytes of an asset by name; everything is decoded after the first tap has unlocked audio
 start(files){if(ac)return;try{get=files;ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=muted?0:.80;const lim=ac.createDynamicsCompressor();lim.threshold.value=-8;lim.ratio.value=8;lim.attack.value=.002;lim.release.value=.16;
   // whatever still gets past the limiter is rounded off instead of crackling
   const soft=ac.createWaveShaper(),curve=new Float32Array(4097);for(let i=0;i<4097;i++){const x=(i/2048-1)*4;curve[i]=Math.abs(x)<.7?x:Math.sign(x)*(.7+.27*Math.tanh((Math.abs(x)-.7)/.27))}soft.curve=curve;const down=ac.createGain();down.gain.value=.25;
   master.connect(lim).connect(down).connect(soft).connect(ac.destination);
   for(const k in vol){bus[k]=ac.createGain();bus[k].gain.value=vol[k];bus[k].connect(master)}
   dip=ac.createGain();dip.connect(bus.music);music=ac.createGain();music.gain.value=0;music.connect(dip);voice=bus.voice;bed=ac.createGain();bed.gain.value=.12;bed.connect(bus.crowd);
   noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const read=n=>Promise.resolve(get(n)).then(decode),loop=(b,a,e,g)=>{const s=ac.createBufferSource(),v=ac.createGain();v.gain.value=g;s.buffer=b;s.loop=true;s.loopStart=a;s.loopEnd=e;s.connect(v).connect(bed);s.start(0,a)};
   read('voice.mp3').then(b=>{clips=b;const [a,n]=VOICE.bed;loop(b,a,a+n,.7)}).catch(e=>console.warn('voices unavailable',e));
   read('audio/commentary.mp3').then(b=>talk=b).catch(e=>console.warn('commentary unavailable',e));
   read('audio/elevenfx.mp3').then(b=>fxNew=b).catch(e=>console.warn('new effects unavailable',e));
   read('audio/sfx.mp3').then(b=>cues=b).catch(e=>console.warn('effects unavailable',e));
   loadTrack('crowd').then(b=>loop(b,b.from,b.duration,.55)).catch(e=>console.warn('crowd unavailable',e))}catch(e){console.warn(e);ac=null}},
 resume(){if(ac&&ac.state!=='running')ac.resume().catch(()=>{})},suspend(){ac?.suspend().catch(()=>{})},
 mute(m){muted=m;if(master)master.gain.value=m?0:.80},
 // how loud the hall is, 0 to 1
 crowd(k){wanted=k;if(!bed)return;const g=bed.gain,to=.05+clampv(k,0,1.2)*.34;g.value+=(to-g.value)*.06},
 // play a recorded line; returns its spoken length so calls can be queued
 say(name,{gain=1,delay=0,rate=1}={}){const v=VOICE[name];if(!v)return 0;if(clips&&ac.state==='running'){if(!name.startsWith('c_')){this.stopComment();announcerUntil=Math.max(announcerUntil,ac.currentTime+delay+v[1]/rate)}const s=ac.createBufferSource(),g=ac.createGain();s.buffer=clips;s.playbackRate.value=rate;g.gain.value=gain;s.connect(g).connect(name.startsWith('c_')?bus.crowd:voice);s.start(ac.currentTime+delay,v[0],v[1]);if(!name.startsWith('c_')){announcerSources.push(s);s.onended=()=>{announcerSources=announcerSources.filter(x=>x!==s)}}
   // lower the music under the announcer
   if(!name.startsWith('c_')&&music){const t=ac.currentTime+delay;dip.gain.setTargetAtTime(.32,t,.06);dip.gain.setTargetAtTime(1,t+Math.max(.05,v[1]-.25),.32)}}return (v[1]-1.15)/rate},
 // keeps at most three tracks decoded: what is playing, and what comes next
 prepare(name){if(!ac)return;if(loops[name]){const b=loops[name];delete loops[name];loops[name]=b;return Promise.resolve()}return rendering[name]??=loadTrack(name).catch(e=>{console.warn('track '+name,e);return render(THEMES[name]?name:'vex')}).then(b=>{loops[name]=b;const k=Object.keys(loops);if(k.length>3)delete loops[k.find(x=>x!==current&&x!==name)]}).catch(e=>console.warn('theme',e)).finally(()=>delete rendering[name])},
 // start a track from its first beat, fading out whatever was playing
 theme(name,level=.8,{fade=.25,rise=.01}={}){if(!ac)return;if(name===current){music.level=level;if(playing)playing.g.gain.setTargetAtTime(level,ac.currentTime,.12);return}this.quiet(fade);current=name;music.level=level;const id=++seq;music.gain.value=1;
  const go=()=>{if(id!==seq||current!==name||!loops[name]||playing)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime,b=loops[name];s.buffer=b;s.loop=true;if(b.recorded){s.loopStart=b.from;s.loopEnd=b.duration}g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(music.level,t+Math.max(rise,.005));s.connect(g).connect(music);s.start();playing={s,g}};loops[name]?go():this.prepare(name)?.then(go)},
 quiet(fade=.3){current='';seq++;if(!playing)return;const {s,g}=playing,t=ac.currentTime;const v=g.gain.value;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(.0001,t+fade);s.stop(t+fade+.05);playing=null},
 fx(k){if(!ac||ac.state!=='running')return;const now=ac.currentTime,out=k==='tap'?bus.ui:bus.sfx,m=MIX[k],fresh=this.newCue(NEWMIX[k],k==='tap'?'ui':'sfx'),played=fresh||m&&this.cue(m[0],{gain:m[1],to:k==='tap'?'ui':'sfx'}),q=played?.26:1,tone=(f0,f1,d,type,v,at=0)=>{const o=ac.createOscillator(),g=ac.createGain(),t=now+at;o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v*q,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)},
  air=(type,hz,v,d,at=0,Q=.7)=>{const n=ac.createBufferSource(),h=ac.createGain(),f=ac.createBiquadFilter(),t=now+at;n.buffer=noise;f.type=type;f.frequency.value=hz;f.Q.value=Q;h.gain.setValueAtTime(v*q,t);h.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(f).connect(h).connect(out);n.start(t,Math.random());n.stop(t+d+.05)};
  if(fresh){if(k==='big'||k==='finisher')this.duck(k==='finisher'?.3:.5,k==='finisher'?.9:.3);return}
  switch(k){
   case'bell':for(const at of [0,.22,.44])for(const [r,v,d] of [[1,.20,1.1],[2.4,.09,.7],[3.9,.05,.4]])tone(760*r,752*r,d,'sine',v,at);break;
   case'hit':tone(150,36,.16,'sine',.7);air('lowpass',2600,.4,.12);break;
   case'big':this.duck(.5,.3);tone(95,24,.55,'sine',1);air('lowpass',1800,.8,.4);tone(210,60,.12,'triangle',.4);break;
   case'tap':if(!played)tone(900,700,.05,'triangle',.2);break;
   case'finisher':this.duck(.3,.9);if(!played){tone(70,24,.9,'sine',1);air('lowpass',1500,1,.7)}break;
   case'power':if(!played)tone(330,990,.4,'sawtooth',.1);break;
   case'swirl':for(let i=0;i<3;i++)air('bandpass',620+i*260,.34,.30,i*.22,1.6);break;
   case'gate':tone(520,1050,.18,'sine',.2);break;
   case'warn':tone(130,190,.25,'sawtooth',.12);break;
   case'win':tone(740,1174,.5,'triangle',.25);break;
   case'chair':for(const [f,v] of [[410,.30],[987,.22],[1720,.16],[2630,.10]])tone(f,f*.97,.42,'square',v*.5);air('bandpass',2400,.9,.10);tone(120,40,.2,'sine',.8);break;
   case'cage':for(const [f,v] of [[182,.3],[301,.22],[544,.16],[903,.1]])tone(f,f*.98,.7,'triangle',v);for(let i=0;i<6;i++)air('bandpass',3200+i*300,.30/(i+1),.09,i*.055,4);break;
   case'whoosh':air('bandpass',900,.5,.35,0,1.2);break;
   case'vanish':tone(900,90,.6,'sine',.22);air('highpass',3000,.25,.6);break;
   case'appear':tone(80,640,.28,'sawtooth',.10);air('bandpass',1200,.4,.3);break;
   case'pyro':air('lowpass',1300,1,.8);air('highpass',4200,.35,1.2,.05);tone(70,28,.6,'sine',.9);break;
   case'counter':tone(340,1360,.14,'square',.10);tone(1360,2040,.22,'triangle',.18,.09);air('highpass',5000,.2,.15);break;
   case'slap':air('bandpass',2100,1,.07);tone(260,120,.06,'triangle',.3)}}};
