'use strict';
const fs=require('node:fs'),path=require('node:path');
function matrix(data,engine){
 const {HKData,HKPhysicsCore:C}=new Function('HKSound',data+'\n'+engine+'\nreturn {HKData,HKPhysicsCore};')(new Proxy({},{get:()=>()=>{}}));
 const styles=['front','stalker','midfield','closer'],dist=1600,venue=HKData.VENUES.find(v=>v.id==='st_turf'),going=HKData.GOINGS.turf.find(g=>g.id==='G');
 const results=[],start=Date.now(),dt=2.45/60,real=1/60;
 for(const style of styles)for(const tactic of styles){
  const horse={number:1,name:style,draw:1,weight:122,style:HKData.RUNNING_STYLES.find(s=>s.id===style),stats:{speed:80,stamina:80,accel:80,gate:80},jockey:{skill:90,gateSkill:90,whipSkill:90},paddock:{speedMult:1,stamMult:1},surfaceFit:1,goingFit:1,courseFit:1,preferredDistance:'mile',preferredSurface:'turf'};
  const profile=C.profile(horse,going,1,{distance:dist,venue,going,environment:{bias:0}});
  const r={...profile,horse,lane:3.15,x:0,stamina:profile.maxStamina,speed:0,whipPower:1,whipBoostTimer:0};
  r.speed=C.gateSpeed(r,'perfect');
  let cooldown=0,t=0,whips=0,emptyAt=null,at400=null,last400Time=null,peak=0;
  for(let i=0;i<24000&&r.x<dist;i++){
   if(i%120===0&&Date.now()-start>15000)throw Error('matrix budget');
   const z=r.x/dist,rem=dist-r.x;
   // Four fixed tactical scripts, equal horse stats, same perfect gate and whip quality.
   // No cover or traffic. Tactics differ only in commands and timing of paid whips.
   const u=tactic==='front'?(z<.24||z>.82?C.PACE.push:C.PACE.cruise):tactic==='stalker'?(z<.08||z>.73?C.PACE.push:z<.30?C.PACE.hold:C.PACE.cruise):tactic==='midfield'?(z<.24?C.PACE.hold:z<.61?C.PACE.cruise:C.PACE.push):(z<.52?C.PACE.hold:z<.76?C.PACE.cruise:C.PACE.push);
   const wheel=rem<=200,attack=tactic==='front'?wheel:tactic==='stalker'?z>.80:tactic==='midfield'?z>.61:z>.76;
   cooldown=Math.max(0,cooldown-real);
   if(attack&&cooldown<=1e-9&&(wheel||r.whipBoostTimer<=.08)){
    const spec=C.whip(r,'perfect',wheel);if(spec){whips++;cooldown=spec.cooldown;}
   }
   const old=r.speed;r.whipBoostTimer=Math.max(0,r.whipBoostTimer-real);
   const boost=C.burstResponse?C.burstResponse(r):r.whipBoostTimer>0?r.whipPower-1:0;
   r.speed=C.stride(r,u,boost,dist,{aheadGap:999,aheadSpeed:999,drafting:false},dt);
   const step=(old+r.speed)*.5*dt;
   if(r.x+step>=dist){t+=(dist-r.x)/step*dt;r.x=dist;}else{r.x+=step;t+=dt;}
   if(r.stamina<=0&&emptyAt===null)emptyAt=r.x;
   if(r.x>=dist-400&&at400===null){at400=100*r.stamina/r.maxStamina;last400Time=t;}
   if(r.x>=dist-400)peak=Math.max(peak,r.speed);
  }
  if(r.x<dist||!Number.isFinite(t)||r.stamina<0)throw Error('bad finish');
  results.push({style,tactic,time:+t.toFixed(3),energy:+(100*r.stamina/r.maxStamina).toFixed(2),emptyAt:emptyAt===null?null:+emptyAt.toFixed(1),at400:+at400.toFixed(2),last400:+(t-last400Time).toFixed(3),peak:+peak.toFixed(3),whips});
 }
 return results;
}
if(typeof module!=='undefined')module.exports={matrix};
if(typeof require!=='undefined'&&require.main===module){const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');console.log(JSON.stringify(matrix(read('js/data.js'),read('js/engine.js')),null,2));}
