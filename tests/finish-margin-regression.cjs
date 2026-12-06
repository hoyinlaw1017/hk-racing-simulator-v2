'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const sound=new Proxy({}, {get:()=>()=>{}});
const {HKData,HKRaceEngine}=new Function('HKSound',read('js/data.js')+'\n'+read('js/engine.js')+'\nreturn {HKData,HKRaceEngine};')(sound);
const fixture=[[10,112.3620,0],[9,116.3695,28.4],[8,116.4588,28.7],[5,116.4972,30.2],[4,116.8590,32.8],[3,116.8874,32.3],[11,116.9835,33.7],[6,117.1185,33.4],[12,117.6399,38.4],[1,118.4801,41.8],[2,118.7377,44.2],[7,121.4544,61.1]];
function finish(rows,speed){
 let outcome;
 const runners=rows.map(([number,finishTime,oldMargin],i)=>({horse:{number,name:'test '+number,jockey:{name:'test'}},finishTime,finishSpeed:i===0?speed:12,oldMargin}));
 const engine={phase:'running',mode:'betting',finishOrder:[...runners].reverse(),runners,humanPlayers:[],roomBettors:[],betHorseNums:[],race:{distance:2000},replayFrames:[],replayEvents:[],replayInputs:[],_emitCommentary(){},_recordReplayFrame(){},onFinish:o=>outcome=o,_winnerCrossing:new Map(runners.map(r=>[r,r.oldMargin]))};
 HKRaceEngine.RaceEngine.prototype._finalizeRace.call(engine);return outcome;
}
const o=finish(fixture,19.26);
assert.deepEqual(o.results.map(r=>r.horse.number),fixture.map(r=>r[0]));
assert.deepEqual(o.results.map(r=>r.finishTime),fixture.map(r=>r[1]));
assert(o.results.every((r,i)=>i===0?r.lengthsBehind===0:r.lengthsBehind>o.results[i-1].lengthsBehind));
assert.equal(o.results[4].marginStr,'35.4馬位');assert.equal(o.results[5].marginStr,'35.6馬位');
assert.equal(o.results[6].marginStr,'36.3馬位');assert.equal(o.results[7].marginStr,'37.4馬位');
assert.equal(o.replayData.marginBasis,'finish-time-winner-speed-v1');assert.equal(o.replayData.marginReferenceSpeed,19.26);assert.equal(o.isPhotoFinish,false);
const close=finish([[1,100,0],[2,100.005,0.5],[3,100.025,0.7],[4,100.045,0.9]],19.6);
assert.equal(close.results[1].marginStr,'鼻位');assert.equal(close.results[2].marginStr,'短馬頭位');assert.equal(close.isPhotoFinish,true);
assert.equal(finish([[1,100,0],[2,100,0]],18).results[1].marginStr,'0馬位');
assert.equal(finish([[1,100,0],[2,100.1,1]],NaN).replayData.marginReferenceSpeed,16);
assert.equal(HKData.formatMargin(1.75),'1-3/4馬位');
console.log('PASS: replay 12 finish times, two inversions removed, near finish/zero difference, invalid speed fallback, metadata.');
