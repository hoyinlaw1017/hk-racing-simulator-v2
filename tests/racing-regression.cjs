// Run: node tests/racing-regression.cjs [seed-count]
const fs=require('node:fs');
const path=require('node:path');
const data=fs.readFileSync(path.join(__dirname,'../js/data.js'),'utf8');
const code=fs.readFileSync(path.join(__dirname,'../js/engine.js'),'utf8');
const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/straight-1000.json'),'utf8'));
function seededMath(initial) {
  let seed=initial|0;
  const m=Object.create(Math);
  m.random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
  return m;
}
function loadEngine(data,code,randomSeed=9234) {
  const sound=new Proxy({}, {get:()=>()=>{}});
  return new Function('HKSound','Math',data+'\n'+code+'\nreturn {HKData,HKRaceEngine}')(sound,seededMath(randomSeed));
}
function simulate(E,race,seed,policy='ai',playback=4,vehicleType='horse') {
  let outcome;
  const player=race.horses.find(h=>h.isFavourite)?.number||race.horses[0].number;
  const e=new E.HKRaceEngine.RaceEngine(race,{seed,mode:policy==='ai'?'betting':'jockey',vehicleType,playerHorseNum:player,onFinish:x=>outcome=x});
  if(policy==='ai')e.setPlaybackSpeed(playback);
  for(let step=0;step<24000&&e.phase!=='finished';step++){
    if(policy!=='ai'){
      if(e.phase==='gate_window'&&!e.controllers.local.gatePressed&&e.raceClockSec>0.2)e.triggerAction();
      e.input.urge=policy==='spam'||(policy==='mid'&&e.raceClockSec>18)||(policy==='late'&&e.getPlayerRunner().x>race.distance*0.65);
      e.input.hold=policy==='late'&&e.getPlayerRunner().x<race.distance*0.25;
      if(e.input.urge&&Math.abs(e.rhythmValue-0.5)<0.13)e.triggerAction();
    }
    e.update(1/60);
  }
  if(!outcome||e.runners.some(r=>r.x<race.distance||!Number.isFinite(r.finishTime)))throw Error('Incomplete finish');
  const frames=e.replayFrames;
  if(frames.some((f,i)=>i&&f.t<=frames[i-1].t))throw Error('Nonmonotonic replay');
  if(frames.some(f=>f.runners.some(r=>r.st< -1e-6||r.st>r.ms+1e-6||(!outcome.replayData.vehicleMap[r.n]&&r.s>19.70001))))throw Error('Invalid telemetry');
  const winT=outcome.results[0].finishTime;
  const idx=frames.findIndex(f=>f.t>=winT);
  if(idx<1)throw Error('Missing winner crossing');
  const before=frames[idx-1],after=frames[idx],alpha=(winT-before.t)/(after.t-before.t);
  const second=outcome.results[1];
  const a=before.runners.find(r=>r.n===second.horse.number),b=after.runners.find(r=>r.n===second.horse.number);
  const margin=Math.max(0,race.distance-(a.x+(b.x-a.x)*alpha))/2.45;
  if(Math.abs(margin-second.lengthsBehind)>1.2)throw Error('Crossing margin inconsistent');
  const ai=e.runners.filter(r=>!r.isPlayer);
  return {winner:outcome.results[0].horse.number,time:winT,margin:second.lengthsBehind,playerRank:outcome.results.find(r=>r.horse.number===player).rank,aiStamina:ai.reduce((a,r)=>a+r.stamina/r.maxStamina,0)/ai.length,spread:outcome.results.at(-1).finishTime-winT,style:outcome.results[0].horse.style.id,times:outcome.results.map(r=>r.finishTime),order:outcome.results.map(r=>r.horse.number)};
}
function summarize(rs){
  const avg=k=>+(rs.reduce((a,r)=>a+r[k],0)/rs.length).toFixed(3);
  return {n:rs.length,avgMargin:avg('margin'),maxMargin:+Math.max(...rs.map(r=>r.margin)).toFixed(3),over10:rs.filter(r=>r.margin>10).length,playerWins:rs.filter(r=>r.playerRank===1).length,aiStamina:avg('aiStamina'),avgTime:avg('time'),avgSpread:avg('spread')};
}
function regression(data,code,fixture,count=30){
  const E=loadEngine(data,code),results={};
  for(const policy of ['ai','mid','spam','late','idle'])results[policy]=summarize(Array.from({length:count},(_,i)=>simulate(E,fixture,i+1,policy)));
  const E2=loadEngine(data,code),a=simulate(E2,fixture,19,'ai',1),b=simulate(E2,fixture,19,'ai',4);
  if(JSON.stringify(a.times)!==JSON.stringify(b.times)||JSON.stringify(a.order)!==JSON.stringify(b.order))throw Error('Playback speed changes finish');
  return results;
}
const count=Math.max(20,Number(process.argv[2])||30);
const results=regression(data,code,fixture,count);
console.log(JSON.stringify(results,null,2));
if(results.mid.avgMargin>=5||results.spam.avgMargin>=5||results.mid.aiStamina>=0.30||results.mid.over10>count*0.15||results.ai.avgMargin>=7)throw Error('1000m competitiveness regression');
const gen=loadEngine(data,code,753),runner=loadEngine(data,code,753);
const matrix={},all=[];
for(const [venue,dist] of [["st_turf",1000],["st_turf",1200],["st_turf",1400],["st_turf",1600],["st_turf",2000],["st_turf",2400],["hv_turf",1000],["hv_turf",1200],["hv_turf",1650],["hv_turf",2200],["st_dirt",1200],["st_dirt",1650],["st_dirt",1800]]){const rs=[];for(let i=0;i<3;i++){const race=gen.HKData.generateRace(1,venue);race.distance=dist;for(const seed of [101,202,303])rs.push(simulate(runner,race,seed));}matrix[venue+dist]=summarize(rs);all.push(...rs);}
console.log(JSON.stringify({matrix,overall:summarize(all)},null,2));
for(const vehicle of ['moto','f1'])simulate(runner,fixture,11,'spam',1,vehicle);
console.log('PASS: replay, finishing, speed, stamina, playback and competitiveness checks');
