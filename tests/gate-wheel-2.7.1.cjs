'use strict';
const fs=require('node:fs'),path=require('node:path');
function run(data,engine){
 const {HKData,HKRaceEngine,HKPhysicsCore:C}=new Function('HKSound',data+'\n'+engine+'\nreturn {HKData,HKRaceEngine,HKPhysicsCore};')(new Proxy({},{get:()=>()=>{}}));
 const check=(ok,msg)=>{if(!ok)throw Error(msg)},venue=HKData.VENUES.find(v=>v.id==='st_turf'),going=HKData.GOINGS.turf.find(g=>g.id==='G');
 const mk=(number,draw,ability=80,gate=80,style='closer')=>({number,draw,weight:122,name:'H'+number,style:HKData.RUNNING_STYLES.find(x=>x.id===style),stats:{speed:ability,stamina:80,accel:ability,gate},jockey:{name:'J'+number,skill:90,gateSkill:90,whipSkill:90},paddock:{speedMult:1,stamMult:1},surfaceFit:1,goingFit:1,courseFit:1,isOverseas:false,overseasFit:1,overseasStamMult:1,preferredSurface:'turf',preferredDistance:'sprint'});
 const race={raceNumber:99,distance:1000,venue,going,environment:{weather:'clear',temperature:27,wind:0,bias:0},prize:1e6};
 const table=[];
 for(const ability of [65,80,95,100]){
  const horse=mk(1,1,ability),p=C.profile(horse,going,1,race),r={...p,horse,x:0,lane:3.15,speed:18,stamina:p.maxStamina,whipPower:1,whipBoostTimer:0};
  const cap=C.wheelSpeedLimit(r),regular=C.target(r,C.PACE.push,.06,r.lane,false),wheel=C.target(r,C.PACE.push,.06,r.lane,true);
  check(regular<=19.7+1e-9&&wheel>=regular&&wheel<=cap&&cap<=21.15+1e-9,'speed cap');
  check(C.whip(r,'perfect',true)&&r.whipWheel,'wheel flag');let peak=0;
  for(let i=0;i<80;i++){r.speed=C.stride(r,C.PACE.push,C.burstResponse(r),1000,{aheadGap:Infinity,aheadSpeed:0,drafting:false},2.45/60);peak=Math.max(peak,r.speed);if(i%24===0)C.whip(r,'perfect',true);r.whipBoostTimer=Math.max(0,r.whipBoostTimer-1/60);}
  check(peak<=cap+1e-9,'stride cap');r.whipBoostTimer=0;const prev=r.speed;r.speed=C.stride(r,C.PACE.push,0,1000,{aheadGap:Infinity,aheadSpeed:0,drafting:false},2.45/60);check(r.speed>=prev-5.5*2.45/60-1e-8,'no snap after whip');r.stamina=0;check(!C.whip(r,'perfect',true)&&C.target(r,C.PACE.push,.06,r.lane,true)<=19.7,'exhaustion');
  table.push({ability,cap,regular,wheel,peak});
 }
 check(table.at(-1).wheel>table[0].wheel&&table.at(-1).peak>19.7,'rating response');
 const dist=[];
 for(const g of [60,80,100]){const r={horse:mk(1,1,80,g)},counts={early:0,perfect:0,good:0,slow:0};for(let i=0;i<1000;i++){const ev=C.aiGateEvent(r,(i+.5)/1000);counts[ev.quality]++;check(ev.quality==='perfect'?ev.reaction<=.24:ev.quality==='good'?ev.reaction>.24&&ev.reaction<=.6:true,'grade window');}check(Object.values(counts).every(n=>n>0),'all grades possible');dist.push({gate:g,counts});}
 check(dist[0].counts.perfect<dist[2].counts.perfect&&dist[0].counts.slow>dist[2].counts.slow,'gate stat effect');
 // Same horse, same seed, identical ability; draw is only changed transversely.
 // Four short gate starts, not full race simulations. No bend in the straight 1000m test.
 const starts=[];
 for(const draw of [1,4,7,10]){
  const horses=Array.from({length:10},(_,i)=>mk(i+1,i+1,80,80,'front'));
  [horses[0].draw,horses[draw-1].draw]=[horses[draw-1].draw,horses[0].draw];
  const e=new HKRaceEngine.RaceEngine({...race,horses},{mode:'jockey',playerHorseNum:1,seed:42});
  e._updateCommentaryAndEvents=()=>{};
  check(e.runners.every(r=>r.x===0&&r.rank===0),'pre-gate rank');
  let n=0;while(e.phase==='countdown'&&n++<24000)e._stepFixed(1/60);
  check(e.runners.every(r=>r.x===0&&r.rank===0),'gate instant no ordinal');
  const feedback=e.triggerAction();check(feedback?.type==='perfect','perfect reaction');
  const p=e.getPlayerRunner(),speed=p.speed;check(p.rank===0&&p.x===0,'press has no retroactive distance');
  e._stepFixed(1/60);const expected=1+e.runners.filter(r=>r.x>p.x).length;check(p.rank===expected,'rank from travelled distance');
  for(let i=0;i<40;i++)e._stepFixed(1/60);
  const ai=e.replayInputs.filter(x=>x.kind==='ai_gate');check(ai.length===9,'one AI event per horse');
  starts.push({draw,initialSpeed:speed,firstRank:expected,afterGateRank:p.rank,afterGateX:p.x,ai:ai.map(x=>({n:x.n,type:x.type,reaction:x.reaction}))});
 }
 check(starts.every(x=>x.initialSpeed===starts[0].initialSpeed),'same gate speed irrespective of draw');
 check(starts.every(x=>JSON.stringify(x.ai.map(x=>[x.n,x.type,x.reaction]).sort((a,b)=>a[0]-b[0]))===JSON.stringify(starts[0].ai.map(x=>[x.n,x.type,x.reaction]).sort((a,b)=>a[0]-b[0]))),'gate RNG independent of draw');
 const tie=[{x:0},{x:0}];C.rankRunners(tie);check(tie.every(r=>r.rank===0),'stationary rank');tie[0].x=tie[1].x=1;C.rankRunners(tie);check(tie.every(r=>r.rank===1),'shared rank');
 return {table,dist,starts};
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module){const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');console.log(JSON.stringify(run(read('js/data.js'),read('js/engine.js')),null,2));}
