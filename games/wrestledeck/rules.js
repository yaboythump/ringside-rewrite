'use strict';
const WrestleGame = (() => {
  const legacy = typeof module !== 'undefined' ? require('./engine.js') : WrestleDeck;
  const {roster, byId, stats, tiers, odds, draw, rand} = legacy;
  const styles = {bobby:'brawler',doctor:'flyer',tommy:'flyer',nacho:'showman',mariposa:'flyer',sasquatch:'brawler',rusty:'showman',baron:'showman',madame:'flyer',luna:'technician',boss:'brawler'};
  const challenges = [
    {name:'Heavy Hitters',stats:['power'],move:'POWER SLAM'},
    {name:'High Flyers',stats:['speed'],move:'TOP ROPE DIVE'},
    {name:'Own the Crowd',stats:['charisma'],move:'CROWD TAKEOVER'},
    {name:'Last One Standing',stats:['stamina'],move:'SUBMISSION HOLD'},
    {name:'Ring Generals',stats:['power','stamina'],move:'MAIN EVENT BRAWL'},
    {name:'Show Stoppers',stats:['speed','charisma'],move:'SPOTLIGHT STRIKE'},
  ];
  const tour = [
    {name:'Opening Bell',rival:'The Local Circuit',deck:['bobby','doctor','tommy','nacho']},
    {name:'Big Country',rival:'Rusty Rodeo',deck:['rusty','bobby','tommy','nacho']},
    {name:'Into the Wild',rival:'Sasquatch Steve',deck:['sasquatch','doctor','rusty','bobby']},
    {name:'Taking Flight',rival:'Mariposa Blaze',deck:['mariposa','tommy','doctor','rusty']},
    {name:'Royal Treatment',rival:'Baron Von Bacon',deck:['baron','rusty','nacho','sasquatch']},
    {name:'Chaos Reigns',rival:'Madame Mayhem',deck:['madame','mariposa','baron','doctor']},
    {name:'Under the Moon',rival:'Luna Lockjaw',deck:['luna','madame','rusty','sasquatch']},
    {name:'The Final Boss',rival:'The Final Boss',deck:['boss','luna','madame','baron']},
  ];
  const clone = s => structuredClone(s);
  const int = (n,max=1e9) => Number.isSafeInteger(n)&&n>=0&&n<=max;
  const pick = (xs,rng=rand) => xs[Math.min(xs.length-1,Math.floor(rng()*xs.length))];
  const level = c => Math.min(c?.pro?10:5,1+Math.floor((c?.xp||0)/20));
  const cardState = (s,id) => s.cards[id] || {xp:0,pro:false};
  const effective = (s,id,stat) => byId[id].stats[stat]*(1+(level(cardState(s,id))-1)*.04)*(cardState(s,id).pro?1.15:1);
  const rating = (s,id) => Math.round(stats.reduce((n,k)=>n+effective(s,id,k),0)/4);
  function initial() {
    const s=legacy.initial();
    return {...s,version:2,deck:['bobby','doctor','tommy','nacho'],cards:Object.fromEntries(Object.keys(s.owned).map(id=>[id,{xp:0,pro:false}])),picks:2,board:null,tourStage:0,notice:'Welcome to Main Event. You have four starters, 450 coins and two draft picks.',seenIntro:false};
  }
  function migrate(old) {
    legacy.validate(old);
    const s={...clone(old),version:2,cards:Object.fromEntries(Object.keys(old.owned).map(id=>[id,{xp:0,pro:false}])),picks:2,board:null,tourStage:0,notice:'Main Event upgrade: your collection, coins and record are here. Two welcome draft picks added.',seenIntro:false};
    const fourth=Object.keys(old.owned).find(id=>!s.deck.includes(id));
    if(fourth)s.deck.push(fourth);
    else {const extra=roster.find(w=>w.rarity==='common'&&!s.deck.includes(w.id)).id;s.owned[extra]=(s.owned[extra]||0)+1;s.cards[extra]={xp:0,pro:false};s.deck.push(extra);}
    if(old.battle) {
      if(old.battle.rounds.length===3) {
        const end=legacy.finish(old);s.coins=end.state.coins;s.wins=end.state.wins;s.losses=end.state.losses;s.draws=end.state.draws;s.history=end.state.history;
        s.notice+=' Your completed beta match reward was collected.';
      } else {s.coins+=35;s.notice+=' Your unfinished beta match was converted into a 35-coin credit.';}
      s.battle=null;
    }
    return s;
  }
  function validate(input) {
    if(input?.version===1)return validate(migrate(input));
    const s=input;
    if(!s||s.version!==2||!['coins','wins','losses','draws','packs','picks'].every(k=>int(s[k]))||!int(s.tourStage,8)||typeof s.sound!=='boolean')throw Error('Invalid career save.');
    if(!s.owned||Object.keys(s.owned).length<4||Object.entries(s.owned).some(([id,n])=>!Object.hasOwn(byId,id)||!int(n,1e6)||n<1))throw Error('Invalid collection.');
    if(!s.cards||Object.keys(s.owned).some(id=>!s.cards[id]||!int(s.cards[id].xp,180)||typeof s.cards[id].pro!=='boolean'))throw Error('Invalid training data.');
    if(!Array.isArray(s.deck)||s.deck.length!==4||new Set(s.deck).size!==4||s.deck.some(id=>!s.owned[id]))throw Error('Choose four different owned cards.');
    if(s.pending!==null&&!Object.hasOwn(s.owned,s.pending))throw Error('Invalid pack reveal.');
    if(!Array.isArray(s.history)||s.history.length>20||s.history.some(h=>!['win','loss','draw'].includes(h.result)||!int(h.reward)||typeof h.date!=='string'))throw Error('Invalid record.');
    if(s.board&&(!Array.isArray(s.board.cards)||s.board.cards.length!==12||s.board.cards.some(id=>!Object.hasOwn(byId,id))||!Array.isArray(s.board.used)||new Set(s.board.used).size!==s.board.used.length||s.board.used.some(n=>!int(n,11))))throw Error('Invalid draft board.');
    if(s.battle) {
      const b=s.battle;
      if(!['quick','tour'].includes(b.mode)||!int(b.stage,7)||!Array.isArray(b.player)||b.player.length!==4||new Set(b.player).size!==4||b.player.some(id=>!s.owned[id])||!Array.isArray(b.cpu)||b.cpu.length!==4||new Set(b.cpu).size!==4||b.cpu.some(id=>!Object.hasOwn(byId,id))||!Array.isArray(b.events)||b.events.length!==4||b.events.filter(e=>e.tag).length!==1||!Array.isArray(b.rounds)||b.rounds.length>4||typeof b.awaiting!=='boolean'||!int(b.momentum,2)||!b.training)throw Error('Invalid arena save.');
      b.events.forEach(e=>{if(!Array.isArray(e.stats)||!e.stats.length||e.stats.some(k=>!stats.includes(k))||typeof e.tag!=='boolean'||!Array.isArray(e.cpuIds)||e.cpuIds.length!==(e.tag?2:1)||new Set(e.cpuIds).size!==e.cpuIds.length||e.cpuIds.some(id=>!b.cpu.includes(id))||typeof e.cpuSpecial!=='boolean')throw Error('Invalid match card.');});
      b.rounds.forEach((r,i)=>{
        const event=b.events[i];
        if(!Array.isArray(r.ids)||r.ids.length!==(event.tag?2:1)||new Set(r.ids).size!==r.ids.length||r.ids.some(id=>!b.player.includes(id))||typeof r.special!=='boolean'||![-1,0,1].includes(r.result)||!Number.isFinite(r.pScore)||!Number.isFinite(r.cScore)||JSON.stringify(r.cpuIds)!==JSON.stringify(event.cpuIds)||JSON.stringify(r.event)!==JSON.stringify(event)||r.cpuSpecial!==event.cpuSpecial)throw Error('Invalid match result.');
        for(const id of [...b.player,...b.cpu]){const c=(b.player.includes(id)?b.training:b.cpuTraining)[id];if(!c||!int(c.xp,180)||typeof c.pro!=='boolean')throw Error('Invalid match training.');}
        const prior=b.rounds.slice(0,i),p=score(s,r.ids,event,prior,r.special,false,b.training),c=score(s,r.cpuIds,event,prior,r.cpuSpecial,true,b.cpuTraining);
        if(r.pScore!==p||r.cScore!==c||r.result!==Math.sign(Math.round(p*100)-Math.round(c*100)))throw Error('Invalid arena score.');
      });
      if(b.awaiting&&!b.rounds.length)throw Error('Invalid round transition.');
    }
    return clone(s);
  }
  function gain(s,id) {s.owned[id]=(s.owned[id]||0)+1;s.cards[id]??={xp:0,pro:false};}
  function openPack(s,rng=rand) {
    if(s.coins<150)throw Error('You need 150 coins. Play a match to earn more.');
    if(s.pending)throw Error('Finish revealing your current card.');
    const n=clone(s),id=draw(rng);n.coins-=150;n.packs++;gain(n,id);n.pending=id;return n;
  }
  function draft(s,index,rng=rand) {
    if(s.picks<1)throw Error('Earn draft picks in the arena.');
    if(!int(index,11))throw Error('Choose a card on the board.');
    const n=clone(s);
    if(!n.board||n.board.used.length===12)n.board={cards:Array.from({length:12},()=>draw(rng)),used:[]};
    if(n.board.used.includes(index))throw Error('That card has already been drafted.');
    n.picks--;n.board.used.push(index);const id=n.board.cards[index];gain(n,id);return {state:n,id};
  }
  function setDeck(s,deck) {return validate({...s,deck});}
  function train(s,id) {
    if(!s.owned[id])throw Error('Collect this wrestler first.');
    const c=cardState(s,id),cap=c.pro?10:5,l=level(c),cost=l*60;
    if(l>=cap)throw Error(c.pro?'This Pro card is fully trained.':'Maximum level. Combine a duplicate to go Pro.');
    if(s.coins<cost)throw Error(`Training costs ${cost} coins.`);
    const n=clone(s);n.coins-=cost;n.cards[id].xp=l*20;return n;
  }
  function combine(s,id) {
    if(!s.owned[id]||s.owned[id]<2)throw Error('You need two copies of this wrestler.');
    if(cardState(s,id).pro)throw Error('This wrestler is already Pro.');
    if(level(cardState(s,id))<5)throw Error('Train this wrestler to level 5 before combining.');
    const n=clone(s);n.owned[id]--;n.cards[id].pro=true;return n;
  }
  function chemistry(ids) {
    if(ids.length<2)return 0;
    const a=styles[ids[0]],b=styles[ids[1]];
    if(a===b)return .12;
    if(['brawler/flyer','flyer/brawler','showman/technician','technician/showman'].includes(a+'/'+b))return .08;
    return 0;
  }
  function fatigue(rounds,id,cpu=false) {
    const uses=rounds.filter(r=>(cpu?r.cpuIds:r.ids).includes(id)).length;
    return Math.max(.64,1-uses*.12);
  }
  function score(s,ids,event,rounds,special=false,cpu=false,training=null) {
    const profile=training?{cards:training}:s;
    const base=ids.reduce((sum,id)=>sum+event.stats.reduce((n,k)=>n+effective(profile,id,k)*(special&&byId[id].stat===k?1+byId[id].boost/100:1),0)/event.stats.length*fatigue(rounds,id,cpu),0);
    return Math.round(base*(1+chemistry(ids))*100)/100;
  }
  function start(s,mode='quick',rng=rand) {
    if(s.battle)return s;
    if(!['quick','tour'].includes(mode))throw Error('Choose an arena mode.');
    const n=clone(s),stage=Math.min(7,s.tourStage),training=clone(s.cards);
    let cpu;
    if(mode==='tour')cpu=[...tour[stage].deck];
    else {
      const avg=s.deck.reduce((sum,id)=>sum+rating(s,id),0)/4;
      const pool=roster.filter(w=>Object.values(w.stats).reduce((a,b)=>a+b,0)/4<=avg+12).map(w=>w.id);
      cpu=[];while(cpu.length<4){const id=pick(pool,rng);cpu.push(id);pool.splice(pool.indexOf(id),1);}
    }
    const cpuTraining=Object.fromEntries(cpu.map(id=>[id,{xp:mode==='tour'?Math.min(60,stage*8):Math.min(60,Math.max(0,Math.round(s.deck.reduce((a,k)=>a+cardState(s,k).xp,0)/4)-10)),pro:false}]));
    const tagIndex=Math.min(3,Math.floor(rng()*4));
    const eventPool=[...challenges];const events=[];const prior=[];let cpuMomentum=2;
    for(let i=0;i<4;i++) {
      const raw=pick(eventPool,rng);eventPool.splice(eventPool.indexOf(raw),1);
      const event={...clone(raw),tag:i===tagIndex};
      const options=event.tag?cpu.flatMap((a,j)=>cpu.slice(j+1).map(b=>[a,b])):cpu.map(id=>[id]);
      options.sort((a,b)=>score(n,b,event,prior,false,true,cpuTraining)-score(n,a,event,prior,false,true,cpuTraining));
      event.cpuIds=options[0];event.cpuSpecial=cpuMomentum>0&&event.cpuIds.some(id=>event.stats.includes(byId[id].stat));
      if(event.cpuSpecial)cpuMomentum--;
      events.push(event);prior.push({cpuIds:event.cpuIds});
    }
    n.battle={mode,stage,player:[...s.deck],cpu,training,cpuTraining,events,rounds:[],momentum:2,awaiting:false};return n;
  }
  function play(s,ids,special=false) {
    const b=s.battle;if(!b||b.rounds.length>=4||b.awaiting)throw Error('Finish the current bout first.');
    const e=b.events[b.rounds.length];
    if(!Array.isArray(ids)||ids.length!==(e.tag?2:1)||new Set(ids).size!==ids.length||ids.some(id=>!b.player.includes(id)))throw Error(e.tag?'Choose two wrestlers for this tag match.':'Choose one wrestler.');
    if(special&&(b.momentum<1||!ids.some(id=>e.stats.includes(byId[id].stat))))throw Error('Your signature needs momentum and a matching challenge stat.');
    const n=clone(s),r={ids:[...ids],cpuIds:[...e.cpuIds],special:Boolean(special),cpuSpecial:e.cpuSpecial,event:clone(e)};
    r.pScore=score(n,ids,e,b.rounds,special,false,b.training);r.cScore=score(n,e.cpuIds,e,b.rounds,e.cpuSpecial,true,b.cpuTraining);r.result=Math.sign(Math.round(r.pScore*100)-Math.round(r.cScore*100));
    if(special)n.battle.momentum--;
    n.battle.rounds.push(r);n.battle.awaiting=true;return n;
  }
  function advance(s) {if(!s.battle?.awaiting)throw Error('No bout result to advance.');const n=clone(s);n.battle.awaiting=false;return n;}
  function points(rounds) {return rounds.reduce((p,r)=>{if(r.result>0)p[0]+=r.event.tag?2:1;if(r.result<0)p[1]+=r.event.tag?2:1;return p;},[0,0]);}
  function finish(s,date=new Date().toISOString()) {
    if(!s.battle||s.battle.rounds.length!==4||s.battle.awaiting)throw Error('Complete all four bouts first.');
    const n=clone(s),b=n.battle,p=points(b.rounds),result=p[0]>p[1]?'win':p[0]<p[1]?'loss':'draw';
    let reward={win:120,loss:50,draw:70}[result];const picks=result==='win'?2:1;let bonus=0;
    if(result==='win'&&b.mode==='tour'&&s.tourStage===b.stage&&s.tourStage<8){bonus=150+b.stage*25;n.tourStage++;}
    n.coins+=reward+bonus;n.picks+=picks;n[result==='win'?'wins':result==='loss'?'losses':'draws']++;
    const used=new Set(b.rounds.flatMap(r=>r.ids));
    const trained=[];for(const id of used){const old=level(n.cards[id]);n.cards[id].xp=Math.min(n.cards[id].pro?180:80,n.cards[id].xp+(result==='win'?10:6));if(level(n.cards[id])>old)trained.push(id);}
    n.history.unshift({result,reward:reward+bonus,date});n.history=n.history.slice(0,20);n.battle=null;
    return {state:n,result,reward,bonus,picks,trained,points:p};
  }
  return {roster,byId,stats,tiers,odds,styles,challenges,tour,rand,draw,initial,migrate,validate,level,cardState,effective,rating,openPack,draft,setDeck,train,combine,chemistry,fatigue,score,start,play,advance,points,finish};
})();
if(typeof module!=='undefined')module.exports=WrestleGame;
