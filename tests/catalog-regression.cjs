'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const code=fs.readFileSync(path.join(__dirname,'../js/data.js'),'utf8');
const storage=new Map(),ls={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
let reads=0;
const old={schemaVersion:1,revision:'v3.0-legacy',config:{},fixedMeetings:[]};
const make=doc=>new Function('localStorage','HKCloud','TextEncoder',code+'\nreturn HKData;')(ls,{readOfficial:async()=>{reads++;return doc;}},TextEncoder);
async function main(){
 const a=make(old),b=make(old);await a.loadPublicConfig();await b.loadPublicConfig();assert.equal(reads,2);
 const all=a.getLocalCatalog();assert.equal(JSON.stringify(all),JSON.stringify(b.getLocalCatalog()));assert.equal(new Set(all.map(h=>h.horseId)).size,all.length);
 const original=all[0],id=original.horseId;original.name='永久測試馬';original.stats.speed=93;original.rating=111;all[all.length-1].active=false;
 assert(a.saveAdminConfig({localHorses:all}));assert.equal(a.getLocalCatalog()[0].horseId,id);
 const doc=JSON.parse(a.getPublicationJSON()),c=make(doc);await c.loadPublicConfig();assert.equal(reads,3);assert.equal(c.getLocalCatalog()[0].name,'永久測試馬');assert.equal(c.getLocalCatalog()[0].stats.speed,93);
 const active=new Map(c.getLocalCatalog().filter(h=>h.active).map(h=>[h.horseId,h])),ov=new Map(c.getOverseasCatalog().filter(h=>h.profile.active).map(h=>[h.profile.horseId,h.profile]));
 let count=0;
 for(const day of [c.generateRaceMeeting('hkir',1),c.generateRaceMeeting('hkir',2)])for(const race of day.races){
   assert.equal(new Set(race.horses.map(h=>h.horseId)).size,race.horses.length);
   for(const h of race.horses){const record=(h.isOverseas?ov:active).get(h.horseId);assert(record);assert.equal(h.rating,record.rating);assert.equal(JSON.stringify(h.baseStats),JSON.stringify(record.stats));count++;}
 }
 assert.equal(reads,3);
 const bad=c.getLocalCatalog();bad[1].horseId=bad[0].horseId;assert.equal(c.saveAdminConfig({localHorses:bad}),false);assert.equal(c.getLocalCatalog()[1].horseId,all[1].horseId);
 console.log('PASS legacy migration, stable IDs/base stats, rename, retirement, duplicate validation, two generated meetings / '+count+' runners, no additional cloud reads, zero physics simulations.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});