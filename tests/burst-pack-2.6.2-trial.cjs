'use strict';
const fs=require('node:fs'),path=require('node:path');
function run(data,engine){
 const {HKData,HKRaceEngine,HKPhysicsCore:C}=new Function('HKSound',data+'\n'+engine+'\nreturn {HKData,HKRaceEngine,HKPhysicsCore};')(new Proxy({},{get:()=>()=>{}}));
 const check=(ok,m)=>{if(!ok)throw Error(m)},start=Date.now(),report=[];
 const horse=row=>{const [number,draw,weight,style,speed,stamina,accel,gate,skill,gateSkill,whipSkill,speedMult,stamMult,surfaceFit,goingFit,courseFit,isOverseas,overseasFit,overseasStamMult,preferredSurface,preferredDistance]=row;return {number,draw,weight,name:'H'+number,style:HKData.RUNNING_STYLES.find(x=>x.id[0]===style),stats:{speed,stamina,accel,gate},jockey:{name:'J'+number,skill,gateSkill,whipSkill},paddock:{speedMult,stamMult},surfaceFit,goingFit,courseFit,isOverseas:!!isOverseas,overseasFit,overseasStamMult,preferredSurface,preferredDistance};};
 const eq=(distance,seed,rot)=>[100+rot,seed,distance,0,'G',1,Array.from({length:8},(_,i)=>[i+1,1+(i+rot)%8,122,['f','s','m','c'][i%4],80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,'turf',distance<=1250?'sprint':'mile'])];
 const fields=[eq(1200,42,0),eq(1200,43,1),eq(1600,42,2),eq(1600,43,3)];
 const burst={};
 for(const style of ['f','s','m','c']){
  const h=horse([1,1,122,style,85,85,85,85,90,90,90,1,1,1,1,1,0,1,1,'turf','sprint']);
  const race={distance:1200,venue:HKData.VENUES[0],going:HKData.GOINGS.turf.find(g=>g.id==='G'),environment:{bias:0}};
  const profile=C.profile(h,race.going,1,race),make=()=>({...profile,horse:h,x:1000,lane:3.15,stamina:profile.maxStamina*.55,speed:0,whipBoostTimer:0,whipPower:1});
  const plain=make(),whip=make();plain.speed=whip.speed=C.target(plain,C.PACE.push);
  const before=whip.stamina,spec=C.whip(whip,'perfect',true),price=before-whip.stamina,traffic={aheadGap:999,aheadSpeed:999,drafting:false};let extra=0;
  for(let i=0;i<180;i++){const dt=1/60;plain.speed=C.stride(plain,C.PACE.push,0,1200,traffic,dt);whip.speed=C.stride(whip,C.PACE.push,whip.whipBoostTimer>0?whip.whipPower-1:0,1200,traffic,dt);whip.whipBoostTimer=Math.max(0,whip.whipBoostTimer-dt/2.45);extra+=(whip.speed-plain.speed)*dt;}
  burst[style]={extraMetres:+extra.toFixed(3),cost:+price.toFixed(3),metresPerEnergy:+(extra/price).toFixed(3),duration:spec.duration,cruise:+C.target(make(),C.PACE.cruise).toFixed(3),push:+C.target(make(),C.PACE.push).toFixed(3)};
 }
 check(burst.c.metresPerEnergy===3.398&&burst.f.metresPerEnergy===.740,'candidate 2 burst fingerprint');
 for(const [n,seed,distance,bias,goingId,pnum,rows] of fields){
  const venue=HKData.VENUES.find(v=>v.id==='st_turf'),going=HKData.GOINGS[venue.surface].find(g=>g.id===goingId);
  const race={raceNumber:n,distance,venue,going,environment:{weather:'clear',temperature:27,wind:-4.2,bias},prize:1e6,horses:rows.map(horse)};
  let outcome;const e=new HKRaceEngine.RaceEngine(race,{mode:'betting',playerHorseNum:null,seed,onFinish:o=>outcome=o});e._updateCommentaryAndEvents=()=>{};
  const old=e._updateAI;e._updateAI=function(...args){const u=old.apply(this,args);check([C.PACE.hold,C.PACE.cruise,C.PACE.push].includes(u),'discrete controls');return u;};
  for(let i=0;i<24000&&e.phase!=='finished';i++){if(i%120===0)check(Date.now()-start<15000,'batch budget');e._stepFixed(1/60);}
  check(outcome&&e.runners.every(r=>Number.isFinite(r.finishTime)&&r.stamina>=0&&r.stamina<=r.maxStamina),'finish');
  const frames=outcome.replayData.frames;
  function gaps(z){const f=frames.find(f=>Math.max(...f.runners.map(r=>r.x))>=distance*z),xs=f.runners.map(r=>r.x).sort((a,b)=>b-a);return [xs[0]-xs.at(-1),Math.max(...xs.slice(1).map((x,i)=>xs[i]-x))];}
  const res=outcome.results,half=gaps(.5),late=gaps(.75),round=x=>+x.toFixed(3);
  report.push({n,half:round(half[0]),late:round(late[0]),split:round(late[1]),tail:round(res.at(-1).lengthsBehind),timeGap:round(res.at(-1).finishTime-res[0].finishTime),winner:res[0].horse.style.id,podium:res.slice(0,3).map(r=>r.horse.style.id)});
 }
 const expected=[[21.34,25.949,8.19],[18.168,18.089,11.47],[22.963,27.799,12],[18.046,17.775,17.501]];
 report.forEach((r,i)=>check([r.half,r.late,r.tail].every((v,j)=>Math.abs(v-expected[i][j])<.0011),'candidate 2 trajectory fingerprint '+i));
 return {report,burst};
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module){const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');console.log(JSON.stringify(run(read('js/data.js'),read('js/engine.js')),null,2));}
