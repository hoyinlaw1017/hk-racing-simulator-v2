'use strict';
const fs=require('node:fs'),path=require('node:path');
const styles=['front','stalker','midfield','closer'];
function run(data,engine,cases){
 if(cases.length>20)throw Error('batch >20');
 const anchor='r.aiEffort=C.aiPace(r,dist,traffic,pack);';
 if(engine.split(anchor).length!==2)throw Error('pace test anchor changed');
 // Test-only command intervention, at the same AI decision point as live commands.
 // No production change to position, speed, energy, physics, attack timing or lane rules.
 let scenario;
 const policy=(r,dist,traffic,pack,normal,C)=>{
  const p=r.x/dist,style=r.horse.style.id;
  if(scenario.probe===r.horse.number){
   if(scenario.strategy==='patient')return p<.38?C.PACE.hold:p<.75?C.PACE.cruise:C.PACE.push;
   // Proactive positioning: make an early effort, settle, then launch earlier.
   return p<.10||p>=.66?C.PACE.push:p<.42?C.PACE.cruise:traffic.drafting?C.PACE.hold:C.PACE.cruise;
  }
  if(p<.40){
   if(scenario.pace==='slow')return style==='front'?C.PACE.cruise:C.PACE.hold;
   if(scenario.pace==='fast'&&(style==='front'||style==='stalker'))return C.PACE.push;
  }
  return normal;
 };
 const patched=engine.replace(anchor,'r.aiEffort=pacePolicy(r,dist,traffic,pack,C.aiPace(r,dist,traffic,pack),C);');
 const {HKData,HKRaceEngine,HKPhysicsCore:C}=new Function('HKSound','pacePolicy',data+'\n'+patched+'\nreturn {HKData,HKRaceEngine,HKPhysicsCore};')(new Proxy({},{get:()=>()=>{}}),policy);
 const check=(x,m)=>{if(!x)throw Error(m)},start=Date.now(),report=[],round=x=>+x.toFixed(3);
 for(const c of cases){
  scenario=c;
  const {pace,seed,probe,strategy}=c,dist=1600,venue=HKData.VENUES.find(v=>v.id==='st_turf'),going=HKData.GOINGS.turf.find(g=>g.id===(c.going||'G'));
  const horses=Array.from({length:8},(_,i)=>({number:i+1,draw:1+(i+seed)%8,name:'H'+(i+1),weight:122,style:HKData.RUNNING_STYLES.find(s=>s.id===styles[i%4]),stats:{speed:80,stamina:80,accel:80,gate:80},jockey:{name:'J'+(i+1),skill:90,gateSkill:90,whipSkill:90},paddock:{speedMult:1,stamMult:1},surfaceFit:1,goingFit:1,courseFit:1,isOverseas:false,overseasFit:1,overseasStamMult:1,preferredSurface:'turf',preferredDistance:'mile'}));
  let outcome;const race={raceNumber:100+seed,distance:dist,venue,going,environment:{weather:'clear',temperature:27,wind:0,bias:0},prize:1e6,horses},e=new HKRaceEngine.RaceEngine(race,{mode:'betting',playerHorseNum:null,seed,onFinish:o=>outcome=o});
  e._updateCommentaryAndEvents=()=>{};
  for(let i=0;i<24000&&e.phase!=='finished';i++){if(i%120===0)check(Date.now()-start<15000,'batch time budget');e._stepFixed(1/60);}
  check(outcome&&e.runners.every(r=>Number.isFinite(r.finishTime)&&r.stamina>=0&&r.stamina<=r.maxStamina&&r.speed<=19.7+1e-6),'finish invariant');
  const frames=outcome.replayData.frames,res=outcome.results;
  const atLead=x=>frames.find(f=>Math.max(...f.runners.map(r=>r.x))>=x);
  const span=x=>{const z=atLead(x).runners.map(r=>r.x);return Math.max(...z)-Math.min(...z);};
  let per=res.map(z=>{const n=z.horse.number;const at=x=>frames.find(f=>f.runners.some(r=>r.n===n&&r.x>=x));const a=at(400),b=at(800),k=at(1200),l=at(1400),last=frames.find(f=>f.runners.some(r=>r.n===n&&r.f));const ar=a.runners.find(r=>r.n===n),br=b.runners.find(r=>r.n===n),lr=l.runners.find(r=>r.n===n),fr=last.runners.find(r=>r.n===n);const mid=frames.filter(f=>f.t>=a.t&&f.t<=k.t).map(f=>f.runners.find(r=>r.n===n));return {n,style:z.horse.style.id,rank:z.rank,time:round(z.finishTime),margin:round(z.lengthsBehind),energy800:round(100*br.st/br.ms),energyFinish:round(100*fr.st/fr.ms),last400:round(z.finishTime-k.t),gap400:round(Math.max(...a.runners.map(r=>r.x))-ar.x),draft:round(100*mid.filter(r=>r.d).length/mid.length),slow:lr.s-fr.s>2};});
  report.push({...c,lead400:atLead(400).t,lead800:atLead(800).t,half:round(span(800)),late:round(span(1200)),tail:round(res.at(-1).lengthsBehind),winner:res[0].horse.style.id,per,probeResult:probe?per.find(r=>r.n===probe):null});
 }
 return report;
}
const paceCases=()=>['slow','normal','fast'].flatMap(pace=>[42,43,44].map(seed=>({pace,seed})));
const probeCases=()=>['slow','normal','fast'].flatMap(pace=>styles.flatMap((style,i)=>['patient','proactive'].map(strategy=>({pace,seed:42,probe:i+1,strategy}))));
if(typeof module!=='undefined')module.exports={run,paceCases,probeCases};
if(typeof require!=='undefined'&&require.main===module){
 const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
 const cases=process.argv.includes('--probe')?probeCases().filter(c=>c.pace===(process.argv[3]||'normal')):paceCases();
 console.log(JSON.stringify(run(read('js/data.js'),read('js/engine.js'),cases),null,2));
}
