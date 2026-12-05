// Run: node tests/playability-regression.cjs [policy]
const fs=require('node:fs');
const {createBudget,seedCount}=require('./budget.cjs');
const budget=createBudget();
const path=require('node:path');
const data=fs.readFileSync(path.join(__dirname,'../js/data.js'),'utf8');
const engine=fs.readFileSync(path.join(__dirname,'../js/engine.js'),'utf8');
const fixtures=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/playability-r2-r8.json'),'utf8'));
function load(data,code) {
  return new Function('HKSound',data+'\n'+code+'\nreturn {HKData,HKRaceEngine}')(new Proxy({}, {get:()=>()=>{}}));
}
function run(E,fixture,seed,policy,difficulty='assisted') {
  budget.start();
  let out;const race=fixture.race,n=fixture.player;
  const e=new E.HKRaceEngine.RaceEngine(race,{seed,difficulty,mode:policy==='ai'?'betting':'jockey',playerHorseNum:n,onFinish:x=>out=x});
  if(policy==='ai')e.setPlaybackSpeed(4);
  let box=0,lc=0,empty=0,coreOverlap=0;
  for(let i=0;i<24000&&e.phase!=='finished';i++){
    budget.step(i);
    const p=e.getPlayerRunner();
    if(policy!=='ai'){
      if(e.phase==='gate_window'&&!e.controllers.local.gatePressed&&e.raceClockSec>0.45)e.triggerAction();
      const prog=p.x/race.distance;
      e.input.urge=policy==='spam'||(policy==='mid'&&prog>.35)||(policy==='late'&&prog>.67)||(policy==='manual'&&prog>.56);
      e.input.hold=(policy==='late'||policy==='manual')&&prog<.22;
      if(policy==='manual'){
        const nearby=e.runners.some(o=>o!==p&&!o.finished&&o.x>p.x&&o.x-p.x<5&&Math.abs(o.lane-p.lane)<.50&&o.speed<p.speed+.2);
        e.input.down=nearby&&p.lane<5.4;
        e.input.up=nearby&&p.lane>=5.4;
      }
      if(e.input.urge&&(policy==='spam'||Math.abs(e.rhythmValue-.5)<.22))e.triggerAction();
    }
    e.update(1/60);
    if(p&&!p.finished){box+=p.isBoxed?1:0;lc+=p.laneBlocked?1:0;empty+=p.stamina<=0?1:0;}
  }
  if(!out||e.runners.some(r=>!r.finished||!Number.isFinite(r.finishTime)||r.stamina<0||r.stamina>r.maxStamina+1e-5))throw Error('Finish/stamina invariant');
  const frames=e.replayFrames;
  if(frames.some((f,i)=>i&&f.t<=frames[i-1].t))throw Error('Replay timestamps');
  if(frames.some(f=>f.runners.some(r=>r.s>19.701||r.st<0||r.st>r.ms+1e-5)))throw Error('Replay physical invariant');
  for(const f of frames){if(f.phase==='gate_window')continue;for(let i=0;i<f.runners.length;i++)for(let j=i+1;j<f.runners.length;j++){const a=f.runners[i],b=f.runners[j];if(!a.f&&!b.f&&Math.abs(a.x-b.x)<1.60&&Math.abs(a.l-b.l)<0.30)coreOverlap++;}}
  const p=e.getPlayerRunner()||e.runners.find(r=>r.horse.number===n);
  return {rank:out.results.find(r=>r.horse.number===n).rank,margin:out.results[1].lengthsBehind,stam:p.stamina/p.maxStamina,style:out.results[0].horse.style.id,empty:empty*2.45/60,box:box*2.45/60,lc:lc*2.45/60,time:out.results[0].finishTime,coreOverlap,spread:out.results.at(-1).finishTime-out.results[0].finishTime};
}
function sum(a){const avg=k=>+(a.reduce((x,y)=>x+y[k],0)/a.length).toFixed(3);return {n:a.length,wins:a.filter(x=>x.rank===1).length,top3:a.filter(x=>x.rank<=3).length,rank:avg('rank'),zero:a.filter(x=>x.stam<.001).length,stam:avg('stam'),box:avg('box'),lc:avg('lc'),margin:avg('margin'),over10:a.filter(x=>x.margin>10).length,time:avg('time'),frontWins:a.filter(x=>['front','stalker'].includes(x.style)).length,overlap:a.reduce((x,y)=>x+y.coreOverlap,0),spread:avg('spread')};}
function batch(E,fixtures,policy,seeds,difficulty){return sum(fixtures.flatMap(f=>seeds.map(seed=>run(E,f,seed,policy,difficulty))));}
function trafficAndWhipChecks(E,fixture){
 const e=new E.HKRaceEngine.RaceEngine(fixture.race,{seed:91,mode:'jockey',playerHorseNum:fixture.player});
 const p=e.getPlayerRunner();e.phase='running';e.raceClockSec=10;for(const r of e.runners){r.x=60;r.lane=5.8;r.speed=16;r.finished=false;}p.x=100;p.lane=3;
 const o=e.runners.find(r=>r!==p);o.x=102;o.lane=3;o.speed=14;
 const snap=new Map(e.runners.map(r=>[r,{x:r.x,lane:r.lane,speed:r.speed,finished:r.finished}]));
 const clear=e._findOpenLane(p,snap);if(Math.abs(clear-3)<.32)throw Error('No open line found beside slower horse');
 e.rhythmValue=.5;p.stamina=p.maxStamina;p.whipBoostTimer=0;e.controllers.local.whipCooldown=0;
 const hit=e.triggerAction();if(!hit||hit.type!=='perfect')throw Error('Expected valid whip');
 const energy=p.stamina;e.controllers.local.whipCooldown=0;e.triggerAction();
 if(p.stamina!==energy)throw Error('Repeated whip consumed energy during boost');
 p.whipBoostTimer=0;p.stamina=p.maxStamina*.2;e.controllers.local.whipCooldown=0;
 e.triggerAction();if(p.stamina!==p.maxStamina*.2)throw Error('Reserve guard not enforced');
 return {clearLane:clear,repeatCost:0};
}
const E=load(data,engine);
const policy=process.argv[2]||'mid', difficulty=process.argv[4]||'standard';
if(!['mid','spam','late','idle','manual','ai'].includes(policy))throw Error('Invalid policy');
if(!['standard','assisted'].includes(difficulty))throw Error('Invalid difficulty');
const count=seedCount(process.argv[3],2,Math.min(3,Math.floor(20/fixtures.length)));
const seeds=[101,102,103].slice(0,count);
const result={[policy]:batch(E,fixtures,policy,seeds,difficulty)};
console.log(JSON.stringify({difficulty,result,checks:trafficAndWhipChecks(E,fixtures[0]),races:budget.count},null,2));
console.log('PASS physical/unit checks; win rates are descriptive in small samples');
