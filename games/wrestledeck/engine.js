'use strict';
const WrestleDeck = (() => {
  const stats = ['power', 'speed', 'charisma', 'stamina'];
  const tiers = ['common', 'rare', 'epic', 'legendary'];
  const odds = [60, 25, 12, 3];
  const rows = [
    ['bobby','Iron Bobby Callahan','common',[70,40,35,65],'Lunch Pail Slam','power',25,'#b7bbc9','steel'],
    ['doctor','Doctor Dropkick','common',[50,65,55,45],'House Call','speed',20,'#57d8d0','doctor'],
    ['tommy','Tommy Two-Step','common',[40,70,60,50],'Quickstep Kick','speed',25,'#ee86c0','dancer'],
    ['nacho','Nacho Business','common',[55,45,70,50],'Cheesy Promo','charisma',25,'#f4bd54','lucha'],
    ['mariposa','Mariposa Blaze','rare',[45,85,60,50],'Monarch Dive','speed',30,'#fa8a48','butterfly'],
    ['sasquatch','Sasquatch Steve','rare',[90,25,40,80],'Big Foot Stomp','power',30,'#b98c66','beast'],
    ['rusty','Rusty Rodeo','rare',[65,55,75,60],'Lasso Lariat','charisma',30,'#dbac61','cowboy'],
    ['baron','Baron Von Bacon','epic',[75,35,80,60],'Sizzle Spotlight','charisma',35,'#ee8c9b','baron'],
    ['madame','Madame Mayhem','epic',[70,70,75,65],'Chaos Theory','speed',35,'#bc88ff','mayhem'],
    ['luna','Luna Lockjaw','legendary',[80,75,85,78],'Moonlight Submission','stamina',40,'#b8c3ff','moon'],
    ['boss','The Final Boss','legendary',[92,60,80,90],'Game Over Powerbomb','power',40,'#f0cc7c','boss'],
  ];
  const roster = rows.map(([id,name,rarity,values,special,stat,boost,color,look]) => Object.freeze({id,name,rarity,stats:Object.freeze(Object.fromEntries(stats.map((s,i)=>[s,values[i]]))),special,stat,boost,color,look}));
  const byId = Object.fromEntries(roster.map(w=>[w.id,w]));
  const rand = () => {
    if (globalThis.crypto?.getRandomValues) return globalThis.crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
    return Math.random();
  };
  const sample = (items, rng=rand) => items[Math.min(items.length-1, Math.floor(rng()*items.length))];
  function draw(rng=rand) {
    const roll=rng()*100;
    let sum=0;
    const tier=tiers.find((_,i)=>(sum+=odds[i],roll<sum)) || 'legendary';
    return sample(roster.filter(w=>w.rarity===tier),rng).id;
  }
  const initial = () => ({version:1,coins:450,owned:{bobby:1,doctor:1,tommy:1,nacho:1},deck:['bobby','doctor','tommy'],wins:0,losses:0,draws:0,packs:0,history:[],battle:null,pending:null,sound:true});
  const integer = (n,max=1e9) => Number.isSafeInteger(n)&&n>=0&&n<=max;
  function validate(s) {
    if(!s || s.version!==1 || !integer(s.coins) || !integer(s.wins) || !integer(s.losses) || !integer(s.draws) || !integer(s.packs)) throw Error('This save is not compatible.');
    if(!s.owned || !Object.keys(s.owned).length || Object.entries(s.owned).some(([id,n])=>!byId[id]||!integer(n,1e6)||n<1)) throw Error('Invalid collection.');
    if(!Array.isArray(s.deck)||s.deck.length!==3||new Set(s.deck).size!==3||s.deck.some(id=>!s.owned[id])) throw Error('Invalid lineup.');
    if(!Array.isArray(s.history)||s.history.length>20||s.history.some(h=>!['win','loss','draw'].includes(h.result)||!integer(h.reward)||typeof h.date!=='string'||h.date.length>50)) throw Error('Invalid match history.');
    if(typeof s.sound!=='boolean'||(s.pending!==null&&!s.owned[s.pending])) throw Error('Invalid settings.');
    if(s.battle) {
      const b=s.battle;
      if(!Array.isArray(b.player)||b.player.length!==3||new Set(b.player).size!==3||b.player.some(id=>!s.owned[id])||!Array.isArray(b.cpu)||b.cpu.length!==3||new Set(b.cpu).size!==3||b.cpu.some(id=>!byId[id])||!Array.isArray(b.rounds)||b.rounds.length>3) throw Error('Invalid battle.');
      b.rounds.forEach((r,i)=>{
        if(!stats.includes(r.stat)||!b.player.includes(r.player)||b.rounds.slice(0,i).some(x=>x.player===r.player)||r.cpu!==b.cpu[i]||typeof r.special!=='boolean'||typeof r.cpuSpecial!=='boolean'||![-1,0,1].includes(r.result)) throw Error('Invalid round.');
        const p=byId[r.player],c=byId[r.cpu];
        if((r.special&&r.stat!==p.stat)||(r.cpuSpecial&&r.stat!==c.stat)) throw Error('Invalid signature.');
        const pv=p.stats[r.stat]*(r.special?1+p.boost/100:1),cv=c.stats[r.stat]*(r.cpuSpecial?1+c.boost/100:1);
        if(r.pv!==pv||r.cv!==cv||r.result!==Math.sign(Math.round(pv*100)-Math.round(cv*100))) throw Error('Invalid score.');
      });
    }
    return structuredClone(s);
  }
  function openPack(s,rng=rand) {
    if(s.coins<150) throw Error('Earn more coins in the arena.');
    if(s.pending) throw Error('Reveal your current pack first.');
    const id=draw(rng), next=structuredClone(s);
    next.coins-=150; next.packs++; next.owned[id]=(next.owned[id]||0)+1; next.pending=id;
    return next;
  }
  function setDeck(s,deck) { const next={...s,deck}; return validate(next); }
  function start(s,rng=rand) {
    if(s.battle) return s;
    const pool=roster.filter(w=>s.wins>=3||['common','rare'].includes(w.rarity)).map(w=>w.id);
    const cpu=[];
    while(cpu.length<3) { const id=sample(pool,rng);cpu.push(id);pool.splice(pool.indexOf(id),1); }
    return {...structuredClone(s),battle:{player:[...s.deck],cpu,rounds:[]}};
  }
  function duel(s,id,stat,useSpecial=false,rng=rand) {
    if(!s.battle||s.battle.rounds.length===3) throw Error('No active round.');
    if(!stats.includes(stat)||!s.battle.player.includes(id)||s.battle.rounds.some(r=>r.player===id)) throw Error('Choose an unused wrestler and a stat.');
    const next=structuredClone(s),b=next.battle,p=byId[id],c=byId[b.cpu[b.rounds.length]];
    const special=Boolean(useSpecial)&&p.stat===stat;
    // Every wrestler can use their signature once, during their only duel.
    const cpuSpecial=c.stat===stat && rng()<0.65;
    const pv=p.stats[stat]*(special?1+p.boost/100:1),cv=c.stats[stat]*(cpuSpecial?1+c.boost/100:1);
    const result=Math.sign(Math.round(pv*100)-Math.round(cv*100));
    b.rounds.push({player:id,cpu:c.id,stat,special,cpuSpecial,pv,cv,result});
    return next;
  }
  function finish(s,date=new Date().toISOString()) {
    if(!s.battle||s.battle.rounds.length!==3) throw Error('Finish all three rounds first.');
    const next=structuredClone(s),points=next.battle.rounds.reduce((n,r)=>n+r.result,0);
    const result=points>0?'win':points<0?'loss':'draw',reward={win:100,loss:35,draw:60}[result];
    next[result==='win'?'wins':result==='loss'?'losses':'draws']++;
    next.coins+=reward;next.history.unshift({result,reward,date});next.history=next.history.slice(0,20);next.battle=null;
    return {state:next,result,reward};
  }
  return {stats,tiers,odds,roster,byId,rand,draw,initial,validate,openPack,setDeck,start,duel,finish};
})();
if(typeof module!=='undefined') module.exports=WrestleDeck;
