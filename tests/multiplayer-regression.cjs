'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const code=fs.readFileSync(path.join(__dirname,'../js/multiplayer.js'),'utf8');
const packets=[], clients=[], timers=new Map();let timerId=0,dropStart=true, now=10000, delivered=0;
const intervals=new Map();
const fakeDate={now:()=>now};
const defer=fn=>Promise.resolve().then(fn);
const sound=new Proxy({}, {get:()=>()=>{}});
function mqttConnect(url,opts){
  const listeners=new Map(),subs=new Set();
  const c={connected:true,id:opts.clientId,subs,
    on(k,f){const a=listeners.get(k)||[];a.push(f);listeners.set(k,a);return c;},
    once(k,f){const w=(...a)=>{listeners.set(k,(listeners.get(k)||[]).filter(x=>x!==w));f(...a);};return c.on(k,w);},
    emit(k,...a){for(const f of [...(listeners.get(k)||[])])f(...a);},
    subscribe(t,o,cb){for(const x of Array.isArray(t)?t:[t])subs.add(x);if(cb)defer(()=>cb(null));},
    publish(t,p,o,cb){const m=JSON.parse(p);packets.push({t,m,q:o.qos});if(dropStart&&m.type==='race_start'&&t.endsWith('/to_all')){dropStart=false;return;}for(const other of clients)if(other.connected&&other.subs.has(t))defer(()=>{if(++delivered>1000)throw Error('Packet budget');other.emit('message',t,{toString:()=>p});});if(cb)defer(cb);},
    end(){c.connected=false;}
  };clients.push(c);defer(()=>c.emit('connect'));return c;
}
function instance(){return new Function('window','document','HKSound','performance','setTimeout','clearTimeout','setInterval','clearInterval','alert','Date',code+'\nreturn HKMultiplayer;')({mqtt:{connect:mqttConnect},addEventListener(){}},{addEventListener(){}},sound,{now:()=>now},(f)=>{timers.set(++timerId,f);return timerId;},id=>timers.delete(id),(f,ms)=>{intervals.set(++timerId,{f,ms});return timerId;},id=>intervals.delete(id),()=>{},fakeDate);}
async function flush(){for(let i=0;i<24;i++)await Promise.resolve();}
async function main(){
  const h=instance(),g=instance(),race={distance:1000,venue:{surface:'turf'},horses:[{number:1,draw:1},{number:2,draw:2}],tipsterPicks:[1,2]},meeting={races:[race,race]};
  const host=await h.createRoom({playerName:'host',mode:'jockey',initialMeeting:meeting});
  let starts=0, finishes=0, inputs=0, actions=0, outcome;
  g.setCallbacks({onRaceStart:m=>{starts++;g.createRemoteProxy(race,m.mode,g.getMyId(),m.humanPlayers,[]);return true;},onRaceFinish:o=>{finishes++;outcome=o;}});
  h.setCallbacks({onGuestInput:()=>inputs++,onGuestAction:()=>actions++});
  await g.joinRoom({roomCode:host.code,playerName:'guest'});await flush();
  g.setMyReady(true);await flush();
  assert(h.hostStartRace(0,race,42));await flush();assert.equal(starts,0,'drop start');
  g.requestRoomSync();await flush();assert.equal(starts,1,'recover start');
  g.requestRoomSync();await flush();assert.equal(starts,1,'duplicate start');
  g.sendGuestInput({urge:true});g.sendGuestAction();await flush();assert.equal(actions,1);
  const p=packets.findLast(p=>p.m.type==='jockey_action');clients[1].publish(p.t,JSON.stringify(p.m),{qos:1});await flush();assert.equal(actions,1,'duplicate action');
  const snap={ph:'running',cd:0,t:50,er:25,rp:1,rv:.5,r:[[1,850,1,17,1,44,100,0,0,32,null],[2,840,2,16,1,50,100,0,0,16,null]]};
  now+=100;h.hostBroadcastFrame({mode:'jockey',phase:'running',exportLiveSnapshot:()=>snap});await flush();assert.equal(g.getRemoteProxy().localReplayFrames.length,1);
  const final={...snap,ph:'finished',t:60,er:30,r:[[1,1001,1,15,1,30,100,0,0,8,59.5],[2,1000,2,15,1,25,100,0,0,8,60]]};
  const result={results:race.horses.map((horse,i)=>({horse,rank:i+1,finishTime:59.5+i*.5})),jockeyReports:{},replayData:{seed:42,difficulty:'standard',engineVersion:2,marginBasis:'finish-time-winner-speed-v1',marginReferenceSpeed:19.26}};
  // Independent small synthetic sequence: delayed and stale packets; no race physics.
  const q=g.createRemoteProxy(race,'jockey',g.getMyId(),[],[]);
  const sample=(er,x)=>({ph:'running',cd:0,t:er*2.45,er,rp:1,rv:.5,r:[[1,x,1,16,1,50,100,0,0,0,null],[2,x-1,2,16,1,50,100,0,0,0,null]]});
  q.applySnapshot(sample(0,0));
  let backward=0, maxStep=0, prev=0;
  const tick=(count)=>{for(let i=0;i<count;i++){now+=1000/60;q.update(1/60);const x=q.runners[0].x;if(x<prev-1e-8)backward++;maxStep=Math.max(maxStep,x-prev);prev=x;}};
  tick(12);q.applySnapshot(sample(.2,7.84));tick(18);
  q.applySnapshot(sample(.5,19.6));tick(120); // 2 seconds without a packet
  q.applySnapshot(sample(2.5,98));tick(60);
  q.applySnapshot(sample(.5,19.6));tick(12); // out-of-order
  assert.equal(backward,0);assert(maxStep<=1.31,'bounded visual motion');assert.equal(q.networkStats.staleSnapshots,1);
  assert(q.runners[0].x>30,'catch-up progresses');
  // Restore original race proxy to keep finish/replay test independent.
  const original=g.createRemoteProxy(race,'jockey',g.getMyId(),[],[]);
  original.applySnapshot(snap);
  h.hostFinishRace(result,{exportLiveSnapshot:()=>final});await flush();assert.equal(finishes,1);assert.equal(outcome.replayData.engineVersion,2);assert.equal(outcome.replayData.frames.at(-1).runners[1].st,25);assert.equal(outcome.replayData.frames.at(-1).runners[1].ft,60);assert.equal(outcome.replayData.seed,42);assert.equal(outcome.replayData.marginBasis,'finish-time-winner-speed-v1');assert.equal(outcome.replayData.marginReferenceSpeed,19.26);
  const finishPacket=packets.findLast(p=>p.m.type==='race_finish');clients[0].publish(finishPacket.t,JSON.stringify(finishPacket.m),{qos:1});await flush();assert.equal(finishes,1);
  // Last Will and 30-second interruption in results must not evict anyone.
  const hostTopic=packets.find(p=>p.m.type==='race_finish').t;
  clients[0].publish(hostTopic,JSON.stringify({type:'host_offline'}),{qos:1});await flush();
  assert(g.isInRoom(),'host Last Will keeps guest');
  // Advance timers regularly, withholding guest packets for 30s, then restore.
  clients[1].connected=false;
  for(let i=0;i<15;i++){now+=2000;for(const {f,ms} of [...intervals.values()])if(ms===2000)f();await flush();}
  assert.equal(h.getRoom().players.length,2,'result grace keeps guest');
  assert(g.isInRoom(),'result grace keeps room');
  clients[1].connected=true;
  for(const {f,ms} of [...intervals.values()])if(ms===2000)f();await flush();
  assert.equal(h.getRoom().players.length,2);
  h.hostAdvanceRace(1);await flush();clients[0].publish(finishPacket.t,JSON.stringify(finishPacket.m),{qos:1});await flush();assert.equal(finishes,1);assert.equal(g.getRoom().currentRaceIdx,1);
  h.leaveRoom(true);g.leaveRoom(true);
  console.log(JSON.stringify({starts,finishes,inputs,actions,delivered,simulatedRaces:0,visualFrames:222,backward,maxStep:+maxStep.toFixed(3),stale:q.networkStats.staleSnapshots,graceTestSeconds:30}));
}
main().catch(err=>{console.error(err);process.exitCode=1;});