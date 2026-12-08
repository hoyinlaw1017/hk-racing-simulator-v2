'use strict';
const fs=require('node:fs'),path=require('node:path');
const styles=['front','stalker','midfield','closer'];
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
function setup(data,engine){
 const {HKData,HKRaceEngine,HKPhysicsCore:C}=new Function('HKSound',data+'\n'+engine+'\nreturn {HKData,HKRaceEngine,HKPhysicsCore};')(new Proxy({},{get:()=>()=>{}}));
 const venue=HKData.VENUES.find(v=>v.id==='st_turf');
 const horse=(number,draw,style,ability=90,dist=1600)=>({number,draw,weight:122,name:'H'+number,style:HKData.RUNNING_STYLES.find(x=>x.id===style),stats:{speed:ability,stamina:ability,accel:ability,gate:ability},jockey:{name:'J'+number,skill:90,gateSkill:90,whipSkill:90},paddock:{speedMult:1,stamMult:1},surfaceFit:1,goingFit:1,courseFit:1,isOverseas:false,overseasFit:1,overseasStamMult:1,preferredSurface:'turf',preferredDistance:dist<=1200?'sprint':dist<=1600?'mile':'middle'});
 const race=(distance,goingId,horses)=>({raceNumber:1,distance,venue,going:HKData.GOINGS.turf.find(g=>g.id===goingId),environment:{weather:'clear',temperature:27,wind:0,bias:0},prize:1e6,horses});
 return {HKData,HKRaceEngine,C,horse,race};
}
const check=(x,m)=>{if(!x)throw Error(m)};
function short(data,engine){
 const {C,horse,race}=setup(data,engine),report=[];
 for(const style of styles)for(const pct of [.4,.1]){
  const h=horse(1,1,style),ra=race(1600,'GY',[h]),p=C.profile(h,ra.going,1,ra),r={...p,horse:h,stamina:p.maxStamina*pct,lane:3.15,whipPower:1,whipBoostTimer:0,whipWheel:false};
  r.speed=C.target(r,C.PACE.push);
  const go=whip=>{const q={...r};if(whip)C.whip(q,'perfect',true);let x=0,peak=q.speed,v04;for(let i=0;i<60;i++){q.whipBoostTimer=Math.max(0,q.whipBoostTimer-1/60);const prev=q.speed;q.speed=C.stride(q,C.PACE.push,C.burstResponse(q),1600,{drafting:false,aheadGap:Infinity,aheadSpeed:0},2.45/60);x+=(prev+q.speed)*.5*2.45/60;peak=Math.max(peak,q.speed);if(i===23)v04=q.speed;}return {x,used:r.stamina-q.stamina,peak,v04};};
  const base=go(false),tap=go(true);
  report.push({style,pct,extraMetres:tap.x-base.x,extraEnergy:tap.used-base.used,eff:(tap.x-base.x)/(tap.used-base.used),dv04:tap.v04-base.v04,peak:tap.peak,plainEnergy:base.used});
 }
 return report;
}
function gate(data,engine){
 const {HKRaceEngine,horse,race}=setup(data,engine),results=[];
 for(const grade of ['perfect','good','slow','early']){
  const horses=Array.from({length:8},(_,i)=>horse(i+1,i+1,'front',90,1000));
  const e=new HKRaceEngine.RaceEngine(race(1000,'G',horses),{mode:'jockey',playerHorseNum:1,seed:42});
  e._updateCommentaryAndEvents=()=>{};
  const p=e.getPlayerRunner();let count=0;
  if(grade==='early'){while(e.countdownTimer>.5&&count++<24000)e._stepFixed(1/60);check(e.triggerAction()?.type==='early','early action');}
  while(e.phase==='countdown'&&count++<24000)e._stepFixed(1/60);
  check(e.runners.every(r=>r.x===0&&r.rank===0),'initial draw rank');
  const v0=p.speed;let pre=null,post=null,first;
  for(let i=0;i<60;i++){
   if(grade==='perfect'&&i===6||grade==='good'&&i===21){pre=p.speed;check(e.triggerAction()?.type===grade,'grade');post=p.speed;}
   e._stepFixed(1/60);if(i===0)first=p.rank;
  }
  results.push({grade,v0,pre,post,gain:post===null?null:post-pre,x1:p.x,v1:p.speed,first,rank:p.rank,events:e.replayInputs.filter(x=>x.kind==='ai_gate').length});
 }
 return results;
}
function field(data,engine,player=false){
 const {HKRaceEngine,horse,race}=setup(data,engine),start=Date.now(),report=[];
 for(const [distance,going,seed] of [[1200,'G',42],[1600,'Y',43],[2000,'GY',44]]){
  const horses=Array.from({length:8},(_,i)=>horse(i+1,1+(i+seed)%8,styles[i%4],80,distance));
  let outcome;const e=new HKRaceEngine.RaceEngine(race(distance,going,horses),{mode:player?'jockey':'betting',playerHorseNum:player?1:null,seed,onFinish:o=>outcome=o});e._updateCommentaryAndEvents=()=>{};
  let gate=false,taps=0,lastTap=-99;
  for(let i=0;i<24000&&e.phase!=='finished';i++){if(i%120===0)check(Date.now()-start<15000,'batch time');if(player){const p=e.getPlayerRunner(),z=p.x/distance;if(e.phase==='gate_window'&&!gate){check(e.triggerAction()?.type==='perfect','gate');gate=true;}e.input.urge=z<.08||z>=.78;e.input.hold=z>=.30&&z<.48;if(e.phase==='running'&&!p.finished&&distance-p.x<=200&&i-lastTap>=24){lastTap=i;if(e.triggerAction()?.type==='perfect')taps++;}}e._stepFixed(1/60);}
  check(outcome&&e.runners.every(r=>Number.isFinite(r.finishTime)&&r.stamina>=0&&r.stamina<=r.maxStamina&&r.speed<=21.15+1e-6),'finish invariant');
  const frames=outcome.replayData.frames,res=outcome.results;
  const f=frames.find(f=>Math.max(...f.runners.map(r=>r.x))>=distance*.5),xs=f.runners.map(r=>r.x);
  const per=res.map(r=>{const n=r.horse.number,at=x=>frames.find(f=>f.runners.some(o=>o.n===n&&o.x>=x)),half=at(distance*.5).runners.find(o=>o.n===n),end=frames.find(f=>f.runners.some(o=>o.n===n&&o.f)).runners.find(o=>o.n===n),k=at(distance-200).runners.find(o=>o.n===n);return {n,style:r.horse.style.id,rank:r.rank,margin:r.lengthsBehind,time:r.finishTime,energyHalf:100*half.st/half.ms,energyFinish:100*end.st/end.ms,slow:k.s-end.s>2};});
  report.push({distance,going,seed,half:Math.max(...xs)-Math.min(...xs),tail:res.at(-1).lengthsBehind,winner:res[0].horse.style.id,per,taps});
 }
 return report;
}
if(typeof module!=='undefined')module.exports={short,gate,field};
if(typeof require!=='undefined'&&require.main===module){const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');const d=read('js/data.js'),e=read('js/engine.js');console.log(JSON.stringify({short:short(d,e),gate:gate(d,e),field:field(d,e,process.argv.includes('--player'))},null,2));}
