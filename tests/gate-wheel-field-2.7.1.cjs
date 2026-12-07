'use strict';
const fs=require('node:fs'),path=require('node:path');
const fixtures=[[3,1232173108,1400,"GF",-0.14,6,[[1,1,122,"m",75,77,77,76,87,86,87,1.002,1.01,1.00661222,1.008016,0.98504,0,1,1,"turf","mile"],[2,8,125,"m",73,76,79,75,84,85,84,1.002,1.01,1.01238104,1.010176,1.01132,0,1,1,"turf","mile"],[3,10,129,"f",86,80,80,90,81,85,80,0.995,0.94,1.00334459,1.007776,1.01152,0,1,1,"turf","mile"],[4,6,134,"s",83,84,84,87,85,83,86,1,1,1.00851509,1.000024,0.98088,0,1,1,"turf","mile"],[5,3,121,"m",73,72,73,73,85,86,84,1.002,1.01,1.00726397,1.001536,0.98816,0,1,1,"turf","mile"],[6,11,119,"c",77,80,82,70,82,83,82,1.01,1.09,1.00013449,0.990064,0.9808,0,1,1,"turf","mile"],[7,9,118,"f",75,72,69,84,94,91,95,1,1,1.00690875,0.998584,1.01816,0,1,1,"turf","mile"],[8,4,125,"s",83,82,77,87,90,89,91,1.002,1.01,1.01294596,0.992608,1.00768,0,1,1,"turf","mile"],[9,2,135,"c",76,84,86,76,84,87,83,0.995,0.94,0.96824619,0.992704,1.00704,0,1,1,"dirt","mile"],[10,5,129,"s",79,77,77,85,95,92,96,0.995,0.94,1.00845123,1.003336,0.997,0,1,1,"turf","mile"],[11,7,121,"f",77,77,74,85,86,85,88,1.005,1.05,1.00372878,0.995248,1.0112,0,1,1,"turf","mile"]]],[5,1825822262,1200,"GF",-0.07,6,[[1,4,126,"c",78,79,85,74,92,91,93,1.002,1.01,1,1,1.00264,1,0.95079196,0.87,null,"sprint"],[2,7,126,"s",83,80,84,88,84,87,83,1,1,1.01375782,0.998944,0.99332,0,1,1,"turf","sprint"],[3,11,126,"f",80,76,73,87,87,86,87,1.005,1.05,1.00831224,1.000768,1.00768,0,1,1,"turf","sprint"],[4,3,126,"s",86,83,84,89,85,86,84,1.005,1.05,0.98603389,0.996928,0.98672,0,1,1,"dirt","sprint"],[5,1,126,"f",82,77,74,87,94,91,95,1.002,1.01,1.02089247,0.993664,0.98972,0,1,1,"turf","sprint"],[6,9,126,"c",86,91,94,82,93,90,93,1.01,1.09,1,1,0.99416,1,1.01317487,1.05,null,"sprint"],[7,2,124,"f",72,69,67,80,82,83,82,0.995,0.94,1.01350395,1.007776,1.003,0,1,1,"turf","sprint"],[8,6,126,"m",75,77,77,74,85,83,86,1,1,1.01827151,1.007944,1.00576,0,1,1,"turf","sprint"],[9,5,126,"s",85,85,84,88,88,90,87,1,1,1.01355017,1.002568,0.99292,0,1,1,"turf","sprint"],[10,8,126,"m",74,76,82,80,92,88,93,1,1,1.0121395,0.997264,0.99644,0,1,1,"turf","sprint"],[11,10,126,"m",71,76,77,74,84,85,84,1.002,1.01,1.01255446,0.988912,0.98436,0,1,1,"turf","sprint"]]],[8,1319577346,2000,"GF",0.03,5,[[1,9,126,"f",73,71,65,85,95,92,96,0.995,0.94,1.00052954,1.001776,1.0076,0,1,1,"turf","middle"],[2,8,126,"s",80,79,78,86,92,88,93,0.99,0.89,1.02143775,0.999808,0.99416,0,1,1,"turf","middle"],[3,4,126,"s",81,80,81,88,88,90,87,0.995,0.94,1.01023547,0.992656,0.99492,0,1,1,"turf","middle"],[4,10,126,"m",76,85,84,78,86,85,88,1.005,1.05,0.98643274,1.006696,1.01716,0,1,1,"dirt","middle"],[5,7,126,"c",85,94,96,82,94,92,94,1,1,1,1,1.008,1,0.93914798,0.87,null,"middle"],[6,3,123,"m",70,76,74,75,81,85,80,1,1,0.97990321,1.00948,0.99224,0,1,1,"dirt","middle"],[7,1,126,"c",77,84,81,76,90,89,91,1.005,1.05,1.00185495,0.997864,1.0058,0,1,1,"turf","middle"],[8,6,126,"m",81,87,86,81,94,91,95,1,1,1.01813565,0.998944,0.99332,0,1,1,"turf","middle"],[9,5,126,"f",81,84,77,92,84,87,83,1,1,0.97865373,1.005856,0.9976,0,1,1,"dirt","middle"],[10,11,126,"s",79,84,78,87,94,92,94,1.002,1.01,1,1,0.99204,1,0.94607,0.87,null,"middle"],[11,2,126,"f",92,88,85,99,96,94,96,1.005,1.05,1,1,1.00888,1,0.94309475,0.87,null,"middle"]]]];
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
report.push({n,peak,over,gateEvents:allGate.length,half:rr(span(.5)),late:rr(span(.75)),tail:rr(res.at(-1).lengthsBehind),timeGap:rr(res.at(-1).finishTime-res[0].finishTime),draft:rr(100*draft/total),boxed:rr(100*box/total),lateral:rr(lateral/ai.length),reserve:rr(reserve/ai.length),slow,low,aiCount:ai.length,pstat,winner:res[0].horse.style.id,closerRanks:res.filter(r=>r.horse.style.id==='closer').map(r=>r.rank),closerMargins:res.filter(r=>r.horse.style.id==='closer').map(r=>r.lengthsBehind),playerMargin:player?res.find(r=>r.horse.number===pnum).lengthsBehind:null});
}
if(verify&&player)check(report.some(r=>r.pstat.minimumTapInterval!==null&&r.pstat.minimumTapInterval<=.401),'0.4-second wheel cooldown reachable on fixed step');
return {core,report};
}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module){const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');console.log(JSON.stringify(run(read('js/data.js'),read('js/engine.js'),{player:process.argv.includes('--player'),verify:true}),null,2));}
