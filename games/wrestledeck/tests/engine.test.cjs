const {test}=require('node:test');
const assert=require('node:assert/strict');
const E=require('../engine.js');
const seq=(...values)=>()=>values.shift()??0;

test('the complete owner roster, stat order and signatures are preserved',()=>{
 const expected=[
  ['bobby',70,40,35,65,'Lunch Pail Slam','power',25],
  ['doctor',50,65,55,45,'House Call','speed',20],
  ['tommy',40,70,60,50,'Quickstep Kick','speed',25],
  ['nacho',55,45,70,50,'Cheesy Promo','charisma',25],
  ['mariposa',45,85,60,50,'Monarch Dive','speed',30],
  ['sasquatch',90,25,40,80,'Big Foot Stomp','power',30],
  ['rusty',65,55,75,60,'Lasso Lariat','charisma',30],
  ['baron',75,35,80,60,'Sizzle Spotlight','charisma',35],
  ['madame',70,70,75,65,'Chaos Theory','speed',35],
  ['luna',80,75,85,78,'Moonlight Submission','stamina',40],
  ['boss',92,60,80,90,'Game Over Powerbomb','power',40],
 ];
 assert.equal(E.roster.length,11);
 for(const [id,...values] of expected){const w=E.byId[id];assert.deepEqual([...Object.values(w.stats),w.special,w.stat,w.boost],values);}
 assert.deepEqual(E.tiers.map(t=>E.roster.filter(w=>w.rarity===t).length),[4,3,2,2]);
});
test('rarity boundaries exactly implement 60/25/12/3 and select uniformly inside each tier',()=>{
 for(const [roll,tier] of [[0,'common'],[.59999,'common'],[.60,'rare'],[.84999,'rare'],[.85,'epic'],[.96999,'epic'],[.97,'legendary'],[.999999,'legendary']]){
  assert.equal(E.byId[E.draw(seq(roll,.5))].rarity,tier);
 }
 for(const [i,roll] of [0,.6,.85,.97].entries()){
  const group=E.roster.filter(w=>w.rarity===E.tiers[i]);
  for(let n=0;n<group.length;n++)assert.equal(E.draw(seq(roll,(n+.5)/group.length)),group[n].id);
 }
});
test('pack purchase is atomic, charges once, persists an unrevealed result and tracks duplicates',()=>{
 const old=E.initial(),s=E.openPack(old,seq(0,0));
 assert.equal(s.coins,300);assert.equal(s.owned.bobby,2);assert.equal(s.pending,'bobby');assert.equal(s.packs,1);
 assert.equal(old.coins,450);assert.equal(old.owned.bobby,1);
 assert.throws(()=>E.openPack(s));
 assert.deepEqual(E.validate(JSON.parse(JSON.stringify(s))),s);
 assert.throws(()=>E.openPack({...old,coins:149}));
});
test('lineups reject duplicates, unowned wrestlers and missing slots',()=>{
 const s=E.initial();
 assert.throws(()=>E.setDeck(s,['bobby','bobby','tommy']));
 assert.throws(()=>E.setDeck(s,['boss','doctor','tommy']));
 assert.throws(()=>E.setDeck(s,['bobby']));
 assert.deepEqual(E.setDeck(s,['nacho','bobby','doctor']).deck,['nacho','bobby','doctor']);
});
test('signatures multiply base stats without capping at 100; cannot boost unrelated stats',()=>{
 let s=E.initial();s.owned.boss=1;s.deck=['boss','doctor','tommy'];
 s=E.start(s,seq(0,0,0));
 let duel=E.duel(s,'boss','power',true,()=>1);
 assert.equal(duel.battle.rounds[0].pv,92*1.4);
 assert.equal(duel.battle.rounds[0].result,1);
 duel=E.duel(s,'boss','speed',true,()=>1);
 assert.equal(duel.battle.rounds[0].pv,60);assert.equal(duel.battle.rounds[0].special,false);
});
test('a wrestler cannot play twice and a match cannot end early or award coins twice',()=>{
 let s=E.start(E.initial(),seq(0,0,0));
 s=E.duel(s,'bobby','power',true,()=>1);
 assert.throws(()=>E.duel(s,'bobby','power',true));assert.throws(()=>E.finish(s));
 s=E.duel(s,'doctor','speed',true,()=>1);
 s=E.duel(s,'tommy','speed',true,()=>1);
 assert.throws(()=>E.duel(s,'nacho','charisma'));
 assert.deepEqual(E.validate(JSON.parse(JSON.stringify(s))),s);
 const end=E.finish(s);assert.equal(end.result,'win');assert.equal(end.reward,100);assert.equal(end.state.coins,550);assert.equal(end.state.wins,1);
 assert.throws(()=>E.finish(end.state));
});
test('ties, losses and their rewards are distinct',()=>{
 let s=E.start(E.initial(),seq(0,0,0));
 for(const id of s.battle.player)s=E.duel(s,id,'power',false,()=>1);
 let end=E.finish(s);assert.equal(end.result,'draw');assert.equal(end.reward,60);assert.equal(end.state.draws,1);
 s=E.start(E.initial(),seq(.99,.99,.99));
 for(const id of s.battle.player)s=E.duel(s,id,'power',false,()=>0);
 end=E.finish(s);assert.equal(end.result,'loss');assert.equal(end.reward,35);assert.equal(end.state.losses,1);
});
test('active matches resume exactly, survive lineup edits and reject corrupt round scores',()=>{
 let s=E.start(E.initial(),seq(0,0,0));
 s=E.duel(s,'bobby','power',true,()=>1);
 s=E.setDeck(s,['nacho','doctor','tommy']);
 const resumed=E.validate(JSON.parse(JSON.stringify(s)));
 assert.equal(resumed.battle.player[0],'bobby');assert.equal(resumed.deck[0],'nacho');assert.equal(E.start(resumed),resumed);
 const corrupt=structuredClone(s);corrupt.battle.rounds[0].pv='bad';assert.throws(()=>E.validate(corrupt));
 assert.throws(()=>E.validate({...s,coins:-1}));assert.throws(()=>E.validate({...s,owned:{unknown:1}}));
});
