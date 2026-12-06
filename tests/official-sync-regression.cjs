'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../js/data.js'),'utf8');
const lsMap=new Map(),ls={getItem:k=>lsMap.get(k)||null,setItem:(k,v)=>lsMap.set(k,v),removeItem:k=>lsMap.delete(k)};
const Encoder=class{encode(s){return {length:encodeURIComponent(s).replace(/%[0-9A-F]{2}/g,'x').length};}};
let reads=0,fail=false,doc={schemaVersion:1,revision:'old',config:{},fixedMeetings:[]};
const load=()=>new Function('localStorage','HKCloud','TextEncoder',source+'\nreturn HKData;')(ls,{readOfficial:async()=>{reads++;if(fail)throw Error('mock offline');return JSON.parse(JSON.stringify(doc));}},Encoder);
async function main(){
 const game=load();await game.loadPublicConfig();assert.equal(reads,1);
 // Generate one single-race template (no physics). Ensure target in the field.
 const horses=game.getLocalCatalog(),target=horses.find(h=>h.name==='數字天文');
 assert(target);const id=target.horseId;
 for(const h of horses)if(h!==target)h.rating=40;
 const base={...game.getDefaultAdminConfig(),localHorses:horses,horseNames:horses.map(h=>h.name)};
 const t=base.meetingTemplates.find(x=>!x.isRandom);
 t.races=[{...t.races[0],minRating:105,maxRating:130,tag:'C1'}];
 base.meetingTemplates=[t];
 doc={schemaVersion:1,revision:'baseline',config:base,fixedMeetings:[]};
 await game.loadPublicConfig();const day=game.generateRaceMeeting(t.id,1),old=JSON.stringify(day);
 assert(day.races[0].horses.some(h=>h.horseId===id));
 const updated=JSON.parse(JSON.stringify(doc));updated.revision='new';
 const p=updated.config.localHorses.find(h=>h.horseId===id);
 p.stats={speed:99,stamina:99,accel:99,gate:99};p.styleId='front';p.trainer='羅富全';
 doc=updated;
 const before=reads;await Promise.all([game.loadPublicConfig(),game.loadPublicConfig()]);assert.equal(reads,before+1);
 const newDay=game.generateRaceMeeting(t.id,2),h=newDay.races[0].horses.find(h=>h.horseId===id);
 assert(h);assert.deepEqual(h.baseStats,p.stats);assert.equal(h.trainer,'羅富全');assert.equal(h.style.id,'front');assert.equal(newDay.configRevision,'new');
 assert.equal(JSON.stringify(day),old);
 // Fixed card based on older snapshot. New permanent data must replace stale profile, retain declared race-specific fields.
 const oldHorse=day.races[0].horses.find(h=>h.horseId===id);
 doc={...updated,revision:'fixed-new',fixedMeetings:[day]};
 await game.loadPublicConfig();const fixed=game.generateRaceMeeting(t.id,3),f=fixed.races[0].horses.find(h=>h.horseId===id);
 assert.deepEqual(f.baseStats,p.stats);assert.equal(f.trainer,p.trainer);assert.equal(f.style.id,'front');
 assert.equal(f.number,oldHorse.number);assert.equal(f.draw,oldHorse.draw);assert.equal(f.weight,oldHorse.weight);
 assert(Number.isFinite(f.powerScore));assert.equal(fixed.configRevision,'fixed-new');
 assert(fixed.races[0].horses.every(h=>Number.isFinite(h.winOdds)&&Number.isFinite(h.winProb)));
 // No write and no fallback to obsolete bundled values after failure.
 fail=true;const stale=await game.loadPublicConfig();assert.equal(stale.source,'stale');assert.equal(stale.revision,'fixed-new');
 assert.equal(game.getLocalCatalog().find(h=>h.horseId===id).trainer,p.trainer);
 assert.equal(JSON.stringify(day),old);
 fail=false;doc={...doc,revision:'retired',config:{...doc.config,localHorses:doc.config.localHorses.map(h=>h.horseId===id?{...h,active:false}:h),horseNames:doc.config.horseNames.filter(n=>n!==p.name)}};
 await game.loadPublicConfig();assert.throws(()=>game.generateRaceMeeting(t.id,4),/已退役/);
 console.log('PASS fresh revisions, one coalesced refresh, base stats/trainer/style sync, fixed card preserved draw/weight, retirement guard, stale fallback, immutable old snapshot; '+reads+' mocked reads, 0 writes, 0 physics races.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});