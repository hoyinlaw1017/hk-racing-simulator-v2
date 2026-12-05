'use strict';
// A hard per-process budget. No retry, no unbounded seed sweep.
const MAX_RACES=20, MAX_STEPS=24000, MAX_MS=15000;
function createBudget(){const started=Date.now();let races=0;function time(){if(Date.now()-started>MAX_MS)throw Error('Test time budget exceeded (15s); stop and report');}
return {start(){time();if(++races>MAX_RACES)throw Error('Race budget exceeded (20); stop and report');},step(i){if(i>=MAX_STEPS)throw Error('Step budget exceeded');if(i%120===0)time();},get count(){return races;}};}
function seedCount(raw, fallback=2, max=3){if(raw===undefined)return Math.min(fallback,max);const n=Number(raw);if(!Number.isInteger(n)||n<1||n>max)throw Error('Seed count must be 1–'+max);return n;}
module.exports={createBudget,seedCount,MAX_RACES,MAX_STEPS,MAX_MS};
