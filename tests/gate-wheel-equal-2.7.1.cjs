'use strict';
const fs=require('node:fs'),path=require('node:path');
const fixtures=[[101,42,1200,"G",0,1,[[1,6,122,"f",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","sprint"],[2,7,122,"s",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","sprint"],[3,8,122,"m",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","sprint"],[4,1,122,"c",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","sprint"],[5,2,122,"f",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","sprint"],[6,3,122,"s",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","sprint"],[7,4,122,"m",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","sprint"],[8,5,122,"c",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","sprint"]]],[102,43,1600,"Y",0,1,[[1,7,122,"f",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","mile"],[2,8,122,"s",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","mile"],[3,1,122,"m",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","mile"],[4,2,122,"c",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","mile"],[5,3,122,"f",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","mile"],[6,4,122,"s",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","mile"],[7,5,122,"m",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","mile"],[8,6,122,"c",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","mile"]]],[103,44,2000,"Y",0,1,[[1,8,122,"f",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","middle"],[2,1,122,"s",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","middle"],[3,2,122,"m",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","middle"],[4,3,122,"c",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","middle"],[5,4,122,"f",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","middle"],[6,5,122,"s",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","middle"],[7,6,122,"m",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","middle"],[8,7,122,"c",80,80,80,80,90,90,90,1,1,1,1,1,0,1,1,"turf","middle"]]]];
function run(data,engine,{player=false,verify=false,goingOverride=null}={}){
const {HKData,HKRaceEngine,HKPhysicsCore:C}=new Function('HKSound',data+'\n'+engine+'\nreturn {HKData,HKRaceEngine,HKPhysicsCore};')(new Proxy({},{get:()=>()=>{}}));
const check=(x,m)=>{if(!x)throw Error(m)},start=Date.now(),report=[];
const horse=row=>{const [number,draw,weight,style,speed,stamina,accel,gate,skill,gateSkill,whipSkill,speedMult,stamMult,surfaceFit,goingFit,courseFit,isOverseas,overseasFit,overseasStamMult,preferredSurface,preferredDistance]=row;return {number,draw,weight,name:'H'+number,style:HKData.RUNNING_STYLES.find(x=>x.id[0]===style),stats:{speed,stamina,accel,gate},jockey:{name:'J'+number,skill,gateSkill,whipSkill},paddock:{speedMult,stamMult},surfaceFit,goingFit,courseFit,isOverseas:!!isOverseas,overseasFit,overseasStamMult,preferredSurface,preferredDistance};};
const h=horse([1,1,122,'c',85,85,85,85,90,90,90,1,1,1,1,1,0,1,1,'turf','sprint']),venue=HKData.VENUES.find(v=>v.id==='st_turf'),going=HKData.GOINGS.turf.find(g=>g.id==='G'),race={distance:1200,venue,going,environment:{bias:0}};
const prof=C.profile(h,going,1,race);
const mk=(x=0,lane=3.15)=>({...prof,horse:h,vehicle:'horse',x,lane,speed:17,stamina:prof.maxStamina*.6,whipBoostTimer:0,whipPower:1});
const r=mk(),follower=mk(-5),snap=new Map([r,follower].map(o=>[o,{x:o.x,lane:o.lane,speed:o.speed,finished:false}]));
const holdRatio=C.target(r,C.PACE.hold)/C.target(r,C.PACE.cruise),holdCost=C.cost(r,C.PACE.hold)/C.cost(r,C.PACE.cruise);
const lane=C.planLane(r,snap,[r,follower],17,false,false);
const first=C.whip(r,'perfect',true),second=C.whip(r,'perfect',true);
const core={holdRatio,holdCost,lane,refreshAccepted:!!second,wheelCooldown:first.cooldown,wheelCost:first.cost,boost:r.whipPower,duration:r.whipBoostTimer};
if(verify){check(holdRatio>=.985&&holdCost<.7,'hold tradeoff');check(lane===3.15,'stay in lane with follower');check(second&&r.whipPower===first.power&&r.whipBoostTimer===first.duration,'refresh not stack');check(!C.whip(r,'perfect',false),'normal whip unchanged');r.stamina=0;check(!C.whip(r,'perfect',true),'no free whip');}
for(const [n,seed,distance,goingId,bias,pnum,rows] of fixtures){
const race={raceNumber:n,distance,venue,going:HKData.GOINGS.turf.find(g=>g.id===(goingOverride||goingId)),environment:{weather:'cloudy',temperature:29,wind:.3,bias},prize:1e6,horses:rows.map(horse)};
let outcome;const e=new HKRaceEngine.RaceEngine(race,{mode:player?'jockey':'betting',playerHorseNum:player?pnum:null,seed,onFinish:o=>outcome=o});e._updateCommentaryAndEvents=()=>{};
if(verify){const old=e._updateAI;e._updateAI=function(...args){const u=old.apply(this,args);check([C.PACE.hold,C.PACE.cruise,C.PACE.push].includes(u),'three controls');return u;};}
let gate=false,attempts=0,success=0,lastTap=-999,acceptedTimes=[];
for(let i=0;i<24000&&e.phase!=='finished';i++){
if(i%120===0)check(Date.now()-start<15000,'time budget');
const p=e.getPlayerRunner();
if(p){if(e.phase==='gate_window'&&!gate){e.triggerAction();gate=true;}const z=p.x/distance;e.input.hold=z<.25;e.input.urge=z>.73;
// Tap every 0.20 real seconds during the wheel zone. No steering or pre-200 whip.
if(e.phase==='running'&&!p.finished&&distance-p.x<=200&&i-lastTap>=12){lastTap=i;attempts++;const fb=e.triggerAction();if(fb?.category==='whip'&&fb.type==='perfect'){success++;acceptedTimes.push(i/60);}}}
e._stepFixed(1/60);
}
check(outcome&&e.runners.every(r=>Number.isFinite(r.finishTime)&&r.stamina>=0&&r.stamina<=r.maxStamina),'finish');
const frames=outcome.replayData.frames,ai=rows.map(x=>x[0]).filter(x=>!player||x!==pnum),rr=x=>+x.toFixed(3);
const span=z=>{const f=frames.find(f=>Math.max(...f.runners.map(r=>r.x))>=distance*z),xs=f.runners.map(r=>r.x).sort((a,b)=>b-a);return xs[0]-xs.at(-1);};
let draft=0,total=0,box=0,lateral=0,prev=new Map(),reserve=0,slow=0,low=0;
for(const f of frames){const lead=Math.max(...f.runners.map(r=>r.x));if(lead<distance*.10||lead>distance*.65)continue;for(const r of f.runners){if(!ai.includes(r.n)||r.f)continue;total++;draft+=r.d?1:0;box+=r.b?1:0;if(prev.has(r.n))lateral+=Math.abs(r.l-prev.get(r.n));prev.set(r.n,r.l);}}
for(const num of ai){const last=frames.find(f=>f.runners.some(r=>r.n===num&&r.f)).runners.find(r=>r.n===num),kick=frames.find(f=>f.runners.some(r=>r.n===num&&r.x>=distance-200)).runners.find(r=>r.n===num);const pct=100*last.st/last.ms;reserve+=pct;low+=pct<=3?1:0;slow+=kick.s-last.s>2?1:0;}
const res=outcome.results;
let pstat=null;
if(player){const at=z=>{const f=frames.find(f=>f.runners.some(r=>r.n===pnum&&r.x>=distance*z)),p=f.runners.find(r=>r.n===pnum);return {gap:rr(Math.max(...f.runners.map(r=>r.x))-p.x),energy:rr(100*p.st/p.ms)};};let longest=0,streak=0,pt=0,pd=0;for(const f of frames){const p=f.runners.find(r=>r.n===pnum);if(p.x<distance*.1||p.x>distance*.65)continue;pt++;if(p.d){pd++;streak++;longest=Math.max(longest,streak);}else streak=0;}
pstat={rank:res.find(r=>r.horse.number===pnum).rank,at25:at(.25),at50:at(.50),at75:at(.75),at200:at(1-200/distance),draft:rr(100*pd/pt),longestDraftFrames:longest,attempts,success,minimumTapInterval:success>1?rr(Math.min(...acceptedTimes.slice(1).map((t,i)=>t-acceptedTimes[i]))):null};}
const allGate=outcome.replayData.inputEvents.filter(x=>x.kind==='ai_gate');
const peak=Math.max(...frames.flatMap(f=>f.runners.filter(r=>!r.f).map(r=>r.s)));
const over=rows.filter(row=>frames.some(f=>f.runners.some(r=>r.n===row[0]&&!r.f&&r.s>19.7001))).length;
if(verify){check(allGate.length===rows.length-(player?1:0),'AI gate recorded exactly once');check(peak<=21.15+1e-6,'field speed ceiling');check(frames[0].runners.every(r=>r.x===0),'equal initial x');}
report.push({n,peak,over,gateEvents:allGate.length,half:rr(span(.5)),late:rr(span(.75)),tail:rr(res.at(-1).lengthsBehind),timeGap:rr(res.at(-1).finishTime-res[0].finishTime),draft:rr(100*draft/total),boxed:rr(100*box/total),lateral:rr(lateral/ai.length),reserve:rr(reserve/ai.length),slow,low,aiCount:ai.length,pstat,podium:res.slice(0,3).map(r=>r.horse.style.id),winner:res[0].horse.style.id,closerRanks:res.filter(r=>r.horse.style.id==='closer').map(r=>r.rank),closerMargins:res.filter(r=>r.horse.style.id==='closer').map(r=>r.lengthsBehind),playerMargin:player?res.find(r=>r.horse.number===pnum).lengthsBehind:null});
}
if(verify&&player)check(report.some(r=>r.pstat.minimumTapInterval!==null&&r.pstat.minimumTapInterval<=.401),'0.4-second wheel cooldown reachable on fixed step');
return {core,report};
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module){const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');console.log(JSON.stringify(run(read('js/data.js'),read('js/engine.js'),{player:process.argv.includes('--player'),verify:true}),null,2));}
