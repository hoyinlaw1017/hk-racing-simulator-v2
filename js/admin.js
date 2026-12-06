// ============================================================
// 香江駿馬 - 網頁後台控制台邏輯 (js/admin.js)
// 密碼：admin
// 僅含兩大指定功能：
//   1. 管理賽事日及所有馬匹（賽事日範本 / 外隊馬匹 / 本地馬匹 / 當前進行中賽日出賽馬匹）
//   2. 匯入遊玩記錄並進行修改（.hksave.json / .hkrace.json / 本機瀏覽器存檔）
// ============================================================

(() => {
  let SAVE_KEY='hk_racing_sim_save_v3:guest';
  let SESSION_SAVE_KEY='hk_racing_sim_session_v3:guest';

  const CLASS_PRESETS = [
    { tag: 'G1', cls: '國際一級賽', minRating: 108, maxRating: 134, prize: 26000000 },
    { tag: 'G3', cls: '國際三級賽', minRating: 92,  maxRating: 118, prize: 4200000  },
    { tag: 'L',  cls: '四歲經典賽', minRating: 88,  maxRating: 115, prize: 26000000 },
    { tag: 'C1', cls: '第一班',     minRating: 85,  maxRating: 110, prize: 3720000  },
    { tag: 'C2', cls: '第二班',     minRating: 75,  maxRating: 95,  prize: 2840000  },
    { tag: 'C3', cls: '第三班',     minRating: 60,  maxRating: 80,  prize: 1860000  },
    { tag: 'C4', cls: '第四班',     minRating: 40,  maxRating: 60,  prize: 1170000  },
    { tag: 'C5', cls: '第五班',     minRating: 15,  maxRating: 40,  prize: 875000   }
  ];

  const ADAPT_META = {
    assassin: { fit: 1.010, stamMult: 1.05, label: '🔥 刺客黑馬・極擅香江' },
    normal:   { fit: 0.982, stamMult: 0.99, label: '✈️ 遠征穩健・正常發揮' },
    tourist:  { fit: 0.938, stamMult: 0.87, label: '🧳 水土不服・到此一遊' }
  };

  const $ = (id) => document.getElementById(id);
  let toastTimer = null;

  const state = {
    meetings: [],
    selectedMeetingIdx: 0,
    overseas: [],
    localHorses: [],
    liveSession: null,
    liveRaceIdx: 0,
    // 遊玩記錄修改狀態
    loadedSavePkg: null,   // { type: 'hk_racing_save', version: 2, profile, session }
    loadedSaveSource: '',
    loadedReplayPkg: null, // { type: 'hk_racing_replay', ... }
    loadedReplaySource: ''
  };

  function showToast(msg, isErr = false) {
    const el = $('admin-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle('error', isErr);
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatStampForFile(date = new Date()) {
    const p = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}_${p(date.getHours())}${p(date.getMinutes())}`;
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 200);
  }

  // ==================== 密碼登入驗證 (admin) ====================
  function unlockConsole() {
    $('admin-login-screen').classList.add('hidden');
    $('admin-app').classList.remove('hidden');
    initAdminData();
  }

  async function authorize(){
    const u=HKCloud.currentUser();
    if(!u){$('admin-login-error').textContent='請使用 Google 帳戶登入';$('admin-login-error').classList.remove('hidden');return;}
    $('admin-uid').textContent='UID：'+u.uid;
    if(!await HKCloud.isAdmin()){ $('admin-login-error').textContent='帳戶未授權。請由 Firebase Console 建立 admins/'+u.uid+'，active=true（boolean）。';$('admin-login-error').classList.remove('hidden');return;}
    SAVE_KEY='hk_racing_sim_save_v3:'+u.uid;SESSION_SAVE_KEY='hk_racing_sim_session_v3:'+u.uid;
    await HKData.loadPublicConfig();HKData.restoreAdminDraft();unlockConsole();
  }
  function bindAuth(){
    $('admin-login-form').addEventListener('submit',async e=>{
      e.preventDefault();try{if(!HKCloud.currentUser())await HKCloud.login();await authorize();}catch(err){$('admin-login-error').textContent=err.message;$('admin-login-error').classList.remove('hidden');}
    });
    $('btn-admin-logout').addEventListener('click',async()=>{await HKCloud.logout();location.reload();});
    HKCloud.ready().then(()=>{if(HKCloud.currentUser())return authorize();}).catch(err=>{$('admin-login-error').textContent=err.message;$('admin-login-error').classList.remove('hidden');});
  }

  // ==================== 初始化管理資料 ====================
  function syncFromHKData() {
    state.meetings = JSON.parse(JSON.stringify(HKData.MEETING_TEMPLATES || []));
    state.selectedMeetingIdx = Math.min(state.selectedMeetingIdx, Math.max(0, state.meetings.length - 1));
    state.localHorses=HKData.getLocalCatalog();
    state.overseas=HKData.getOverseasCatalog();
    updateCounts();
  }

  function updateCounts() {
    $('cnt-overseas').textContent=state.overseas.filter(h=>h.profile?.active!==false).length;
    $('cnt-local').textContent=state.localHorses.filter(h=>h.active).length;
  }

  let initialized = false;
  function initAdminData() {
    syncFromHKData();
    populateStaticDropdowns();
    renderMeetingSidebar();
    renderMeetingEditor();
    renderOverseasTable();
    renderLocalHorsesGrid();
    loadLiveSessionEditor();
    refreshPublicationStatus();

    if (!initialized) {
      initialized = true;
      bindMainTabs();
      bindMeetingEvents();
      bindOverseasEvents();
      bindLocalHorsesEvents();
      bindLiveSessionEvents();
      bindRecordEvents();
      bindPublicationEvents();
    }
  }

  function refreshPublicationStatus(){
    const info=HKData.getPublicConfigInfo();
    $('public-config-status').textContent='已載入官方版本：'+info.revision+'｜來源：'+info.source+'｜草稿固定賽日：'+(info.fixedIds.join('、')||'無');
    const draft=HKData.loadAdminConfig();
    $('public-draft-status').textContent=draft?.baseRevision===info.revision?'本機草稿已儲存，尚未全網發布。':'尚無待發布的已儲存草稿。';
    const sel=$('public-fixed-remove');sel.replaceChildren();
    for(const id of info.fixedIds){const opt=document.createElement('option');opt.value=id;opt.textContent=id;sel.appendChild(opt);}
    $('btn-public-remove').disabled=!info.fixedIds.length;
    $('public-json').value='';
  }
  function bindPublicationEvents(){
    $('btn-public-prepare').addEventListener('click',()=>{try{$('public-json').value=HKData.getPublicationJSON();showToast('✅ 已準備 JSON，可複製備份或發布至 Firebase。');}catch(e){showToast(e.message,true);}});
    $('btn-public-publish-cloud').addEventListener('click',async()=>{
      const btn=$('btn-public-publish-cloud');btn.disabled=true;
      try{
        const info=HKData.getPublicConfigInfo();
        if(!['firebase','firebase-empty'].includes(info.source))throw Error('未讀取 Firestore 官方資料，請確認 Rules 及連線後重新整理');
        if(JSON.stringify(state.localHorses)!==JSON.stringify(HKData.getLocalCatalog())||JSON.stringify(state.overseas)!==JSON.stringify(HKData.getOverseasCatalog())||JSON.stringify(state.meetings)!==JSON.stringify(HKData.MEETING_TEMPLATES))throw Error('有尚未儲存的編輯，請先儲存相關分頁草稿，再發布');
        const doc=JSON.parse(HKData.getPublicationJSON());
        if(!confirm('確定向全網發布此已儲存草稿？'))return;
        await HKCloud.publishOfficial(doc,info.source==='firebase-empty'?null:info.revision);
        HKData.acceptPublishedConfig(doc);syncFromHKData();renderMeetingSidebar();renderMeetingEditor();renderOverseasTable();renderLocalHorsesGrid();refreshPublicationStatus();
        showToast('✅ 已發布至 Firestore；新版玩家開始新賽日時自動更新官方資料');
      }catch(e){showToast(e.message,true);}
      finally{btn.disabled=false;}
    });
    $('btn-public-copy').addEventListener('click',async()=>{const el=$('public-json');if(!el.value){showToast('請先準備發布資料',true);return;}try{await navigator.clipboard.writeText(el.value);showToast('✅ 已複製，可備份或發布至 Firebase。');}catch(_){el.focus();el.select();showToast('請手動複製已選取 JSON。');}});
    $('btn-public-fixed').addEventListener('click',()=>{
      if(!state.liveSession?.meeting){showToast('沒有本機賽日',true);return;}
      if(!confirm('發布目前完整排位表為該範本的固定賽日？不包含個人賽果、重播或餘額。'))return;
      try{const id=HKData.stageFixedMeeting(state.liveSession.meeting);refreshPublicationStatus();showToast('✅ '+id+' 已加入發布草稿。');}catch(e){showToast(e.message,true);}
    });
    $('btn-public-remove').addEventListener('click',()=>{const id=$('public-fixed-remove').value;if(id&&confirm('取消固定排位表？')){if(!HKData.removeFixedMeeting(id)){showToast('儲存失敗',true);return;}refreshPublicationStatus();}});
  }
  function populateStaticDropdowns() {
    const countries = HKData.OVERSEAS_COUNTRIES || {};
    const ccOptions = Object.keys(countries).map(cc => {
      const c = countries[cc];
      return `<option value="${cc}">${c.flag} ${c.name} (${cc})</option>`;
    }).join('');
    $('ov-add-cc').innerHTML = ccOptions;
    $('ov-filter-cc').innerHTML = '<option value="">全部國家/地區</option>' + ccOptions;

    const jockeys = Object.values(HKData.OVERSEAS_JOCKEYS || {});
    $('ov-jockey-datalist').innerHTML = jockeys.map(j => `<option value="${escapeHtml(j.name)}">${escapeHtml(j.eng)} (${j.winRate})</option>`).join('');
  }

  // ==================== 主分頁與子分頁切換 ====================
  function bindMainTabs() {
    document.querySelectorAll('.main-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.maintab;
        document.querySelectorAll('.main-tab').forEach(b => b.classList.toggle('active', b === btn));
        $('panel-meetings-horses').classList.toggle('hidden', target !== 'meetings-horses');
        $('panel-meetings-horses').classList.toggle('active', target === 'meetings-horses');
        $('panel-records').classList.toggle('hidden', target !== 'records');
        $('panel-records').classList.toggle('active', target === 'records');
      });
    });

    document.querySelectorAll('.sub-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const sub = btn.dataset.subtab;
        document.querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('active', b === btn));
        ['meetings', 'overseas', 'local', 'live'].forEach(k => {
          const el = $(`subpanel-${k}`);
          if (el) {
            el.classList.toggle('hidden', k !== sub);
            el.classList.toggle('active', k === sub);
          }
        });
        if (sub === 'live') loadLiveSessionEditor();
      });
    });

    $('btn-reset-all-data').addEventListener('click', () => {
      if (!confirm('確定將全部賽事日範本、本地香港馬匹及國際外隊馬匹還原為系統預設值？')) return;
      if(!HKData.resetAdminConfig('all')){showToast('草稿儲存失敗',true);return;}
      refreshPublicationStatus();
      syncFromHKData();
      renderMeetingSidebar();
      renderMeetingEditor();
      renderOverseasTable();
      renderLocalHorsesGrid();
      showToast('✅ 已還原全部預設賽事日與馬匹資料！');
    });
  }

  // ==================== 1A. 賽事日範本管理 ====================
  function renderMeetingSidebar() {
    const list = $('meeting-list');
    list.innerHTML = state.meetings.map((m, idx) => {
      const active = idx === state.selectedMeetingIdx ? 'active' : '';
      const cnt = m.isRandom ? '隨機 8 場' : `${(m.races || []).length} 場`;
      const g1Cnt = !m.isRandom && Array.isArray(m.races) ? m.races.filter(r => r.tag === 'G1').length : 0;
      return `
        <button type="button" class="meeting-item ${active}" data-midx="${idx}">
          <strong>${escapeHtml(m.name)}</strong>
          <small>${escapeHtml(m.venueLabel || '')} ・ ${cnt}${g1Cnt > 0 ? ` ・ ${g1Cnt}場G1` : ''}</small>
        </button>
      `;
    }).join('');

    list.querySelectorAll('[data-midx]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedMeetingIdx = Number(btn.dataset.midx);
        renderMeetingSidebar();
        renderMeetingEditor();
      });
    });
  }

  function renderMeetingEditor() {
    const m = state.meetings[state.selectedMeetingIdx];
    if (!m) return;

    $('meeting-editor-title').textContent = `編輯賽事日：${m.name}`;
    $('m-edit-id').value = m.id || '';
    $('m-edit-name').value = m.name || '';
    $('m-edit-venueLabel').value = m.venueLabel || '';
    $('m-edit-desc').value = m.desc || '';

    let typeVal = 'day';
    if (m.isRandom) {
      typeVal = m.randomType === 'happyvalley' ? 'random_hv' : 'random_st';
    } else if (m.isNight) {
      typeVal = 'night';
    }
    $('m-edit-type').value = typeVal;

    const isRand = Boolean(m.isRandom);
    $('meeting-races-section').classList.toggle('hidden', isRand);
    $('meeting-random-notice').classList.toggle('hidden', !isRand);

    if (!isRand) {
      if (!Array.isArray(m.races)) m.races = [];
      $('m-race-count').textContent = m.races.length;
      const venueOpts = (HKData.VENUES || []).map(v => `<option value="${v.id}">${escapeHtml(v.shortName)}</option>`).join('');
      const clsOpts = CLASS_PRESETS.map(c => `<option value="${c.tag}">${c.tag}・${c.cls}</option>`).join('');

      const tbody = $('m-races-tbody');
      tbody.innerHTML = m.races.map((r, rIdx) => `
        <tr data-ridx="${rIdx}">
          <td><strong>R${rIdx + 1}</strong></td>
          <td><input type="text" data-rf="postTime" value="${escapeHtml(r.postTime || '13:00')}" /></td>
          <td><input type="text" data-rf="name" value="${escapeHtml(r.name || '')}" /></td>
          <td><select data-rf="venueId">${venueOpts}</select></td>
          <td><input type="number" data-rf="distance" step="50" min="1000" max="2400" value="${Number(r.distance) || 1200}" /></td>
          <td><select data-rf="tag">${clsOpts}</select></td>
          <td>
            <div class="rating-pair">
              <input type="number" data-rf="minRating" value="${Number(r.minRating) || 40}" />
              <span>-</span>
              <input type="number" data-rf="maxRating" value="${Number(r.maxRating) || 60}" />
            </div>
          </td>
          <td><input type="number" data-rf="prize" step="10000" value="${Number(r.prize) || 1170000}" /></td>
          <td><button type="button" class="btn-del-row" data-del-race="${rIdx}">✕</button></td>
        </tr>
      `).join('');

      // 設定 select 當前值並綁定即時更新
      tbody.querySelectorAll('tr[data-ridx]').forEach(tr => {
        const rIdx = Number(tr.dataset.ridx);
        const r = m.races[rIdx];
        const vSel = tr.querySelector('[data-rf="venueId"]');
        const tSel = tr.querySelector('[data-rf="tag"]');
        if (vSel) vSel.value = r.venueId || 'st_turf';
        if (tSel) tSel.value = r.tag || 'C4';

        tr.querySelectorAll('[data-rf]').forEach(inp => {
          inp.addEventListener('change', () => {
            const f = inp.dataset.rf;
            if (f === 'distance' || f === 'minRating' || f === 'maxRating' || f === 'prize') {
              r[f] = Math.max(0, Number(inp.value) || 0);
            } else if (f === 'tag') {
              const preset = CLASS_PRESETS.find(c => c.tag === inp.value);
              r.tag = inp.value;
              if (preset) {
                r.cls = preset.cls;
                r.minRating = preset.minRating;
                r.maxRating = preset.maxRating;
                r.prize = preset.prize;
                tr.querySelector('[data-rf="minRating"]').value = r.minRating;
                tr.querySelector('[data-rf="maxRating"]').value = r.maxRating;
                tr.querySelector('[data-rf="prize"]').value = r.prize;
              }
              renderMeetingSidebar();
            } else {
              r[f] = inp.value.trim();
            }
          });
        });

        const delBtn = tr.querySelector('[data-del-race]');
        if (delBtn) {
          delBtn.addEventListener('click', () => {
            if (m.races.length <= 1) {
              showToast('⚠️ 每個固定賽事日最少需保留 1 場賽事！', true);
              return;
            }
            m.races.splice(rIdx, 1);
            renderMeetingEditor();
            renderMeetingSidebar();
          });
        }
      });
    }
  }

  function bindMeetingEvents() {
    $('m-edit-id').addEventListener('input', (e) => {
      const m = state.meetings[state.selectedMeetingIdx];
      if (m) m.id = e.target.value.trim();
    });
    $('m-edit-name').addEventListener('input', (e) => {
      const m = state.meetings[state.selectedMeetingIdx];
      if (m) {
        m.name = e.target.value;
        $('meeting-editor-title').textContent = `編輯賽事日：${m.name}`;
        renderMeetingSidebar();
      }
    });
    $('m-edit-venueLabel').addEventListener('input', (e) => {
      const m = state.meetings[state.selectedMeetingIdx];
      if (m) { m.venueLabel = e.target.value; renderMeetingSidebar(); }
    });
    $('m-edit-desc').addEventListener('input', (e) => {
      const m = state.meetings[state.selectedMeetingIdx];
      if (m) m.desc = e.target.value;
    });
    $('m-edit-type').addEventListener('change', (e) => {
      const m = state.meetings[state.selectedMeetingIdx];
      if (!m) return;
      const v = e.target.value;
      if (v === 'random_st') {
        m.isRandom = true; m.isNight = false; m.randomType = 'shatin';
      } else if (v === 'random_hv') {
        m.isRandom = true; m.isNight = true; m.randomType = 'happyvalley';
      } else if (v === 'night') {
        m.isRandom = false; m.isNight = true; delete m.randomType;
        if (!Array.isArray(m.races) || m.races.length === 0) {
          m.races = [{ postTime: '19:15', venueId: 'hv_turf', distance: 1200, cls: '第四班', tag: 'C4', minRating: 40, maxRating: 60, prize: 1170000, name: '銅鑼灣讓賽' }];
        }
      } else {
        m.isRandom = false; m.isNight = false; delete m.randomType;
        if (!Array.isArray(m.races) || m.races.length === 0) {
          m.races = [{ postTime: '13:00', venueId: 'st_turf', distance: 1600, cls: '國際一級賽', tag: 'G1', minRating: 108, maxRating: 134, prize: 26000000, name: '香江國際錦標' }];
        }
      }
      renderMeetingEditor();
      renderMeetingSidebar();
    });

    $('btn-add-meeting').addEventListener('click', () => {
      const uid = 'custom_' + Date.now().toString(36).slice(-4);
      state.meetings.push({
        id: uid,
        name: '自訂香江大賽日',
        venueLabel: '沙田日賽',
        isNight: false,
        desc: '由後台管理員自訂編排的精選賽事日。',
        races: [
          { postTime: '13:00', venueId: 'st_turf', distance: 1200, cls: '第三班',     tag: 'C3', minRating: 60,  maxRating: 80,  prize: 1860000,  name: '自訂短途讓賽' },
          { postTime: '13:35', venueId: 'st_turf', distance: 1600, cls: '第一班',     tag: 'C1', minRating: 85,  maxRating: 110, prize: 3720000,  name: '自訂一哩盃' },
          { postTime: '14:15', venueId: 'st_turf', distance: 2000, cls: '國際一級賽', tag: 'G1', minRating: 110, maxRating: 134, prize: 36000000, name: '自訂國際一級賽' }
        ]
      });
      state.selectedMeetingIdx = state.meetings.length - 1;
      renderMeetingSidebar();
      renderMeetingEditor();
      showToast('➕ 已新增自訂賽事日，編輯完成後請按「儲存賽事日設定」');
    });

    $('btn-add-race-row').addEventListener('click', () => {
      const m = state.meetings[state.selectedMeetingIdx];
      if (!m || m.isRandom) return;
      if (!Array.isArray(m.races)) m.races = [];
      const nextNum = m.races.length + 1;
      m.races.push({
        postTime: m.isNight ? `2${Math.min(3, Math.floor(nextNum / 2))}:15` : `${Math.min(18, 12 + Math.floor(nextNum / 2))}:30`,
        venueId: m.isNight ? 'hv_turf' : 'st_turf',
        distance: 1600,
        cls: '第二班',
        tag: 'C2',
        minRating: 75,
        maxRating: 95,
        prize: 2840000,
        name: `新增第${nextNum}場賽事`
      });
      renderMeetingEditor();
      renderMeetingSidebar();
    });

    $('btn-delete-meeting').addEventListener('click', () => {
      if (state.meetings.length <= 1) {
        showToast('⚠️ 系統最少需保留 1 個賽事日範本！', true);
        return;
      }
      const m = state.meetings[state.selectedMeetingIdx];
      if (!confirm(`確定刪除賽事日「${m.name}」？`)) return;
      state.meetings.splice(state.selectedMeetingIdx, 1);
      state.selectedMeetingIdx = Math.max(0, state.selectedMeetingIdx - 1);
      renderMeetingSidebar();
      renderMeetingEditor();
      showToast('🗑️ 已移除該賽事日（記得按「儲存賽事日設定」生效）');
    });

    $('btn-save-meetings').addEventListener('click', () => {
      const ids = new Set();
      for (const m of state.meetings) {
        if (!m.id || !m.name) {
          showToast('⚠️ 所有賽事日都必須填寫 ID 與名稱！', true);
          return;
        }
        if (ids.has(m.id)) {
          showToast(`⚠️ 發現重複賽事日 ID：「${m.id}」，請修改後再儲存！`, true);
          return;
        }
        ids.add(m.id);
      }
      if(!HKData.saveAdminConfig({ meetingTemplates: state.meetings })){showToast('草稿驗證或儲存失敗',true);return;}
      refreshPublicationStatus();
      showToast('✅ 賽事日草稿已儲存，待全網發布。');
    });
  }

  // ==================== 1B. 國際外隊馬匹庫管理 ====================
  function renderOverseasTable() {
    const q = ($('ov-filter-q').value || '').trim().toLowerCase();
    const ccF = $('ov-filter-cc').value || '';
    const distF = $('ov-filter-dist').value || '';

    const countries = HKData.OVERSEAS_COUNTRIES || {};
    const ccOpts = Object.keys(countries).map(cc => `<option value="${cc}">${countries[cc].flag} ${countries[cc].name}</option>`).join('');

    const rows = [];
    state.overseas.forEach((item, idx) => {
      if (ccF && item.cc !== ccF) return;
      if (distF && (!Array.isArray(item.dist) || !item.dist.includes(distF))) return;
      if (q) {
        const hay = `${item.name} ${item.trainer} ${item.jockeyName} ${item.cc}`.toLowerCase();
        if (!hay.includes(q)) return;
      }
      rows.push({ item, idx });
    });

    $('ov-filter-count').textContent = `顯示 ${rows.length} / ${state.overseas.length} 匹`;
    const tbody = $('ov-tbody');
    tbody.innerHTML = rows.map(({ item, idx }, viewIdx) => {
      const has = (d) => Array.isArray(item.dist) && item.dist.includes(d) ? 'checked' : '';
      return `
        <tr data-oidx="${idx}">
          <td>${viewIdx + 1}</td>
          <td><input type="text" data-of="name" value="${escapeHtml(item.name)}" maxlength="12" /></td>
          <td><select data-of="cc">${ccOpts}</select></td>
          <td><input type="text" data-of="trainer" value="${escapeHtml(item.trainer)}" maxlength="12" /></td>
          <td><input type="text" data-of="jockeyName" list="ov-jockey-datalist" value="${escapeHtml(item.jockeyName)}" maxlength="12" /></td>
          <td>
            <div class="dist-checks">
              <label><input type="checkbox" data-odist="sprint" ${has('sprint')} />短途</label>
              <label><input type="checkbox" data-odist="mile" ${has('mile')} />一哩</label>
              <label><input type="checkbox" data-odist="middle" ${has('middle')} />中距</label>
              <label><input type="checkbox" data-odist="stay" ${has('stay')} />長途</label>
            </div>
          </td>
          <td><details><summary>永久能力／退役</summary>${profileFields(item.profile)}</details></td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('tr[data-oidx]').forEach(tr => {
      const idx = Number(tr.dataset.oidx);
      const item = state.overseas[idx];
      const ccSel = tr.querySelector('[data-of="cc"]');
      if (ccSel) ccSel.value = item.cc || 'JPN';

      tr.querySelectorAll('[data-of]').forEach(el => {
        el.addEventListener('change', () => {
          item[el.dataset.of] = el.value.trim();
        });
      });
      tr.querySelectorAll('[data-odist]').forEach(chk => {
        chk.addEventListener('change', () => {
          const checked = Array.from(tr.querySelectorAll('[data-odist]:checked')).map(x => x.dataset.odist);
          item.dist = checked.length > 0 ? checked : ['mile'];
        });
      });
      bindProfileFields(tr,item.profile);
    });
  }

  function bindOverseasEvents() {
    $('ov-filter-q').addEventListener('input', renderOverseasTable);
    $('ov-filter-cc').addEventListener('change', renderOverseasTable);
    $('ov-filter-dist').addEventListener('change', renderOverseasTable);

    $('btn-add-overseas').addEventListener('click', () => {
      const name = ($('ov-add-name').value || '').trim();
      const cc = $('ov-add-cc').value || 'JPN';
      const trainer = ($('ov-add-trainer').value || '').trim() || '海外名宿';
      const jockeyName = ($('ov-add-jockey').value || '').trim() || '李慕華';
      const dist = Array.from($('ov-add-dists').querySelectorAll('input:checked')).map(x => x.value);
      if (!name) {
        showToast('⚠️ 請輸入新外隊馬名！', true);
        return;
      }
      if (state.overseas.some(x => x.name === name)) {
        showToast(`⚠️ 外隊庫已存在「${name}」！`, true);
        return;
      }
      state.overseas.unshift({
        name,
        cc,
        trainer,
        jockeyName,
        dist: dist.length > 0 ? dist : ['mile', 'middle'],
        profile:HKData.makeHorseProfile(name,true)
      });
      $('ov-add-name').value = '';
      $('ov-add-trainer').value = '';
      updateCounts();
      renderOverseasTable();
      showToast(`➕ 已加入外隊馬「${name}」，記得按「儲存外隊馬匹庫」！`);
    });

    $('btn-save-overseas').addEventListener('click', () => {
      const clean = state.overseas.filter(x => x && x.name);
      if (clean.length === 0) {
        showToast('⚠️ 外隊馬匹庫不可為空！', true);
        return;
      }
      if(!HKData.saveAdminConfig({ overseasRaiders: clean })){showToast('草稿驗證或儲存失敗',true);return;}
      state.overseas=HKData.getOverseasCatalog();renderOverseasTable();
      refreshPublicationStatus();
      showToast(`✅ 已儲存 ${clean.length} 匹國際外隊馬匹草稿，待全網發布。`);
    });

    $('btn-reset-overseas').addEventListener('click', () => {
      if (!confirm('確定還原為預設 82 匹國際外隊馬匹？')) return;
      if(!HKData.resetAdminConfig('overseas')){showToast('草稿儲存失敗',true);return;}
      refreshPublicationStatus();
      syncFromHKData();
      renderOverseasTable();
      showToast('✅ 已還原預設外隊馬匹庫！');
    });
  }

  // ==================== 1C. 本地香港馬匹庫管理 ====================
  function profileFields(h){
    const number=(k,title,min,max,value=h[k])=>'<label style="display:inline-flex;gap:4px;align-items:center;margin:3px">'+title+' <input type="number" data-pf="'+k+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'" style="width:66px"></label>';
    const select=(k,title,opts)=>'<label style="margin:4px">'+title+' <select data-pf="'+k+'">'+opts.map(([v,l])=>'<option value="'+v+'" '+(h[k]===v?'selected':'')+'>'+l+'</option>').join('')+'</select></label>';
    return '<small class="muted">ID: '+escapeHtml(h.horseId)+'</small><br>'+number('rating','評分',0,150)+number('age','年齡',2,30)+
      ['speed','stamina','accel','gate'].map((k,i)=>number(k,['速度','耐力','加速','出閘'][i],40,99,h.stats[k])).join('')+
      select('styleId','跑法',HKData.RUNNING_STYLES.map(s=>[s.id,s.name]))+select('surface','場地',[['turf','草地'],['dirt','泥地']])+
      select('preferredDistance','途程',[['sprint','短途'],['mile','一哩'],['middle','中距'],['stay','長途']])+
      '<label style="margin:4px"><input type="checkbox" data-pf="active" '+(h.active?'checked':'')+'>服役（取消＝退役）</label>';
  }
  function bindProfileFields(root,h){
    root.querySelectorAll('[data-pf]').forEach(el=>el.addEventListener('change',()=>{
      $('public-draft-status').textContent='有未儲存的修改，請先儲存草稿。';const k=el.dataset.pf;if(k==='active'){h.active=el.checked;updateCounts();return;}
      if(el.type==='number'){const n=Number(el.value);if(!Number.isInteger(n)||n<Number(el.min)||n>Number(el.max)){el.value=h.stats?.[k]??h[k];showToast('數值超出範圍',true);return;}if(Object.prototype.hasOwnProperty.call(h.stats,k))h.stats[k]=n;else h[k]=n;}else h[k]=el.value;
    }));
  }
  function renderLocalHorsesGrid(){
    const q=$('local-filter-q').value.trim().toLowerCase(),grid=$('local-horses-grid');grid.style.display='block';
    grid.innerHTML=state.localHorses.map((h,i)=>({h,i})).filter(({h})=>!q||[h.name,h.trainer,h.horseId].some(v=>v.toLowerCase().includes(q))).map(({h,i})=>'<div class="card" data-lidx="'+i+'" style="margin:8px 0;padding:10px"><div style="display:flex;gap:8px;flex-wrap:wrap"><input data-lf="name" value="'+escapeHtml(h.name)+'" maxlength="80" aria-label="馬名"><input data-lf="trainer" value="'+escapeHtml(h.trainer)+'" maxlength="80" aria-label="練馬師"></div>'+profileFields(h)+'</div>').join('');
    grid.querySelectorAll('[data-lidx]').forEach(row=>{const h=state.localHorses[Number(row.dataset.lidx)];bindProfileFields(row,h);row.querySelectorAll('[data-lf]').forEach(el=>el.addEventListener('change',()=>{const k=el.dataset.lf;h[k]=el.value.trim()||h[k];el.value=h[k];}));});
  }
  function bindLocalHorsesEvents(){
    $('local-filter-q').addEventListener('input',renderLocalHorsesGrid);
    $('btn-add-local').addEventListener('click',()=>{const name=$('local-add-name').value.trim();if(!name||state.localHorses.some(h=>h.name===name)){showToast('請輸入不同的新馬名；退役馬可重新啟用',true);return;}const h=HKData.createLocalHorse(name);if(state.localHorses.some(x=>x.horseId===h.horseId))h.horseId+='-'+Date.now().toString(36);state.localHorses.unshift(h);$('local-add-name').value='';updateCounts();renderLocalHorsesGrid();});
    $('btn-save-local').addEventListener('click',()=>{if(!HKData.saveAdminConfig({localHorses:state.localHorses})){showToast('草稿未儲存：請確認 ID／馬名唯一、至少12匹服役及數值範圍',true);return;}refreshPublicationStatus();updateCounts();showToast('✅ 永久馬匹草稿已儲存，待全網發布。');});
    $('btn-reset-local').addEventListener('click',()=>{if(!confirm('還原預設馬匹？自訂馬匹及能力會從草稿移除。'))return;if(!HKData.resetAdminConfig('localHorses')){showToast('草稿儲存失敗',true);return;}state.localHorses=HKData.getLocalCatalog();refreshPublicationStatus();updateCounts();renderLocalHorsesGrid();});
  }

  // ==================== 1D. 當前進行中賽日出賽馬匹即時編輯 ====================
  function loadLiveSessionEditor() {
    try {
      const raw = localStorage.getItem(SESSION_SAVE_KEY);
      state.liveSession = raw ? JSON.parse(raw) : null;
    } catch (_) {
      state.liveSession = null;
    }

    const hasSession = Boolean(state.liveSession && state.liveSession.meeting && Array.isArray(state.liveSession.meeting.races) && state.liveSession.meeting.races.length > 0);
    $('live-empty-msg').classList.toggle('hidden', hasSession);
    $('live-editor-body').classList.toggle('hidden', !hasSession);
    if (!hasSession) return;

    const meeting = state.liveSession.meeting;
    $('live-meeting-title').textContent = `${meeting.name}（${meeting.venueLabel || ''}）`;
    $('live-meeting-sub').textContent = ` ・ 當前進度：第 ${(state.liveSession.currentRaceIdx || 0) + 1} / ${meeting.races.length} 場`;

    const sel = $('live-race-select');
    sel.innerHTML = meeting.races.map((r, idx) => {
      const stTxt = r.status === 'finished' ? '✅已完賽' : (idx === state.liveSession.currentRaceIdx ? '🔴本場' : '⏳未開跑');
      return `<option value="${idx}">第${r.raceNumber}場 ${escapeHtml(r.name)} (${r.distance}m・${r.classTag}) [${stTxt}]</option>`;
    }).join('');
    state.liveRaceIdx = Math.min(state.liveRaceIdx, meeting.races.length - 1);
    sel.value = String(state.liveRaceIdx);
    renderLiveRaceHorses();
  }

  function renderLiveRaceHorses() {
    if (!state.liveSession || !state.liveSession.meeting) return;
    const race = state.liveSession.meeting.races[state.liveRaceIdx];
    if (!race) return;

    $('live-r-name').value = race.name || '';
    $('live-r-dist').value = race.distance || 1200;
    $('live-r-prize').value = race.prize || 1170000;

    const surf = (race.venue && race.venue.surface) || 'turf';
    const goingList = (HKData.GOINGS && HKData.GOINGS[surf]) || HKData.GOINGS.turf;
    const gSel = $('live-r-going');
    gSel.innerHTML = goingList.map(g => `<option value="${g.id}">${escapeHtml(g.name)}</option>`).join('');
    gSel.value = (race.going && race.going.id) || goingList[0].id;

    const styleOpts = (HKData.RUNNING_STYLES || []).map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    const paddockOpts = (HKData.PADDOCK_NOTES || []).map((p, idx) => `<option value="${idx}">${escapeHtml(p.badge)}</option>`).join('');

    const tbody = $('live-horses-tbody');
    tbody.innerHTML = (race.horses || []).map((h, hIdx) => {
      const ovVal = !h.isOverseas ? 'local' : (h.overseasAdapt || 'normal');
      return `
        <tr data-hidx="${hIdx}">
          <td><strong>#${h.number}</strong></td>
          <td><input type="text" data-hf="name" value="${escapeHtml(h.name)}" /></td>
          <td><input type="number" data-hf="draw" min="1" max="14" value="${h.draw}" /></td>
          <td><input type="number" data-hf="rating" min="15" max="145" value="${h.rating}" /></td>
          <td><input type="number" data-hf="weight" min="110" max="140" value="${h.weight}" /></td>
          <td><select data-hf="style">${styleOpts}</select></td>
          <td><select data-hf="paddock">${paddockOpts}</select></td>
          <td><input type="number" data-hf="speed" min="40" max="99" value="${h.stats.speed}" /></td>
          <td><input type="number" data-hf="stamina" min="40" max="99" value="${h.stats.stamina}" /></td>
          <td><input type="number" data-hf="accel" min="40" max="99" value="${h.stats.accel}" /></td>
          <td><input type="number" data-hf="gate" min="40" max="99" value="${h.stats.gate}" /></td>
          <td><input type="number" data-hf="winOdds" step="0.1" min="1.1" max="99" value="${h.winOdds}" /></td>
          <td>
            <select data-hf="overseasMode">
              <option value="local">🇭🇰 本地馬</option>
              <option value="assassin">🌍 外隊・🔥刺客黑馬</option>
              <option value="normal">🌍 外隊・✈️遠征穩健</option>
              <option value="tourist">🌍 外隊・🧳水土不服</option>
            </select>
          </td>
          <td><input type="number" data-hf="overseasBuyoutCost" step="1000" min="0" value="${h.overseasBuyoutCost || 0}" ${h.isOverseas ? '' : 'disabled'} /></td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('tr[data-hidx]').forEach(tr => {
      const hIdx = Number(tr.dataset.hidx);
      const h = race.horses[hIdx];
      tr.querySelector('[data-hf="style"]').value = (h.style && h.style.id) || 'stalker';
      const pIdx = (HKData.PADDOCK_NOTES || []).findIndex(p => p.badge === (h.paddock && h.paddock.badge));
      tr.querySelector('[data-hf="paddock"]').value = String(pIdx >= 0 ? pIdx : 3);
      tr.querySelector('[data-hf="overseasMode"]').value = !h.isOverseas ? 'local' : (h.overseasAdapt || 'normal');

      tr.querySelectorAll('[data-hf]').forEach(el => {
        el.addEventListener('change', () => {
          const f = el.dataset.hf;
          if (f === 'name') {
            h.name = el.value.trim() || h.name;
          } else if (['draw', 'rating', 'weight'].includes(f)) {
            h[f] = Math.round(Number(el.value) || h[f]);
          } else if (['speed', 'stamina', 'accel', 'gate'].includes(f)) {
            h.stats[f] = Math.max(40, Math.min(99, Math.round(Number(el.value) || 75)));
          } else if (f === 'winOdds') {
            const o = Math.max(1.1, Math.min(99, Number(el.value) || 5.0));
            h.winOdds = HKData.formatHKOdds(o);
            h.placeOdds = HKData.formatHKOdds(Math.max(1.1, Math.min(28, 1.05 + (h.winOdds - 1) / 3.4)));
          } else if (f === 'style') {
            const st = HKData.RUNNING_STYLES.find(s => s.id === el.value);
            if (st) h.style = { ...st };
          } else if (f === 'paddock') {
            const pd = HKData.PADDOCK_NOTES[Number(el.value)];
            if (pd) h.paddock = { ...pd };
          } else if (f === 'overseasMode') {
            const buyInp = tr.querySelector('[data-hf="overseasBuyoutCost"]');
            if (el.value === 'local') {
              h.isOverseas = false;
              h.overseasCountry = null;
              h.overseasAdapt = null;
              h.overseasFit = 1.0;
              h.overseasStamMult = 1.0;
              h.overseasAdaptLabel = null;
              h.overseasBuyoutCost = 0;
              if (buyInp) { buyInp.value = '0'; buyInp.disabled = true; }
            } else {
              const meta = ADAPT_META[el.value] || ADAPT_META.normal;
              h.isOverseas = true;
              if (!h.overseasCountry) h.overseasCountry = { ...HKData.OVERSEAS_COUNTRIES.JPN };
              h.overseasAdapt = el.value;
              h.overseasFit = meta.fit;
              h.overseasStamMult = meta.stamMult;
              h.overseasAdaptLabel = meta.label;
              h.overseasBuyoutCost = h.overseasBuyoutCost || 24000;
              if (buyInp) { buyInp.value = String(h.overseasBuyoutCost); buyInp.disabled = false; }
            }
          } else if (f === 'overseasBuyoutCost') {
            h.overseasBuyoutCost = Math.max(0, Math.round(Number(el.value) || 0));
          }
        });
      });
    });
  }

  function bindLiveSessionEvents() {
    $('live-race-select').addEventListener('change', (e) => {
      state.liveRaceIdx = Number(e.target.value) || 0;
      renderLiveRaceHorses();
    });
    $('live-r-name').addEventListener('change', (e) => {
      const r = state.liveSession && state.liveSession.meeting.races[state.liveRaceIdx];
      if (r) r.name = e.target.value.trim() || r.name;
    });
    $('live-r-dist').addEventListener('change', (e) => {
      const r = state.liveSession && state.liveSession.meeting.races[state.liveRaceIdx];
      if (r) r.distance = Math.max(1000, Math.min(2400, Number(e.target.value) || 1200));
    });
    $('live-r-prize').addEventListener('change', (e) => {
      const r = state.liveSession && state.liveSession.meeting.races[state.liveRaceIdx];
      if (r) r.prize = Math.max(100000, Number(e.target.value) || 1170000);
    });
    $('live-r-going').addEventListener('change', (e) => {
      const r = state.liveSession && state.liveSession.meeting.races[state.liveRaceIdx];
      if (!r) return;
      const surf = (r.venue && r.venue.surface) || 'turf';
      const g = (HKData.GOINGS[surf] || HKData.GOINGS.turf).find(x => x.id === e.target.value);
      if (g) r.going = { ...g };
    });

    $('btn-reload-live').addEventListener('click', () => {
      loadLiveSessionEditor();
      showToast('🔄 已重新讀取目前進行中賽日！');
    });

    $('btn-save-live').addEventListener('click', () => {
      if (!state.liveSession || !state.liveSession.meeting) return;
      const race = state.liveSession.meeting.races[state.liveRaceIdx];
      if (race && Array.isArray(race.horses) && race.horses.length > 0) {
        const minOdds = Math.min(...race.horses.map(h => h.winOdds));
        race.horses.forEach(h => { h.isFavourite = h.winOdds === minOdds; });
        race.tipsterPicks = [...race.horses].sort((a, b) => a.winOdds - b.winOdds).slice(0, 4).map(h => h.number);
      }
      state.liveSession.savedAt = Date.now();
      localStorage.setItem(SESSION_SAVE_KEY, JSON.stringify(state.liveSession));
      showToast('✅ 已套用至本機賽事；全網生效請另按「加入全網固定賽日」。');
    });
  }

  // ==================== 功能 2：匯入與修改遊玩記錄 ====================
  function normalizeProfileObj(raw) {
    const p = raw && typeof raw === 'object' ? raw : {};
    return {
      balance: Math.max(0, Math.round(Number(p.balance) || 0)),
      raceNumber: Math.max(1, Math.round(Number(p.raceNumber) || 1)),
      jockeyRides: Math.max(0, Math.round(Number(p.jockeyRides) || 0)),
      jockeyWins: Math.max(0, Math.round(Number(p.jockeyWins) || 0)),
      jockeyPlaces: Math.max(0, Math.round(Number(p.jockeyPlaces) || 0)),
      jockeyEarnings: Math.max(0, Math.round(Number(p.jockeyEarnings) || 0)),
      betTotalStake: Math.max(0, Math.round(Number(p.betTotalStake) || 0)),
      betTotalReturn: Math.max(0, Math.round(Number(p.betTotalReturn) || 0)),
      history: Array.isArray(p.history) ? p.history.map(item => ({
        mode: item.mode === 'jockey' ? 'jockey' : 'betting',
        raceLabel: String(item.raceLabel || ''),
        detail: String(item.detail || ''),
        net: Math.round(Number(item.net) || 0)
      })) : []
    };
  }

  function openSaveRecordEditor(pkg, sourceLabel) {
    state.loadedSavePkg = {
      type: 'hk_racing_save',
      version: 2,
      exportedAt: pkg.exportedAt || new Date().toISOString(),
      profile: normalizeProfileObj(pkg.profile || pkg),
      session: pkg.session ? JSON.parse(JSON.stringify(pkg.session)) : null
    };
    state.loadedSaveSource = sourceLabel;
    state.loadedReplayPkg = null;

    $('replay-record-editor').classList.add('hidden');
    $('save-record-editor').classList.remove('hidden');
    $('save-source-label').textContent = `來源：${sourceLabel}`;

    const p = state.loadedSavePkg.profile;
    $('rec-balance').value = p.balance;
    $('rec-raceNumber').value = p.raceNumber;
    $('rec-jockeyWins').value = p.jockeyWins;
    $('rec-jockeyRides').value = p.jockeyRides;
    $('rec-jockeyPlaces').value = p.jockeyPlaces;
    $('rec-jockeyEarnings').value = p.jockeyEarnings;
    $('rec-betTotalStake').value = p.betTotalStake;
    $('rec-betTotalReturn').value = p.betTotalReturn;

    const sess = state.loadedSavePkg.session;
    const hasSess = Boolean(sess && sess.meeting && Array.isArray(sess.meeting.races));
    $('rec-session-box').classList.toggle('hidden', !hasSess);
    if (hasSess) {
      $('rec-sess-mode').value = sess.mode === 'jockey' ? 'jockey' : 'betting';
      $('rec-sess-meetingName').value = sess.meeting.name || sess.meetingTemplateId || '';
      const rSel = $('rec-sess-raceIdx');
      rSel.innerHTML = sess.meeting.races.map((r, idx) =>
        `<option value="${idx}">第 ${r.raceNumber} 場「${escapeHtml(r.name)}」(${r.classTag})</option>`
      ).join('');
      rSel.value = String(Math.max(0, Math.min(sess.meeting.races.length - 1, Number(sess.currentRaceIdx) || 0)));
      const tCnt = Array.isArray(sess.tickets) ? sess.tickets.length : 0;
      const aCnt = Array.isArray(sess.allUpTickets) ? sess.allUpTickets.length : 0;
      $('rec-sess-tickets-info').textContent = `單場 ${tCnt} 注 / 過關 ${aCnt} 張`;
    }

    renderSaveHistoryTable();
  }

  function renderSaveHistoryTable() {
    if (!state.loadedSavePkg) return;
    const hist = state.loadedSavePkg.profile.history;
    $('rec-history-count').textContent = hist.length;
    const tbody = $('rec-history-tbody');
    if (hist.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:16px">暫無歷史戰績紀錄（可按右上角「➕ 新增紀錄」）</td></tr>`;
      return;
    }
    tbody.innerHTML = hist.map((item, idx) => `
      <tr data-hist-idx="${idx}">
        <td>${idx + 1}</td>
        <td>
          <select data-hf="mode">
            <option value="betting" ${item.mode === 'betting' ? 'selected' : ''}>🎫 投注</option>
            <option value="jockey" ${item.mode === 'jockey' ? 'selected' : ''}>🏇 騎師</option>
          </select>
        </td>
        <td><input type="text" data-hf="raceLabel" value="${escapeHtml(item.raceLabel)}" /></td>
        <td><input type="text" data-hf="detail" value="${escapeHtml(item.detail)}" /></td>
        <td><input type="number" data-hf="net" value="${item.net}" /></td>
        <td><button type="button" class="btn-del-row" data-del-hist="${idx}">✕</button></td>
      </tr>
    `).join('');

    tbody.querySelectorAll('tr[data-hist-idx]').forEach(tr => {
      const idx = Number(tr.dataset.histIdx);
      const item = hist[idx];
      tr.querySelectorAll('[data-hf]').forEach(el => {
        el.addEventListener('change', () => {
          const f = el.dataset.hf;
          if (f === 'net') item.net = Math.round(Number(el.value) || 0);
          else item[f] = el.value;
        });
      });
      tr.querySelector('[data-del-hist]').addEventListener('click', () => {
        hist.splice(idx, 1);
        renderSaveHistoryTable();
      });
    });
  }

  function collectSaveRecordEdits() {
    if (!state.loadedSavePkg) return null;
    const p = state.loadedSavePkg.profile;
    p.balance = Math.max(0, Math.round(Number($('rec-balance').value) || 0));
    p.raceNumber = Math.max(1, Math.round(Number($('rec-raceNumber').value) || 1));
    p.jockeyWins = Math.max(0, Math.round(Number($('rec-jockeyWins').value) || 0));
    p.jockeyRides = Math.max(0, Math.round(Number($('rec-jockeyRides').value) || 0));
    p.jockeyPlaces = Math.max(0, Math.round(Number($('rec-jockeyPlaces').value) || 0));
    p.jockeyEarnings = Math.max(0, Math.round(Number($('rec-jockeyEarnings').value) || 0));
    p.betTotalStake = Math.max(0, Math.round(Number($('rec-betTotalStake').value) || 0));
    p.betTotalReturn = Math.max(0, Math.round(Number($('rec-betTotalReturn').value) || 0));

    if (state.loadedSavePkg.session && state.loadedSavePkg.session.meeting) {
      state.loadedSavePkg.session.mode = $('rec-sess-mode').value === 'jockey' ? 'jockey' : 'betting';
      state.loadedSavePkg.session.currentRaceIdx = Number($('rec-sess-raceIdx').value) || 0;
      state.loadedSavePkg.session.savedAt = Date.now();
    }
    state.loadedSavePkg.exportedAt = new Date().toISOString();
    return state.loadedSavePkg;
  }

  function openReplayRecordEditor(pkg, sourceLabel) {
    state.loadedReplayPkg = JSON.parse(JSON.stringify(pkg));
    state.loadedReplaySource = sourceLabel;
    state.loadedSavePkg = null;

    $('save-record-editor').classList.add('hidden');
    $('replay-record-editor').classList.remove('hidden');
    $('replay-source-label').textContent = `來源：${sourceLabel}`;

    const rd = state.loadedReplayPkg.replayData || state.loadedReplayPkg;
    const race = rd.race || {};
    $('rep-meetingName').value = state.loadedReplayPkg.meetingName || '';
    $('rep-raceNumber').value = race.raceNumber || 1;
    $('rep-raceName').value = race.name || '';
    $('rep-distance').value = race.distance || 1200;

    const results = Array.isArray(state.loadedReplayPkg.results) ? state.loadedReplayPkg.results : [];
    const tbody = $('rep-results-tbody');
    if (results.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:14px">此回放檔未含名次摘要表（仍可修改上方賽事標題與資訊並匯出）</td></tr>`;
    } else {
      tbody.innerHTML = results.map((r, idx) => `
        <tr data-rep-idx="${idx}">
          <td><strong>#${r.rank || (idx + 1)}</strong></td>
          <td>${r.number || (r.horse && r.horse.number) || '-'}</td>
          <td><input type="text" data-rpf="name" value="${escapeHtml(r.name || (r.horse && r.horse.name) || '')}" /></td>
          <td><input type="text" data-rpf="jockeyName" value="${escapeHtml(r.jockeyName || '')}" /></td>
          <td><input type="text" data-rpf="timeStr" value="${escapeHtml(r.timeStr || '')}" /></td>
          <td><input type="text" data-rpf="marginStr" value="${escapeHtml(r.marginStr || '-')}" /></td>
        </tr>
      `).join('');

      tbody.querySelectorAll('tr[data-rep-idx]').forEach(tr => {
        const idx = Number(tr.dataset.repIdx);
        const row = results[idx];
        tr.querySelectorAll('[data-rpf]').forEach(el => {
          el.addEventListener('change', () => {
            const f = el.dataset.rpf;
            row[f] = el.value.trim();
            // 同步更新 replayData.race.horses 內的馬名
            if (f === 'name' && rd.race && Array.isArray(rd.race.horses)) {
              const h = rd.race.horses.find(x => x.number === (row.number || (row.horse && row.horse.number)));
              if (h) h.name = row.name;
            }
          });
        });
      });
    }
  }

  async function handleImportedRecordFile(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (parsed && (parsed.type === 'hk_racing_replay' || (parsed.replayData && Array.isArray(parsed.replayData.frames)))) {
        openReplayRecordEditor(parsed, file.name);
        showToast(`✅ 已匯入賽事回放記錄「${file.name}」！`);
      } else if (parsed && (parsed.profile || typeof parsed.balance === 'number')) {
        openSaveRecordEditor(parsed, file.name);
        showToast(`✅ 已匯入遊玩存檔記錄「${file.name}」！`);
      } else {
        showToast('❌ 檔案格式不符！請匯入 .hksave.json 或 .hkrace.json 記錄檔。', true);
      }
    } catch (err) {
      showToast(`❌ 無法解析檔案：${err && err.message ? err.message : 'JSON 格式錯誤'}`, true);
    }
  }

  function bindRecordEvents() {
    const fileInput = $('record-file-input');
    const dropzone = $('record-dropzone');

    $('btn-pick-record-file').addEventListener('click', () => fileInput.click());
    dropzone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      if (f) handleImportedRecordFile(f);
    });

    ['dragenter', 'dragover'].forEach(ev => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach(ev => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
      });
    });
    dropzone.addEventListener('drop', (e) => {
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) handleImportedRecordFile(f);
    });

    $('btn-load-browser-save').addEventListener('click', () => {
      let profile = null;
      let session = null;
      try {
        const rawP = localStorage.getItem(SAVE_KEY);
        if (rawP) profile = JSON.parse(rawP);
      } catch (_) {}
      try {
        const rawS = localStorage.getItem(SESSION_SAVE_KEY);
        if (rawS) session = JSON.parse(rawS);
      } catch (_) {}

      if (!profile && !session) {
        profile = { balance: 10000, raceNumber: 1, jockeyRides: 0, jockeyWins: 0, jockeyPlaces: 0, jockeyEarnings: 0, betTotalStake: 0, betTotalReturn: 0, history: [] };
      }
      openSaveRecordEditor({ profile, session }, '本機瀏覽器即時遊玩記錄');
      showToast('📥 已載入目前瀏覽器本機遊玩記錄！');
    });

    $('btn-clear-sess-tickets').addEventListener('click', () => {
      if (!state.loadedSavePkg || !state.loadedSavePkg.session) return;
      state.loadedSavePkg.session.tickets = [];
      state.loadedSavePkg.session.allUpTickets = [];
      state.loadedSavePkg.session.allUpDraftLegs = [];
      $('rec-sess-tickets-info').textContent = '單場 0 注 / 過關 0 張';
      showToast('🧹 已清空存檔內的未結算注單與過關單');
    });

    $('btn-add-history-row').addEventListener('click', () => {
      if (!state.loadedSavePkg) return;
      state.loadedSavePkg.profile.history.unshift({
        mode: 'jockey',
        raceLabel: '第1場 沙田草地 1600m',
        detail: '管理員手動新增戰績紀錄',
        net: 10000
      });
      renderSaveHistoryTable();
    });

    $('btn-clear-history').addEventListener('click', () => {
      if (!state.loadedSavePkg) return;
      if (!confirm('確定清空此存檔的全部歷史戰績紀錄？')) return;
      state.loadedSavePkg.profile.history = [];
      renderSaveHistoryTable();
    });

    $('btn-apply-save-browser').addEventListener('click', () => {
      const pkg = collectSaveRecordEdits();
      if (!pkg) return;
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(pkg.profile));
        if (pkg.session) {
          localStorage.setItem(SESSION_SAVE_KEY, JSON.stringify(pkg.session));
        }
        loadLiveSessionEditor();
        showToast('✅ 已寫入本機瀏覽器存檔！返回或重新整理遊戲主頁即刻生效！');
      } catch (err) {
        showToast(`❌ 寫入失敗：${err.message}`, true);
      }
    });

    $('btn-export-modified-save').addEventListener('click', () => {
      const pkg = collectSaveRecordEdits();
      if (!pkg) return;
      downloadJson(pkg, `香江駿馬_已修改存檔_${formatStampForFile()}.hksave.json`);
      showToast('⬇️ 已匯出修改後的 .hksave.json 遊玩存檔！');
    });

    $('btn-export-modified-replay').addEventListener('click', () => {
      if (!state.loadedReplayPkg) return;
      const rd = state.loadedReplayPkg.replayData || state.loadedReplayPkg;
      state.loadedReplayPkg.meetingName = $('rep-meetingName').value.trim();
      if (rd.race) {
        rd.race.raceNumber = Math.max(1, Number($('rep-raceNumber').value) || 1);
        rd.race.name = $('rep-raceName').value.trim() || rd.race.name;
        rd.race.distance = Math.max(1000, Math.min(2400, Number($('rep-distance').value) || 1200));
      }
      const safeName = String((rd.race && rd.race.name) || '賽事').replace(/[\\/:*?"<>|\s]/g, '');
      downloadJson(state.loadedReplayPkg, `香江駿馬_已修改回放_${safeName}_${formatStampForFile()}.hkrace.json`);
      showToast('⬇️ 已匯出修改後的 .hkrace.json 賽事記錄檔！');
    });
  }

  document.addEventListener('DOMContentLoaded', bindAuth);
})();
