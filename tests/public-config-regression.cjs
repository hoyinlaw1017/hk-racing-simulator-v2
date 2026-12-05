'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const code=fs.readFileSync(path.join(__dirname,'../js/data.js'),'utf8');
const base={schemaVersion:1,revision:'test-1',config:{},fixedMeetings:[]};
function instance(storage,doc){
  const ls={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  const request=async()=>({ok:true,text:async()=>JSON.stringify(doc)});
  // Supply browser APIs explicitly, including in restricted JS test runtimes.
  const abort=class{constructor(){this.signal={};}abort(){}};
  const encoder=class{encode(v){return {length:encodeURIComponent(v).replace(/%[0-9A-F]{2}/g,'x').length};}};
  return new Function('localStorage','fetch','AbortController','TextEncoder',code+'\nreturn HKData;')(ls,request,abort,encoder);
}
async function main(){
  const storage=new Map([['hk_racing_admin_config_v1',JSON.stringify({horseNames:Array.from({length:12},(_,i)=>'legacy-'+i)})]]);
  const a=instance(storage,base);assert.equal((await a.loadPublicConfig()).source,'network');
  assert(!a.HORSE_NAMES.includes('legacy-0'));
  const names=['全網測試馬',...a.HORSE_NAMES.slice(1)];
  assert(a.saveAdminConfig({horseNames:names}));assert(a.HORSE_NAMES.includes('全網測試馬'));
  const b=instance(storage,base);await b.loadPublicConfig();assert(!b.HORSE_NAMES.includes('全網測試馬'));
  assert(b.restoreAdminDraft());assert(b.HORSE_NAMES.includes('全網測試馬'));
  const meeting=b.generateRaceMeeting('hkir',1);
  meeting.races[0].horses[0].name='官方固定馬';
  meeting.races[0].status='finished';meeting.races[0].results=[{personal:'PRIVATE'}];meeting.races[0].savedReplayBundle={secret:'PRIVATE'};
  b.stageFixedMeeting(meeting);
  const doc=JSON.parse(b.getPublicationJSON());assert(!JSON.stringify(doc).includes('PRIVATE'));
  const c=instance(new Map(),doc);assert.equal((await c.loadPublicConfig()).source,'network');
  assert(c.HORSE_NAMES.includes('全網測試馬'));
  const fixed=c.generateRaceMeeting('hkir',10);
  assert.equal(fixed.races[0].horses[0].name,'官方固定馬');assert.equal(fixed.races[0].status,'open');assert.equal(fixed.races[0].results,null);assert.equal(fixed.meetingNumber,10);
  const invalid={...doc,config:{horseNames:['bad']}};
  assert.throws(()=>c.validatePublicConfig(invalid));
  const fallback=instance(storage,invalid);assert.equal((await fallback.loadPublicConfig()).source,'cache');
  assert.throws(()=>fallback.getPublicationJSON());
  console.log('PASS: legacy isolation, draft isolation, official load, fixed racecard, no private result, invalid config and cache fallback. Physics races: 0.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});