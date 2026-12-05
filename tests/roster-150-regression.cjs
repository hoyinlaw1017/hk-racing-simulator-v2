'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../js/data.js'),'utf8');
const legacyNames=["金鎗王者","浪漫勇士","加州星球","嘉應高昇","美麗傳承","精英大師","雄心威龍","翠河精神","靚蝦王牌","好爸爸威","步步友愛","威爾頓星","巴基之星","時時精綵","福逸天下","金鑽貴人","錶之銀河","遨遊氣泡","永遠美麗","賢者無敵","維港智能","直線力山","多巴先生","將王再現","發財先鋒","紅運帝王","中華盛世","包裝必勝","神虎龍駒","好眼光彩","緊張大師","川河尊駒","星運明爵","旋風飛影","幸運有您","安騁千里","大至尊寶","知足常樂","笑傲江湖","龍船狀元","健康愉快","天足貓咪","旗幟鬥士","駿馬快車","得勝威龍","飛鷹翱翔","雪勇神駒","魅力知遇","喜至寶貝","無敵勇士","皇龍飛將","驕陽明駒","手機錶霸","精算暴雪","魔術控制","華麗再勝","氣勢如虹","紫荊綻放","香江名駒","東方飛龍","黃金時代","烈火戰車","雷霆萬鈞","風雲再起"];
const revision='hkjc-2026-12-03-150';
const newNames=["祝願","舉步生風","白鷺金剛","光年魅力","小鳥天堂","美麗同享","百賀飛駒","顏色之皇","天將龍駒","數字天文","天天同樂","翠紅","紫荊盛勢","康樂高球","大至尊","嘉應奇兵","包裝天將","包裝戰仕","星際快車","包裝福星","君子傳承","銀亮奔騰","安騁","超輕鬆","大浪圖田","美麗星晨","風再起時","寶進","時時精準","馬上封侯","浪漫戰神","長勝隊長","安都","泉州神話","好實力","嘉益善","連連幸運","雪毽神駒","專業大師","名揚四海","大眾福星","冷娃","潮州精神","快路","共享富裕","閃電小子","嘉應勇將","香港心","祥勝將領","綠色鐵蹄","有財有勢","金聖","北斗福星","超開心","熱氣球","活力精神","喜悅駒","逍遙","開心孖寶","鋼鐵安防","友聲友色","奮鬥輝煌","澳華發發","抱百嶺","開心三多","經典多寶","我最好","顏色的顏","龍傲綾羅","創科群英","非凡時刻","籐王駒","豐功偉績","飈誌","型到爆","快樂老撾","果然僥倖","架勢奇爸","君達得","勁騷","勇者無敵","歷險大將","多彩多姿","不勞而獲","輕鬆大少","鑽飾閃耀"];
let reads=0;
const storage=new Map(),ls={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
const Abort=class{constructor(){this.signal={};}abort(){}};
const Encoder=class{encode(s){return {length:encodeURIComponent(s).replace(/%[0-9A-F]{2}/g,'x').length};}};
const init=(config={})=>{
 const doc={schemaVersion:1,revision:'test-old',config,fixedMeetings:[]};
 return new Function('localStorage','fetch','AbortController','TextEncoder','HKCloud',source+'\nreturn HKData;')(ls,async()=>{reads++;return {ok:true,text:async()=>JSON.stringify(doc)};},Abort,Encoder,{readOfficial:async()=>{reads++;return doc;}});
};
async function main(){
 const a=init({horseNames:legacyNames});await a.loadPublicConfig();
 assert.equal(a.HORSE_NAMES.length,150);assert.equal(new Set(a.HORSE_NAMES).size,150);
 assert.deepEqual(a.HORSE_NAMES,[...legacyNames,...newNames]);
 const isV3=typeof a.getLocalCatalog==='function';
 if(isV3){
   const catalog=a.getLocalCatalog();
   assert.equal(new Set(catalog.map(h=>h.horseId)).size,150);
   for(const [name,rating] of [["祝願",125],["舉步生風",121],["白鷺金剛",118],["光年魅力",115],["小鳥天堂",114],["美麗同享",113],["百賀飛駒",110],["顏色之皇",110],["天將龍駒",110],["數字天文",108],["天天同樂",107],["翠紅",107],["紫荊盛勢",105],["康樂高球",102],["大至尊",102],["嘉應奇兵",99],["包裝天將",99],["包裝戰仕",98],["星際快車",98],["包裝福星",96],["君子傳承",95],["銀亮奔騰",95],["安騁",94],["超輕鬆",94],["大浪圖田",94],["美麗星晨",92],["風再起時",91],["寶進",90],["時時精準",86],["馬上封侯",85],["浪漫戰神",84],["長勝隊長",78],["安都",78],["泉州神話",76],["好實力",75],["嘉益善",73],["連連幸運",73],["雪毽神駒",72],["專業大師",72],["名揚四海",71],["大眾福星",70],["冷娃",70],["潮州精神",69],["快路",69],["共享富裕",69],["閃電小子",67],["嘉應勇將",67],["香港心",66],["祥勝將領",65],["綠色鐵蹄",60],["有財有勢",60],["金聖",59],["北斗福星",58],["超開心",57],["熱氣球",56],["活力精神",52],["喜悅駒",52],["逍遙",52],["開心孖寶",47],["鋼鐵安防",47],["友聲友色",46],["奮鬥輝煌",45],["澳華發發",44],["抱百嶺",43],["開心三多",42],["經典多寶",41],["我最好",40],["顏色的顏",40],["龍傲綾羅",58],["創科群英",49],["非凡時刻",59],["籐王駒",38],["豐功偉績",35],["飈誌",33],["型到爆",32],["快樂老撾",30],["果然僥倖",28],["架勢奇爸",23],["君達得",36],["勁騷",34],["勇者無敵",32],["歷險大將",29],["多彩多姿",30],["不勞而獲",21],["輕鬆大少",22],["鑽飾閃耀",34]]){assert.equal(catalog.find(h=>h.name===name).rating,rating);}
   const legacy=catalog.slice(0,64);
   legacy[0].name='已改名測試駒';legacy[0].stats.speed=91;legacy[1].active=false;
   const b=init({localHorses:legacy,horseNames:legacy.filter(h=>h.active).map(h=>h.name)});await b.loadPublicConfig();
   assert.equal(b.getLocalCatalog().length,150);assert.equal(b.HORSE_NAMES.length,149);
   assert.deepEqual(b.getLocalCatalog().slice(0,64),legacy);
   assert.equal(b.getLocalCatalog()[0].horseId,catalog[0].horseId);
   const trimmed=b.getLocalCatalog().slice(0,-1);assert(b.saveAdminConfig({localHorses:trimmed}));
   const published=JSON.parse(b.getPublicationJSON());assert.equal(published.config.localRosterRevision,revision);
   const c=init(published.config);await c.loadPublicConfig();assert.equal(c.getLocalCatalog().length,149);
 }else{
   assert(a.saveAdminConfig({horseNames:a.HORSE_NAMES.slice(0,-1)}));
   const published=JSON.parse(a.getPublicationJSON());assert.equal(published.config.localRosterRevision,revision);
   const c=init(published.config);await c.loadPublicConfig();assert.equal(c.HORSE_NAMES.length,149);
 }
 console.log('PASS roster 150 unique, legacy preservation, no unintended re-add after publish; mock reads='+reads+', physics races=0');
}
main().catch(e=>{console.error(e);process.exitCode=1;});