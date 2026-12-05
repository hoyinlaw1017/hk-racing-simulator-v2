'use strict';
const fs=require('node:fs'),path=require('node:path');
const {createBudget,seedCount}=require('./budget.cjs');
const budget=createBudget();
const data=fs.readFileSync(path.join(__dirname,'../js/data.js'),'utf8');
const code=fs.readFileSync(path.join(__dirname,'../js/engine.js'),'utf8');
const fixtures=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/adverse-r4-r5-r7-r8.json'),'utf8'));
function load(code){return new Function('HKSound',data+'\n'+code+'\nreturn {HKData,HKRaceEngine}')(new Proxy({}, {get:()=>()=>{}}));}
function run(E,f,seed,going){
  budget.start();
  const race=JSON.parse(JSON.stringify(f.race));
  if(going==='GF')race.going={id:'GF',name:'好至快地',speedMod:1.03,staminaMod:1.02,color:'#4ade80'};
  let o;
  const e=new E.HKRaceEngine.RaceEngine(race,{seed,mode:'jockey',difficulty:'standard',playerHorseNum:f.player,onFinish:x=>o=x});
  let limited=0,empty=0;
  for(let i=0;i<24000&&e.phase!=='finished';i++){
    budget.step(i);
    const p=e.getPlayerRunner(),prog=p.x/race.distance;
    if(e.phase==='gate_window'&&!e.controllers.local.gatePressed&&e.raceClockSec>0.45)e.triggerAction();
    e.input.hold=prog<.22;e.input.urge=prog>.56;
    if(e.input.urge&&Math.abs(e.rhythmValue-.5)<.22)e.triggerAction();
    e.update(1/60);
    if(!p.finished){limited+=p.paceLimited?2.45/60:0;empty+=p.stamina<=0?2.45/60:0;}
  }
  if(!o||e.runners.some(r=>!r.finished||r.stamina<0||r.stamina>r.maxStamina+1e-5))throw Error('finish/stamina invariant');
  if(e.replayFrames.some((f,i)=>i&&f.t<=e.replayFrames[i-1].t)||e.replayFrames.some(f=>f.runners.some(r=>r.s>19.701)))throw Error('replay invariant');
  const p=e.getPlayerRunner(),result=o.results.find(r=>r.horse.number===f.player),rd=o.replayData;
  if(rd.physicsRevision==='2.3.0-alpha'&&(rd.difficulty!=='standard'||rd.seed!==seed||!rd.inputEvents.some(x=>x.kind==='control'&&x.mask===8)||!rd.inputEvents.some(x=>x.kind==='action')||rd.inputEvents.length>12000||rd.inputEventsDropped!==0))throw Error('input metadata invariant');
  return {race:race.raceNumber,going:race.going.id,seed,rank:result.rank,n:race.horses.length,stamina:+(100*p.stamina/p.maxStamina).toFixed(2),capacity:+p.maxStamina.toFixed(2),limited:+limited.toFixed(2),empty:+empty.toFixed(2),behind:+result.lengthsBehind.toFixed(2),time:+result.finishTime.toFixed(2)};
}
function capacityCheck(E,f){
  const race=JSON.parse(JSON.stringify(f.race));const h=race.horses.find(h=>h.number===f.player);
  const make=(adapt,going)=>{const rr=JSON.parse(JSON.stringify(race)),p=rr.horses.find(h=>h.number===f.player);p.isOverseas=true;p.overseasFit=adapt==='tourist'?.93:1;p.overseasStamMult=adapt==='tourist'?.87:1;p.paddock.stamMult=.94;rr.going=going==='Y'?{id:'Y',speedMod:.94,staminaMod:.92}:{id:'G',speedMod:1,staminaMod:1};return new E.HKRaceEngine.RaceEngine(rr,{seed:7,mode:'jockey',difficulty:'standard',playerHorseNum:p.number}).getPlayerRunner();};
  const wet=make('tourist','Y'),normal=make('normal','G'),touristGood=make('tourist','G');
  if(!(wet.maxStamina<touristGood.maxStamina&&touristGood.maxStamina<normal.maxStamina&&wet.maxStamina/normal.maxStamina>.88))throw Error('adverse capacity compression invariant');
  return {wetTourist:+wet.maxStamina.toFixed(2),goodTourist:+touristGood.maxStamina.toFixed(2),goodNormal:+normal.maxStamina.toFixed(2)};
}
function batch(E,count=2){const rows=[];for(const f of fixtures)for(const g of ['Y','GF'])for(let i=0;i<count;i++)rows.push(run(E,f,101+i,g));return rows;}
function summarize(rows){const avg=k=>+(rows.reduce((a,r)=>a+r[k],0)/rows.length).toFixed(2);return {n:rows.length,rank:avg('rank'),stamina:avg('stamina'),limited:avg('limited'),behind:avg('behind'),empty:rows.filter(r=>r.empty>0).length};}
if(require.main===module){const E=load(code),count=seedCount(process.argv[2],2,2),rows=batch(E,count);console.log(JSON.stringify({capacity:capacityCheck(E,fixtures[0]),wet:summarize(rows.filter(r=>r.going==='Y')),good:summarize(rows.filter(r=>r.going==='GF')),rows,races:budget.count},null,2));}
module.exports={load,batch,summarize,capacityCheck};
