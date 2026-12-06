'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../js/firebase-cloud.js'),'utf8');
async function main(){
 const calls=[],imports=[],instance={},user={uid:'test-uid'},auth={currentUser:user,authStateReady:async()=>{calls.push('authReady');}},db={};
 const libs={
  'firebase-app.js':{initializeApp:()=>{calls.push('app');return instance;}},
  'firebase-app-check.js':{ReCaptchaEnterpriseProvider:class{constructor(key){assert.equal(typeof key,'string');assert(key.length>20);}},
    initializeAppCheck:(app,options)=>{assert.equal(app,instance);assert.equal(options.isTokenAutoRefreshEnabled,true);calls.push('appCheck');}},
  'firebase-auth.js':{getAuth:app=>{assert.equal(app,instance);calls.push('auth');return auth;}},
  'firebase-firestore.js':{getFirestore:app=>{assert.equal(app,instance);calls.push('db');return db;},
    doc:(database,...parts)=>{assert.equal(database,db);return parts.join('/');},
    getDocFromServer:async p=>{calls.push('read:'+p);return {exists:()=>true,data:()=>({revision:'test',payload:'{"revision":"test"}'})};}}
 };
 const loader=async url=>{const name=url.split('/').pop();imports.push(name);assert(libs[name]);return libs[name];};
 const cloud=new Function('loadModule',source.replace(/\bimport\(/g,'loadModule(')+'\nreturn HKCloud;')(loader);
 const result=await Promise.all([cloud.ready(),cloud.ready(),cloud.readOfficial()]);
 assert.equal(result[0],user);assert.equal(result[1],user);assert.equal(result[2].revision,'test');
 assert.deepEqual(calls,['app','appCheck','auth','db','authReady','read:globalConfig/official']);
 assert.equal(imports.length,4);
 await cloud.ready();assert.equal(imports.length,4);assert.equal(calls.length,6);
 console.log('PASS single App Check initialization before Auth/Firestore; one requested mock document read; no extra cloud operations or physics races.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});