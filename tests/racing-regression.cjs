// Run: node tests/racing-regression.cjs [seed-count]
const fs=require('node:fs');
const {createBudget,seedCount}=require('./budget.cjs');
const budget=createBudget();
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
  budget.start();
  let outcome;
  const player=race.horses.find(h=>h.isFavourite)?.number||race.horses[0].number;
  const e=new E.HKRaceEngine.RaceEngine(race,{seed,mode:policy==='ai'?'betting':'jockey',vehicleType,playerHorseNum:player,onFinish:x=>outcome=x});
  if(policy==='ai')e.setPlaybackSpeed(playback);
  for(let step=0;step<24000&&e.phase!=='finished';step++){
    budget.step(step);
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
  const second=outcome.results[1];
  const v=outcome.replayData.marginReferenceSpeed;
  if(!Number.isFinite(v)||v<=0||outcome.replayData.marginBasis!=='finish-time-winner-speed-v1')throw Error('Invalid margin metadata');
  for(let i=0;i<outcome.results.length;i++){
    const r=outcome.results[i];
    if(Math.abs(r.lengthsBehind-Math.max(0,r.finishTime-winT)*v/2.45)>1e-9)throw Error('Time margin inconsistent');
    if(i&&r.lengthsBehind<outcome.results[i-1].lengthsBehind)throw Error('Margin order inverted');
  }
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
const count=seedCount(process.argv[2],2,3);
const results=regression(data,code,fixture,count);
console.log(JSON.stringify(results,null,2));
const runner=loadEngine(data,code,753);
for(const vehicle of ['moto','f1'])simulate(runner,fixture,11,'spam',1,vehicle);
console.log('PASS physical and playback checks; race count='+budget.count+'; small-sample competitiveness is descriptive');
