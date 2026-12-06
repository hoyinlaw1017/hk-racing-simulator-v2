'use strict';
const fs=require('node:fs'),path=require('node:path');
const fixtures=[[4,275104371,1200,9,[[1,8,126,"s",82,80,79,82,84,85,84,1,1,1.0031239,1.0103324,0,1,1],[2,9,126,"m",76,80,81,74,85,83,86,1,1,1.0000784,1.0011381,0,1,1],[3,4,126,"s",76,76,73,76,87,86,87,0.99,0.89,1.0054013,0.997947,0,1,1],[4,10,126,"s",77,74,73,80,84,87,83,0.995,0.94,1.0219756,0.9923819,0,1,1],[5,5,124,"c",69,72,76,63,82,83,82,1,1,1.0088382,0.9880932,0,1,1],[6,11,126,"c",69,78,81,68,90,89,91,0.995,0.94,1.0216702,1.006127,0,1,1],[7,7,126,"f",99,99,99,99,86,85,88,1.005,1.05,1.0209534,1.0039036,0,1,1],[8,3,126,"c",84,87,93,80,93,90,93,1.01,1.09,1,1,1,0.925832,0.87],[9,12,126,"f",96,90,90,99,91,91,91,1.005,1.05,1,1,1,1.0157901,1.05],[10,1,123,"c",84,87,88,73,81,85,80,1.005,1.05,1.0101183,0.9910873,0,1,1],[11,2,126,"m",82,85,83,81,95,92,96,1,1,0.9765386,1.0116958,0,1,1],[12,6,126,"s",76,75,73,75,94,91,95,0.995,0.94,1.0006053,1.0104783,0,1,1]]],[7,790659510,2000,7,[[1,1,123,"s",87,86,84,84,81,85,80,1.002,1.01,1.0070087,1.007869,0,1,1],[2,9,126,"c",70,79,80,67,88,90,87,1.005,1.05,1.0162875,0.9957579,0,1,1],[3,7,126,"s",84,85,85,82,86,85,88,1,1,1.0154041,0.9940751,0,1,1],[4,11,126,"s",87,87,84,86,92,88,93,1.01,1.09,1.0039392,1.0068186,0,1,1],[5,8,126,"c",77,83,86,73,94,91,95,1.01,1.09,1.005014,1.0092053,0,1,1],[6,2,126,"c",78,82,86,69,85,83,86,1.005,1.05,1.0062153,1.007212,0,1,1],[7,5,126,"m",89,92,91,82,94,91,94,1.01,1.09,1,1,1,0.9503064,0.87],[8,10,126,"s",78,80,75,79,90,89,91,0.995,0.94,1.0049732,0.9957579,0,1,1],[9,3,124,"s",79,81,80,77,82,83,82,1.01,1.09,1.0164327,1.0046607,0,1,1],[10,12,126,"s",75,75,71,71,84,85,84,1,1,1.0219511,0.9891706,0,1,1],[11,6,126,"f",84,79,79,86,85,86,84,1.01,1.09,1.0075046,1.0024492,0,1,1],[12,4,126,"c",83,93,92,77,91,89,92,1.01,1.09,1,1,1,0.972417,0.99]]]];
function runSuite(data,engine){
 const {HKData,HKRaceEngine,HKPhysicsCore}=new Function('HKSound',data+'\n'+engine+'\nreturn {HKData,HKRaceEngine,HKPhysicsCore};')(new Proxy({},{get:()=>()=>{}}));
 const check=(ok,m)=>{if(!ok)throw Error(m)};
 const start=Date.now();let count=0;const report=[];
 function horse(row){
 const [number,draw,weight,style,speed,stamina,accel,gate,skill,gateSkill,whipSkill,speedMult,stamMult,surfaceFit,goingFit,isOverseas,overseasFit,overseasStamMult]=row;
 return {number,draw,weight,name:'H'+number,style:HKData.RUNNING_STYLES.find(x=>x.id[0]===style),stats:{speed,stamina,accel,gate},jockey:{name:'J'+number,skill,gateSkill,whipSkill},paddock:{speedMult,stamMult},surfaceFit,goingFit,isOverseas:!!isOverseas,overseasFit,overseasStamMult};
 }
 function simulate(n,dist,seed,rows,player,policy,difficulty='standard',going={id:'G',speedMod:1,staminaMod:1},mode=player?'jockey':'betting'){
  check(++count<=20,'race cap');
  let result;
  const race={raceNumber:n,distance:dist,venue:{id:'st_turf',surface:'turf',straightLength:430,turnTightness:.3},going,prize:1e6,horses:rows.map(horse)};
  const e=new HKRaceEngine.RaceEngine(race,{mode,playerHorseNum:player,difficulty,seed,onFinish:x=>result=x});
  e._updateCommentaryAndEvents=()=>{};
  let gated=false,minEnergy=1,emptyAt=null,earlySpeed=0,earlyCount=0;
  for(let i=0;i<24000&&e.phase!=='finished';i++){
   if(i%120===0)check(Date.now()-start<=15000,'15 second budget');
   const r=e.getPlayerRunner();
   if(r){
    if(e.phase==='gate_window'&&!gated){e.triggerAction();gated=true;}
    const p=r.x/dist;
    e.input.urge=policy==='push'||(policy==='split'&&p>=.68)||(policy==='holdkick'&&p>=.60);
    e.input.hold=policy==='holdkick'&&p<.60;
    if(p>.20&&p<.45){earlySpeed+=r.speed;earlyCount++;}
    minEnergy=Math.min(minEnergy,r.stamina/r.maxStamina);
    if(r.stamina===0&&emptyAt===null)emptyAt=r.x;
   }
   e._stepFixed(1/60);
  }
  check(result&&e.runners.every(r=>Number.isFinite(r.finishTime)&&r.stamina>=0&&r.stamina<=r.maxStamina),'finish bounds');
  check(result.replayData.frames.every(f=>f.runners.every(r=>Number.isFinite(r.x)&&r.s<=19.71&&r.st>=0&&r.st<=r.ms+.011)),'telemetry bounds');
  const p=e.getPlayerRunner(),own=result.results.find(x=>x.horse.number===player);
  const metrics={n,dist,policy,difficulty,time:+(own?.finishTime??result.winnerTime??result.results[0].finishTime).toFixed(3),rank:own?.rank??null,reserve:p?+(100*p.stamina/p.maxStamina).toFixed(2):null,emptyAt:emptyAt===null?null:+emptyAt.toFixed(1),earlySpeed:earlyCount?+(earlySpeed/earlyCount).toFixed(2):null,margin:result.results.length>1?+result.results[1].lengthsBehind.toFixed(2):null,last:+result.results.at(-1).lengthsBehind.toFixed(2)};
  report.push(metrics);
  return {metrics,finish:result.results.map(r=>[r.horse.number,r.finishTime])};
 }
 const avgRow=[1,1,122,'m',75,75,75,75,90,90,90,1,1,1,1,0,1,1];
 for(const dist of [1000,1600,2400]){
  const a=simulate('solo',dist,42,[avgRow],1,'push').metrics;
  const b=simulate('solo',dist,42,[avgRow],1,'cruise').metrics;
  const c=simulate('solo',dist,42,[avgRow],1,'split').metrics;
  check(a.emptyAt!==null&&a.reserve===0,'push must be able to exhaust');
  check(c.time<a.time,'planned pace must beat reckless push');
  check(c.time<b.time,'late kick must beat constant cruise');
  check(b.reserve>c.reserve&&b.earlySpeed<a.earlySpeed,'control and energy ordering');
 }
 const hold=simulate('solo',1600,42,[avgRow],1,'holdkick').metrics;
 const c=report.find(x=>x.n==='solo'&&x.dist===1600&&x.policy==='cruise');
 check(hold.earlySpeed<c.earlySpeed,'hold is genuine lower pace');
 const dummy={stamina:3,whipBoostTimer:0};check(!!HKPhysicsCore.whip(dummy,'perfect',false)&&dummy.stamina<1,'whip uses actual remaining energy');
 const tired={stamina:1,whipBoostTimer:0};check(HKPhysicsCore.whip(tired,'perfect',true)===null,'insufficient actual energy');
 for(const [n,seed,dist,player,rows] of fixtures){
  for(const policy of ['push','split'])simulate(n,dist,seed,rows,player,policy,'standard',{id:'GF',speedMod:1.03,staminaMod:1.02});
  simulate(n,dist,seed,rows,null,'AI','standard',{id:'GF',speedMod:1.03,staminaMod:1.02});
 }
 const [n,seed,dist,player,rows]=fixtures[0];
 const m1=simulate(n,dist,seed,rows,null,'AI','standard',{id:'GF',speedMod:1.03,staminaMod:1.02},'betting');
 const m2=simulate(n,dist,seed,rows,null,'AI','assisted',{id:'GF',speedMod:1.03,staminaMod:1.02},'jockey');
 check(JSON.stringify(m1.finish)===JSON.stringify(m2.finish),'no AI strength modifier');
 return {count,report};
}
if(typeof module!=='undefined')module.exports={runSuite};
if(typeof require!=='undefined'&&require.main===module){
 const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
 console.log(JSON.stringify(runSuite(read('js/data.js'),read('js/engine.js')),null,2));
}
