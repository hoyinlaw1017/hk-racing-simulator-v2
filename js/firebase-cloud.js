// Public Firebase Web App config, not an admin credential.
const HKCloud = (()=>{
  const config={
  "apiKey": "AIzaSyAjnlqk1nEb3K2EC_B9kAXVRhpcKR8tvg4",
  "authDomain": "hk-racing-simulator-v3.firebaseapp.com",
  "projectId": "hk-racing-simulator-v3",
  "storageBucket": "hk-racing-simulator-v3.firebasestorage.app",
  "messagingSenderId": "675621441789",
  "appId": "1:675621441789:web:585f0ed8eef46742652e94",
  "measurementId": "G-DB5M5QL2LY"
};
  const sdk='https://www.gstatic.com/firebasejs/13.4.0/';
  // Public score-based reCAPTCHA Enterprise site key; never put a private key here.
  const appCheckSiteKey='6LfwN0AuAAAAABjYKZ3kauCO46Uk7c-55C1INzq1';
  let api=null,auth=null,db=null,starting=null;
  const bytes=s=>new TextEncoder().encode(s).length;
  const ensure=(ok,msg)=>{if(!ok)throw Error(msg);};
  async function init(){
    if(!starting)starting=(async()=>{
      const [app,a,d,ac]=await Promise.all([import(sdk+'firebase-app.js'),import(sdk+'firebase-auth.js'),import(sdk+'firebase-firestore.js'),import(sdk+'firebase-app-check.js')]);
      const instance=app.initializeApp(config);
      // Initialize before Auth/Firestore; SDK obtains and caches tokens.
      // Let the Console TTL control refresh frequency. No manual token requests or polling.
      ac.initializeAppCheck(instance,{
        provider:new ac.ReCaptchaEnterpriseProvider(appCheckSiteKey),
        isTokenAutoRefreshEnabled:true
      });
      auth=a.getAuth(instance);db=d.getFirestore(instance);api={...a,...d};
      await auth.authStateReady();
      return auth.currentUser;
    })();
    return starting;
  }
  async function ready(){return init();}
  function currentUser(){return auth?.currentUser||null;}
  function requireUser(uid){const u=currentUser();ensure(u&&(!uid||u.uid===uid),'請重新登入正確帳戶');return u;}
  async function login(){await init();return (await api.signInWithPopup(auth,new api.GoogleAuthProvider())).user;}
  async function logout(){await init();return api.signOut(auth);}
  async function isAdmin(){await init();const u=requireUser();const s=await api.getDocFromServer(api.doc(db,'admins',u.uid));return s.exists()&&s.data().active===true;}
  async function readOfficial(){await init();const s=await api.getDocFromServer(api.doc(db,'globalConfig','official'));if(!s.exists())return null;const v=s.data();const doc=JSON.parse(v.payload);ensure(doc.revision===v.revision,'官方資料版本不一致');return doc;}
  async function publishOfficial(doc,expected){
    await init();const u=requireUser();ensure(await isAdmin(),'此帳戶未獲管理員授權');
    const payload=JSON.stringify(doc);ensure(bytes(payload)<=384000,'官方設定超出大小限制');
    const r=api.doc(db,'globalConfig','official');
    await api.runTransaction(db,async tx=>{
      requireUser(u.uid);const s=await tx.get(r);const actual=s.exists()?s.data().revision:null;
      ensure(actual===expected,'官方資料已由其他管理員更新，請重新整理，勿覆蓋新版本');
      tx.set(r,{schemaVersion:1,revision:doc.revision,payload,updatedAt:api.serverTimestamp(),updatedBy:u.uid});
    },{maxAttempts:2});
  }
  function cleanSave(profile,session){
    ensure(profile&&typeof profile==='object'&&!Array.isArray(profile)&&session?.meeting&&Array.isArray(session.meeting.races)&&session.meeting.races.length>0,'存檔格式不完整');
    const payload=JSON.stringify({profile,session});ensure(bytes(payload)<=700000,'存檔太大，請匯出備份');
    return payload;
  }
  async function readSave(uid){
    await init();requireUser(uid);const s=await api.getDocFromServer(api.doc(db,'players',uid,'saves','current'));
    if(!s.exists())return {revision:0,data:null};
    const v=s.data(),data=JSON.parse(v.payload);cleanSave(data.profile,data.session);
    ensure(Number.isSafeInteger(v.revision)&&v.revision>0,'雲端存檔版本錯誤');
    return {revision:v.revision,data};
  }
  async function writeSave(uid,profile,session,expected){
    await init();requireUser(uid);const payload=cleanSave(profile,session),r=api.doc(db,'players',uid,'saves','current');
    ensure(Number.isSafeInteger(expected)&&expected>=0,'請先讀取雲端存檔');
    return api.runTransaction(db,async tx=>{
      requireUser(uid);const s=await tx.get(r),rev=s.exists()?s.data().revision:0;
      ensure(rev===expected,'另一裝置已更新雲端存檔，請先備份本機，再載入雲端');
      tx.set(r,{schemaVersion:1,revision:rev+1,payload,updatedAt:api.serverTimestamp()});return rev+1;
    },{maxAttempts:2});
  }
  return {ready,currentUser,login,logout,isAdmin,readOfficial,publishOfficial,readSave,writeSave,cleanSave};
})();
