const {test}=require('node:test');
const assert=require('node:assert/strict');
const G=require('../rules.js'),Old=require('../engine.js');
const rng=()=>0.25;
function complete(s,choose=b=>b.player.slice(0,b.events[b.rounds.length].tag?2:1)){
 s=G.start(s,'quick',rng);
 for(let i=0;i<4;i++){s=G.play(s,choose(s.battle));s=G.validate(JSON.parse(JSON.stringify(s)));s=G.advance(s);}
 return s;
}
test('migration keeps collection, duplicates, coins, record and pending packs; welcome picks do not repeat',()=>{
 const old=Old.initial();old.coins=321;old.owned.boss=2;old.pending='boss';old.wins=4;
 const s=G.validate(old);assert.equal(s.version,2);assert.equal(s.coins,321);assert.equal(s.owned.boss,2);assert.equal(s.pending,'boss');assert.equal(s.wins,4);assert.equal(s.deck.length,4);assert.equal(s.picks,2);
 assert.deepEqual(G.validate(s),s);
 const three=Old.initial();delete three.owned.bobby;three.deck=['nacho','doctor','tommy'];
 assert.equal(new Set(G.validate(three).deck).size,4);
});
test('legacy completed matches receive their original reward once; interrupted matches get a documented credit',()=>{
 let old=Old.start(Old.initial(),()=>0);old=Old.duel(old,'bobby','power',true,()=>1);
 assert.equal(G.validate(old).coins,485);
 old=Old.duel(old,'doctor','speed',true,()=>1);old=Old.duel(old,'tommy','speed',true,()=>1);
 const expected=Old.finish(old),s=G.validate(old);assert.equal(s.coins,expected.state.coins);assert.equal(s.wins,expected.state.wins);assert.equal(s.battle,null);
 assert.equal(G.validate(s).coins,s.coins);
});
test('a contest deals three singles, one two-point tag bout and a fixed rival plan before selection',()=>{
 const s=G.start(G.initial(),'quick',rng),b=s.battle;
 assert.equal(b.events.length,4);assert.equal(b.events.filter(e=>e.tag).length,1);assert.equal(b.cpu.length,4);assert.equal(new Set(b.cpu).size,4);
 assert.equal(b.events.filter(e=>!e.tag).length,3);assert.equal(b.momentum,2);
 const original=JSON.stringify(b.events);
 const e=b.events[0],ids=b.player.slice(0,e.tag?2:1),next=G.play(s,ids);
 assert.equal(JSON.stringify(next.battle.events),original);
 assert.throws(()=>G.play(next,ids));
 assert.throws(()=>G.finish(next));
});
test('signature boosts only its specified stat and charges momentum once',()=>{
 let s=G.start(G.initial(),'quick',()=>0);
 // First dealt event is Power; Bobby's signature is eligible.
 const e=s.battle.events[0],ids=e.tag?['bobby','doctor']:['bobby'];
 const base=G.score(s,ids,e,[],false,false,s.battle.training);
 const boosted=G.score(s,ids,e,[],true,false,s.battle.training);
 assert.ok(boosted>base);assert.equal(G.play(s,ids,true).battle.momentum,1);
 const raw=G.initial();assert.equal(G.effective(raw,'bobby','power'),70);assert.equal(G.effective(raw,'bobby','speed'),40);
 const event={stats:['power']};assert.equal(G.score(raw,['bobby'],event,[],true),87.5);
 assert.throws(()=>G.play({...s,battle:{...s.battle,momentum:0}},ids,true));
});
test('tag chemistry and fatigue change the score without modifying owner base stats',()=>{
 const s=G.initial(),event={stats:['power']};
 assert.equal(G.chemistry(['doctor','tommy']),.12);assert.equal(G.chemistry(['bobby','doctor']),.08);assert.equal(G.chemistry(['bobby','nacho']),0);
 assert.equal(G.score(s,['bobby'],event,[{ids:['bobby']}]),61.6);
 assert.equal(G.fatigue(Array.from({length:20},()=>({ids:['bobby']})),'bobby'),.64);
 assert.equal(G.score(s,['doctor','tommy'],event,[]),100.8);assert.equal(G.byId.bobby.stats.power,70);
});
test('training and duplicate combination have real costs, limits and Pro progression',()=>{
 let s=G.initial();const trained=G.train(s,'bobby');assert.equal(trained.coins,390);assert.equal(G.level(trained.cards.bobby),2);assert.equal(G.effective(trained,'bobby','power'),72.8);
 assert.throws(()=>G.combine(s,'bobby'));s.owned.bobby=2;s.cards.bobby.xp=80;
 const pro=G.combine(s,'bobby');assert.equal(pro.owned.bobby,1);assert.equal(pro.cards.bobby.pro,true);assert.equal(G.level(pro.cards.bobby),5);assert.ok(G.effective(pro,'bobby','power')>G.effective(s,'bobby','power'));
 assert.throws(()=>G.combine(pro,'bobby'));pro.coins=10000;const next=G.train(pro,'bobby');assert.equal(G.level(next.cards.bobby),6);
 s.cards.bobby.xp=80;assert.throws(()=>G.train(s,'bobby'));assert.throws(()=>G.train({...s,coins:0},'doctor'));
});
test('four-bout rewards and XP are collected once; draws and losses still earn draft picks',()=>{
 const s=complete(G.initial()),before=s.coins,end=G.finish(s);
 assert.equal(end.state.battle,null);assert.equal(end.state.coins,before+end.reward);assert.equal(end.state.picks,2+end.picks);assert.equal(end.state.history.length,1);
 assert.equal(end.state.wins+end.state.losses+end.state.draws,1);assert.throws(()=>G.finish(end.state));assert.ok(Object.values(end.state.cards).some(c=>c.xp>0));
});
test('tour first-win bonus and stage advancement happen once',()=>{
 let s=G.initial();s.tourStage=0;s.owned.boss=1;s.cards.boss={xp:180,pro:true};s.owned.luna=1;s.cards.luna={xp:180,pro:true};s.deck=['boss','luna','doctor','tommy'];
 s=G.start(s,'tour',rng);for(let i=0;i<4;i++){s=G.play(s,s.battle.events[i].tag?['boss','luna']:['boss']);s=G.advance(s);}
 const end=G.finish(s);assert.equal(end.result,'win');assert.equal(end.bonus,150);assert.equal(end.state.tourStage,1);assert.equal(end.state.coins,720);
});
test('draft board is dealt once, spends one pick and never repeats a revealed slot',()=>{
 const s=G.initial(),d=G.draft(s,3,rng);assert.equal(d.state.picks,1);assert.equal(d.state.board.used[0],3);assert.equal(d.state.board.cards.length,12);
 assert.equal(Object.values(d.state.owned).reduce((a,b)=>a+b,0),5);assert.throws(()=>G.draft(d.state,3));
 const before=JSON.stringify(d.state.board.cards),second=G.draft(d.state,8,()=>.99);assert.equal(JSON.stringify(second.state.board.cards),before);assert.equal(second.state.picks,0);assert.throws(()=>G.draft(second.state,9));
 assert.deepEqual(G.validate(JSON.parse(JSON.stringify(second.state))),second.state);
});
test('pack rarity odds stay unchanged and pack spending is atomic',()=>{
 let s=G.initial();const n=G.openPack(s,()=>.99);assert.equal(G.byId[n.pending].rarity,'legendary');assert.equal(n.coins,300);assert.equal(s.coins,450);assert.throws(()=>G.openPack(n));
 assert.deepEqual(G.odds,[60,25,12,3]);
});
test('in-progress contests keep frozen training, resume at results and reject corrupted scores',()=>{
 let s=G.start(G.initial(),'quick',rng);const b=s.battle,ids=b.player.slice(0,b.events[0].tag?2:1);s=G.play(s,ids);
 const saved=G.validate(JSON.parse(JSON.stringify(s)));assert.equal(saved.battle.awaiting,true);assert.equal(saved.battle.rounds.length,1);
 const changed=G.train(saved,'bobby');assert.deepEqual(changed.battle.training,saved.battle.training);
 const bad=structuredClone(saved);bad.battle.rounds[0].pScore+=1;assert.throws(()=>G.validate(bad));
 assert.throws(()=>G.setDeck(saved,['bobby','bobby','tommy','nacho']));
});
