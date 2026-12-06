'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const html=read('index.html'),css=read('css/style.css'),app=read('js/app.js');
const start=app.indexOf('  function compactCloudIndicator('),end=app.indexOf('  function renderCompactCloudStatus(',start);
assert(start>=0&&end>start);
const status=new Function(app.slice(start,end)+'\nreturn compactCloudIndicator;')();
const fresh={source:'firebase'},stale={source:'stale'};
assert.deepEqual(status('本機有未同步存檔，另一裝置已更新。先匯出備份，再手動載入雲端。',fresh,false),{text:'存檔衝突',level:'warning'});
assert.equal(status('同步暫停：網絡錯誤',fresh,false).level,'warning');
assert.equal(status('已同步雲端 v13',stale,false).text,'資料未更新');
assert.equal(status('已同步雲端 v13',fresh,false).level,'ok');
assert.equal(status('待同步（本機已儲存）',fresh,false).level,'pending');
assert.equal(status('訪客模式（本機）',fresh,false).text,'訪客');
const begin=html.indexOf('<details id="topbar-menu"'),finish=html.indexOf('</details>',begin);
assert(begin>=0&&finish>begin);
const menu=html.slice(begin,finish);
assert(!/<details[^>]*\sopen(?:\s|>)/.test(menu));
for(const id of ['btn-cloud-login','btn-cloud-save','btn-cloud-load','cloud-status','btn-refresh-official','official-config-status','btn-open-guide','btn-import-replay-nav','btn-history','btn-voice-toggle','btn-sound','btn-admin-console']){
 assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
 assert(menu.includes('id="'+id+'"'));
}
for(const id of ['select-meeting','btn-new-race','hud-balance','btn-open-mp','btn-mode-betting','btn-mode-jockey'])assert(!menu.includes('id="'+id+'"')&&html.includes('id="'+id+'"'));
assert(css.includes('flex:0 0 100%; width:100%'));
assert(css.includes('max-height:55dvh; overflow-y:auto'));
assert(!menu.includes('style="display:flex;gap:5px;flex-wrap:wrap'));
console.log('PASS: collapsed menu, all existing control IDs retained, main controls outside, six status cases, bounded scrollable panel. No cloud requests or physical races.');