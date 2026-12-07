'use strict';
const fs=require('node:fs'),path=require('node:path');
function run(data,engine,environmentOnly=false){
 const {HKData,HKRaceEngine,HKPhysicsCore:C}=new Function('HKSound',data+'\n'+engine+'\nreturn {HKData,HKRaceEngine,HKPhysicsCore};')(new Proxy({},{get:()=>()=>{}}));
 const check=(v,m)=>{if(!v)throw Error(m)},start=Date.now();
 const race={raceNumber:1,distance:1200,venue:HKData.VENUES[0],going:HKData.GOINGS.turf[1],environment:{weather:'clear',temperature:22,wind:0,bias:0},prize:1e6};
 const styles=['front','stalker','midfield','closer'];
 const horse=(id,num=1)=>({number:num,name:'H'+num,draw:num,weight:122,style:HKData.RUNNING_STYLES.find(s=>s.id===id),stats:{speed:75,stamina:75,accel:75,gate:75},jockey:{name:'J'+num,skill:90,gateSkill:88,whipSkill:90},paddock:{speedMult:1,stamMult:1},surfaceFit:1,goingFit:1,preferredSurface:'turf',preferredDistance:'sprint'});
 const runner=(id,override={},rr=race)=>{const h={...horse(id),...override},p=C.profile(h,rr.going,1,rr);return {...p,horse:h,x:0,lane:3.15,speed:0,stamina:p.maxStamina,whipBoostTimer:0,whipPower:1};};
 const safe={aheadGap:999,aheadSpeed:999,drafting:false};
 const f=runner('front'),c=runner('closer');f.speed=C.gateSpeed(f,'perfect');c.speed=C.gateSpeed(c,'perfect');
 check(f.speed>c.speed,'front gate');check(C.target(f,.52)>C.target(c,.52),'front cruise');
 check(C.cost(c,1)>C.cost(f,1),'closer early cost');check((C.target(c,1,.065)-C.target(c,1))>(C.target(f,1,.065)-C.target(f,1)),'closer whip response');
 const wet={...race,going:HKData.GOINGS.turf[3],environment:{weather:'rain',temperature:22,wind:0,bias:0}};
 const dry=runner('midfield'),w=runner('midfield',{},wet),bad=runner('midfield',{surfaceFit:.975,goingFit:.988},wet),good=runner('midfield',{surfaceFit:1.02,goingFit:1.012},wet),wrong=runner('midfield',{preferredDistance:'stay'});
 check(w.maxSpeed<dry.maxSpeed&&w.maxStamina<dry.maxStamina,'wet going');check(bad.maxSpeed<good.maxSpeed&&bad.stamEff>good.stamEff,'individual surface and going fit');check(wrong.stamEff>dry.stamEff,'distance mismatch');
 const courseBad=runner('midfield',{courseFit:.98}),courseGood=runner('midfield',{courseFit:1.02});check(courseBad.maxSpeed<courseGood.maxSpeed&&courseBad.stamEff>courseGood.stamEff,'course aptitude');
 const windy=runner('midfield',{}, {...race,environment:{weather:'cloudy',temperature:32,wind:5,bias:1}});
 const displayOnly=runner('midfield',{}, {...race,environment:{weather:'rain',temperature:38,wind:8,bias:0}});
 check(JSON.stringify(dry)===JSON.stringify(displayOnly),'weather metadata not in physical profile');
 check(C.target(dry,.52)===C.target(displayOnly,.52),'weather does not change target');
check(C.laneFactors(windy,6).speed>C.laneFactors(windy,.2).speed&&C.laneFactors(windy,6).cost<C.laneFactors(windy,.2).cost,'outer lane bias');
 const inner=runner('midfield',{}, {...race,environment:{weather:'clear',temperature:22,wind:0,bias:-1}});check(C.laneFactors(inner,.2).speed>C.laneFactors(inner,6).speed,'inner lane bias');
 check(HKData.raceConditions({weather:'rain',temperature:22,wind:0,bias:-.4},wet.going,race.venue,8).bias>HKData.raceConditions({weather:'rain',temperature:22,wind:0,bias:-.4},wet.going,race.venue,1).bias,'progressive wear');
 const depleted=runner('closer');depleted.stamina=2;check(C.whip(depleted,'perfect',true)&&depleted.stamina<1,'no mandatory reserve');
 const schedules={
 front:p=>p<.16?1:p<.81?.52:1,
 stalker:p=>p<.10?.78:p<.73?.52:1,
 midfield:p=>p<.08?.52:p<.25?.36:p<.66?.52:1,
 closer:p=>p<.30?.36:p<.72?.52:1
 };
 const matrix={};let count=0;
 if(!environmentOnly)for(const id of styles){matrix[id]={};for(const tactic of styles){
   const r=runner(id);r.speed=C.gateSpeed(r,'perfect');
   let t=0,whips=0,early=0,at200=0,emptyAt=null;const dt=1/60;
   for(let step=0;r.x<1200&&step<24000;step++){
     if(step%120===0)check(Date.now()-start<15000,'time budget');
     const p=r.x/1200,u=schedules[tactic](p);
     if(!early&&p>=.18)early=r.stamina;
     if(!at200&&r.x>=1000)at200=r.stamina;
     const whipStart={front:.89,stalker:.85,midfield:.80,closer:.78}[tactic];
     const maxWhips={front:2,stalker:3,midfield:4,closer:5}[tactic];
     if(p>=whipStart&&whips<maxWhips&&r.whipBoostTimer<=.001&&C.whip(r,'perfect',p>=5/6))whips++;
     const boost=r.whipBoostTimer>0?r.whipPower-1:0;
     r.whipBoostTimer=Math.max(0,r.whipBoostTimer-dt/2.45);
     const prev=r.speed;r.speed=C.stride(r,u,boost,1200,safe,dt);r.x+=(prev+r.speed)*.5*dt;t+=dt;
     if(r.stamina===0&&emptyAt===null)emptyAt=r.x;
   }
   check(r.x>=1200&&r.stamina>=0&&r.speed<=19.7,'solo finish');
   matrix[id][tactic]={time:+t.toFixed(3),reserve:+r.stamina.toFixed(2),early:+early.toFixed(2),at200:+at200.toFixed(2),emptyAt:emptyAt===null?null:+emptyAt.toFixed(1),whips};count++;
 }}
 // Directional test: same closer loses early energy when forced to lead, and cannot match its own conserved kick.
 if(!environmentOnly)check(matrix.closer.front.early<matrix.closer.closer.early,'wrong closer early energy');
 // Integrate real engine with four styles and compare full AI across mode/difficulty labels.
 const field={...race,horses:styles.map((s,i)=>horse(s,i+1))};
 function fieldRun(mode,difficulty,scenario=field){
   let result;const e=new HKRaceEngine.RaceEngine(scenario,{mode,difficulty,seed:42,onFinish:o=>result=o});e._updateCommentaryAndEvents=()=>{};
   for(let step=0;step<24000&&e.phase!=='finished';step++){if(step%120===0)check(Date.now()-start<15000,'time budget');e._stepFixed(1/60);}
   check(result&&e.runners.every(r=>Number.isFinite(r.finishTime)&&r.stamina>=0&&r.stamina<=r.maxStamina),'field finish');count++;
   return {results:result.results.map(r=>[r.horse.number,r.finishTime,r.lengthsBehind]),frames:result.replayData.frames};
 }
 const a=fieldRun('betting','standard'),b=fieldRun('jockey','assisted');check(JSON.stringify(a.results)===JSON.stringify(b.results),'AI mode parity');
 const wetField=fieldRun('betting','standard',{...field,going:wet.going});
 const innerField=fieldRun('betting','standard',{...field,environment:{...field.environment,bias:-.85}});
 check(JSON.stringify(a.results)!==JSON.stringify(wetField.results)&&JSON.stringify(a.results)!==JSON.stringify(innerField.results),'going and lane bias each change results');
 let weatherField=null;
 if(environmentOnly){
   weatherField=fieldRun('betting','standard',{...field,environment:{weather:'rain',temperature:38,wind:8,bias:0}});
   check(JSON.stringify(a)===JSON.stringify(weatherField),'same going/bias/seed: every replay frame and result identical despite weather metadata');
 }
 const wearA=HKData.raceConditions({weather:'rain',temperature:38,wind:8,bias:-.4},wet.going,race.venue,8);
 const wearB=HKData.raceConditions({weather:'clear',temperature:10,wind:-8,bias:-.4},wet.going,race.venue,8);
 check(wearA.bias===wearB.bias,'weather metadata does not affect wear');
 const day=HKData.generateRaceMeeting('hkir',1);check(day.races.every(r=>r.environment&&Number.isFinite(r.environment.bias)),'meeting environment');check(new Set(day.races.map(r=>r.environment.weather)).size===1,'same day weather');check(count<=20,'count');
 return {count,matrix,field:a.results,wetField:wetField.results,innerField:innerField.results,weatherField:weatherField?.results??null,weatherIdentical:weatherField!==null,environment:{wetSpeed:w.maxSpeed,drySpeed:dry.maxSpeed,badCost:bad.stamEff,goodCost:good.stamEff,distanceCost:wrong.stamEff,outerSpeed:C.laneFactors(windy,6).speed,innerSpeed:C.laneFactors(windy,.2).speed},tacticalBest:environmentOnly?null:Object.fromEntries(styles.map(s=>[s,[...styles].sort((a,b)=>matrix[s][a].time-matrix[s][b].time)[0]]))};
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module){const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');console.log(JSON.stringify(run(read('js/data.js'),read('js/engine.js'),process.argv.includes('--environment-only')),null,2));}
