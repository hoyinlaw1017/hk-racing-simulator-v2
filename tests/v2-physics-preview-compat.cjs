'use strict';
const fs=require('node:fs'),path=require('node:path');
function runCompatibility(data,engine,publicConfig){
 const {HKData,HKRaceEngine,HKPhysicsCore:C}=new Function('HKSound',data+'\n'+engine+'\nreturn {HKData,HKRaceEngine,HKPhysicsCore};')(new Proxy({},{get:()=>()=>{}}));
 const check=(v,m)=>{if(!v)throw Error(m)},start=Date.now();
 const config=HKData.validatePublicConfig(JSON.parse(publicConfig));
 const meeting=HKData.generateRaceMeeting('hkir',1);
 check(meeting.races.every(r=>r.environment&&r.horses.every(h=>Number.isFinite(h.courseFit)&&h.preferredDistance)),'V2 generated race inputs');
 const race=meeting.races[0];
 const sample=HKData.validatePublicConfig({...config,fixedMeetings:[meeting]});
 check(JSON.stringify(sample.fixedMeetings[0].races[0].environment)===JSON.stringify(race.environment),'fixed card environment retention');
 check(sample.fixedMeetings[0].races[0].horses[0].courseFit===race.horses[0].courseFit,'fixed card course aptitude retention');
 const old=JSON.parse(JSON.stringify(race));delete old.environment;old.horses.forEach(h=>{delete h.courseFit;delete h.preferredDistance;delete h.preferredSurface;});
 check(C.profile(old.horses[0],old.going,1,old).environment.bias===0,'old save neutral');
 function simulate(r,mode,policy,seed){
  let result;const e=new HKRaceEngine.RaceEngine(r,{mode,playerHorseNum:mode==='jockey'?r.horses[0].number:null,seed,onFinish:o=>result=o});
  e._updateCommentaryAndEvents=()=>{};
  let gate=false,whips=0,empty=false;
  for(let i=0;i<24000&&e.phase!=='finished';i++){
   if(i%120===0)check(Date.now()-start<15000,'15s budget');
   const p=e.getPlayerRunner();
   if(p){
    if(e.phase==='gate_window'&&!gate){e.triggerAction();gate=true;}
    e.input.hold=policy==='split'&&p.x<r.distance*.16;
    e.input.urge=policy==='push'||(policy==='split'&&p.x>r.distance*.70);
    if(e.phase==='running'&&r.distance-p.x<=200&&e.whipCooldown<=0&&p.whipBoostTimer<=.08&&p.stamina>2.1&&whips<6){e.triggerAction();whips++;}
    if(p.stamina===0)empty=true;
   }
   e._stepFixed(1/60);
  }
  check(result&&result.results.length===r.horses.length&&e.runners.every(x=>Number.isFinite(x.finishTime)&&x.stamina>=0&&x.stamina<=x.maxStamina),'all finish');
  const p=e.getPlayerRunner();
  return {mode,policy,horses:r.horses.length,playerRank:p?result.results.find(x=>x.horse.number===p.horse.number).rank:null,playerReserve:p?p.stamina/p.maxStamina:null,empty,whipAttempts:whips,margin:result.results[1].lengthsBehind,revision:result.replayData.physicsRevision};
 }
 return {publicConfigRevision:config.revision,generatedRaces:meeting.races.length,results:[simulate(race,'betting','AI',42),simulate(race,'jockey','push',42),simulate(race,'jockey','split',42),simulate(old,'betting','legacy card',42)]};
}
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');console.log(JSON.stringify(runCompatibility(read('js/data.js'),read('js/engine.js'),read('config/public.json')),null,2));
