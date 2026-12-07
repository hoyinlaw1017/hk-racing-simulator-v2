// ============================================================
// 香江駿馬 - 4 人跨裝置實時聯機引擎 (js/multiplayer.js)
// 採用 WSS MQTT 雲端實時通道 (EMQX / HiveMQ 雙通道備援)
// 完全免受手機 4G/5G CGNAT、Wi-Fi 防火牆或 WebRTC NAT 穿透失敗影響，
// 跨手機／電腦／不同網絡皆可秒連，最多 4 人同房比拼！
// ============================================================

const HKMultiplayer = (() => {
  const MAX_PLAYERS = 4;
  const TOPIC_ROOT = 'hkracing26/v2-physics-preview2c'; // isolated from incompatible legacy versions
  const PHYSICS_REVISION = '3.0.0-physics-preview2c';
  const RACE_GRACE_MS = 120000, IDLE_GRACE_MS = 600000;
  const HOST_WARN_MS = 12000, SNAP_BUFFER_SEC = 0.16, MAX_PREDICT_SEC = 0.10;
  const SNAP_BUFFER_SIZE = 24;
  const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  // 雙免費公開 WSS MQTT 通道 (首字元 E = EMQX, H = HiveMQ，確保房主與好友必連同一節點)
  const BROKERS = {
    E: { name: 'EMQX WSS',   url: 'wss://broker.emqx.io:8084/mqtt' },
    H: { name: 'HiveMQ WSS', url: 'wss://broker.hivemq.com:8884/mqtt' }
  };

  let client = null;
  let role = null; // 'host' | 'guest' | null
  let myId = null;
  let myName = '馬迷';
  let roomCode = null;
  let room = null;
  let remoteProxy = null;
  let lastBroadcastMs = 0;

  let heartbeatTimer = null;
  let helloRetryTimer = null;
  let finishRetryTimers = [];
  let guestLastSeen = new Map(); // playerId -> timestamp
  let hostLastSeen = 0;
  let hostLinkWarning = false, lastHeartbeatTick = 0;
  let sentUnloadBye = false;
  let lastFinishedRace = null; // { raceIdx, outcome } 供房主快取完賽結果，隨時補發給重連/漏包參加者！
  let guestFinishedRaceIdx = -1; // 參加者已收到賽果的場次，防止重試封包重複觸發
  let lastFinishReqMs = 0;
  let activeRaceStart = null, lastRaceSnapshot = null, guestRaceKey = null, guestInputSeq = 0;
  const guestInputSeqById = new Map(), settledBetPlayers = new Set();

  let callbacks = {
    onStatus: () => {},
    onRoomUpdate: () => {},
    onRoomNotice: () => {},
    onMeetingSync: () => {},
    onRaceAdvance: () => {},
    onRaceStart: () => {},
    onRaceFrame: () => {},
    onRaceClock: () => {},
    onRaceCommentary: () => {},
    onRaceFeedback: () => {},
    onRaceFinish: () => {},
    onGuestInput: () => {},
    onGuestAction: () => {},
    onMountRejected: () => {},
    onDayPodium: () => {},
    onDisconnect: () => {}
  };

  function setCallbacks(cbs) {
    callbacks = { ...callbacks, ...cbs };
  }

  function randomId(prefix) {
    return prefix + '_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }

  function generateRoomCode(brokerKey) {
    let s = brokerKey; // 首字元標記通道 (E 或 H)
    for (let i = 0; i < 5; i++) {
      s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    }
    return s;
  }

  function getTopics(code) {
    const base = `${TOPIC_ROOT}/${code}`;
    return {
      toHost: `${base}/to_host`,
      toAll: `${base}/to_all`,
      toPlayer: (pid) => `${base}/to_p/${pid}`
    };
  }

  function isInRoom() { return Boolean(room && role); }
  function isHost() { return role === 'host'; }
  function isGuest() { return role === 'guest'; }
  function getRoom() { return room; }
  function getMyId() { return myId; }
  function getRemoteProxy() { return remoteProxy; }

  function isMqttReady() {
    return typeof window !== 'undefined' && typeof window.mqtt !== 'undefined' && typeof window.mqtt.connect === 'function';
  }

  function _publish(topic, payload, qos = 0, cb = null) {
    if (!client || !client.connected) {
      if (cb) cb();
      return;
    }
    try {
      client.publish(topic, JSON.stringify(payload), { qos, retain: false }, cb || undefined);
    } catch (_) {
      if (cb) cb();
    }
  }

  function _broadcast(msg, qos = 0, cb = null) {
    if (role !== 'host' || !roomCode) {
      if (cb) cb();
      return;
    }
    _publish(getTopics(roomCode).toAll, msg, qos, cb);
  }

  function _sendToPlayer(playerId, msg, qos = 1) {
    if (role !== 'host' || !roomCode) return;
    _publish(getTopics(roomCode).toPlayer(playerId), msg, qos);
  }

  function _sendToHost(msg, qos = 0, cb = null) {
    if (role !== 'guest' || !roomCode) {
      if (cb) cb();
      return;
    }
    _publish(getTopics(roomCode).toHost, { ...msg, from: myId }, qos, cb);
  }

  function _cleanRoomForWire(r) {
    if (!r) return null;
    const { _meetingRef, ...wire } = r;
    return wire;
  }

  // 清除大型重播影格 (savedReplayBundle) 與冗餘結果物件，避免 meeting_sync 膨脹至數百 KB 被公共 MQTT Broker 丟包！
  function _cleanMeetingForWire(meeting) {
    if (!meeting || !Array.isArray(meeting.races)) return meeting;
    return {
      ...meeting,
      races: meeting.races.map(race => {
        const { savedReplayBundle, ...rest } = race;
        const lightResults = Array.isArray(rest.results)
          ? rest.results.map(r => ({
              rank: r.rank,
              horseNum: r.horse ? r.horse.number : r.horseNum,
              timeStr: r.timeStr,
              marginStr: r.marginStr,
              lengthsBehind: r.lengthsBehind
            }))
          : null;
        return { ...rest, results: lightResults };
      })
    };
  }

  function _raceKey() { return room && room.raceKey; }
  function _matchesRace(msg) { return Boolean(room && _raceKey() && msg.raceKey === _raceKey()); }
  function _sendActiveRace(pid) {
    if (!room || room.phase !== 'racing' || !activeRaceStart) return;
    _sendToPlayer(pid, activeRaceStart, 1);
    if (lastRaceSnapshot) _sendToPlayer(pid, lastRaceSnapshot, 1);
  }

  function _clearFinishRetries() {
    finishRetryTimers.forEach(t => clearTimeout(t));
    finishRetryTimers = [];
  }

  // 壓縮完賽結果封包 (僅傳 horseNum 與名次/時間/距離，免重傳整份 horse 物件，體積縮小 90%，大幅降低公共 MQTT 丟包風險！)
  function _packOutcomeForWire(outcome, raceIdx) {
        const compactResults = Array.isArray(outcome.results)
      ? outcome.results.map(r => ({
          rank: r.rank,
          horseNum: r.horse ? r.horse.number : r.horseNum,
          isPlayer: Boolean(r.isPlayer),
          vehicle: r.vehicle || 'horse',
          humanPlayerId: r.humanPlayerId || null,
          humanPlayerName: r.humanPlayerName || null,
          isBacked: Boolean(r.isBacked),
          finishTime: r.finishTime,
          timeStr: r.timeStr,
          lengthsBehind: r.lengthsBehind,
          marginStr: r.marginStr
        }))
      : [];
    return {
      raceIdx,
      results: compactResults,
      isPhotoFinish: Boolean(outcome.isPhotoFinish),
      jockeyReports: outcome.jockeyReports || {},
      engineVersion: outcome.replayData?.engineVersion || 2,
      physicsRevision: PHYSICS_REVISION,
      marginBasis: outcome.replayData?.marginBasis || 'distance-at-winner-crossing',
      marginReferenceSpeed: outcome.replayData?.marginReferenceSpeed ?? null,
      difficulty: outcome.replayData?.difficulty ?? (room.mode === 'jockey' ? 'standard' : 'not-applicable'),
      seed: outcome.replayData?.seed ?? activeRaceStart?.raceSeed ?? null
    };
  }

  function _emitRoomNotice(text) {
    if (!text) return;
    if (role === 'host' && roomCode) {
      _broadcast({ type: 'room_notice', text }, 1);
    }
    callbacks.onRoomNotice(text);
  }

  function _syncRoomToAll() {
    if (role === 'host' && room) {
      room.seq = (room.seq || 0) + 1;
      const wireRoom = _cleanRoomForWire(room);
      _broadcast({ type: 'room_state', room: wireRoom }, 1);
      callbacks.onRoomUpdate(room);
    }
  }

  function getUnreadyPlayers() {
    if (!room || !Array.isArray(room.players)) return [];
    return room.players.filter(p => !p.isHost && !p.ready);
  }

  function areAllPlayersReady() {
    return getUnreadyPlayers().length === 0;
  }

  // 連線至指定 WSS Broker (含逾時保護與 MQTT Last Will 斷線即時通知!)
  function _connectBroker(brokerKey, opts = {}) {
    return new Promise((resolve, reject) => {
      const info = BROKERS[brokerKey] || BROKERS.E;
      let done = false;
      const cid = opts.clientId || randomId('hkr');
      const connectOpts = {
        clientId: cid,
        clean: true,
        connectTimeout: 8000,
        reconnectPeriod: 1500,
        keepalive: 25
      };
      if (opts.will && opts.will.topic) {
        connectOpts.will = {
          topic: opts.will.topic,
          payload: JSON.stringify(opts.will.payload),
          qos: 1,
          retain: false
        };
      }

      let c = null;
      try {
        c = window.mqtt.connect(info.url, connectOpts);
      } catch (e) {
        reject(e);
        return;
      }

      const timer = setTimeout(() => {
        if (!done) {
          done = true;
          try { c.end(true); } catch (_) {}
          reject(new Error(`連線 ${info.name} 逾時`));
        }
      }, 8500);

      c.once('connect', () => {
        if (!done) {
          done = true;
          clearTimeout(timer);
          resolve({ client: c, brokerKey, clientId: cid });
        }
      });

      c.once('error', (err) => {
        if (!done) {
          done = true;
          clearTimeout(timer);
          try { c.end(true); } catch (_) {}
          reject(err || new Error('通道連線錯誤'));
        }
      });
    });
  }

  async function _connectHostWithFallback(cid) {
    const codeE = generateRoomCode('E');
    try {
      const conn = await _connectBroker('E', {
        clientId: cid,
        will: { topic: getTopics(codeE).toAll, payload: { type: 'host_offline' } }
      });
      return { ...conn, roomCode: codeE };
    } catch (_) {
      callbacks.onStatus('主通道繁忙，正自動切換至備援通道...');
      const codeH = generateRoomCode('H');
      const conn = await _connectBroker('H', {
        clientId: cid,
        will: { topic: getTopics(codeH).toAll, payload: { type: 'host_offline' } }
      });
      return { ...conn, roomCode: codeH };
    }
  }

  // ==================== 建立 4 人聯機房間 (房主) ====================
  async function createRoom({ playerName, mode, meetingTemplateId, initialMeeting }) {
    if (!isMqttReady()) {
      throw new Error('聯機模組 (MQTT) 載入失敗，請檢查網絡並重新整理頁面。');
    }
    leaveRoom(true);
    sentUnloadBye = false;

    myName = (playerName || '房主').trim().slice(0, 12) || '房主';
    callbacks.onStatus('正在連線至雲端實時房間通道...');

    const cid = randomId('hkr');
    const conn = await _connectHostWithFallback(cid);
    client = conn.client;
    role = 'host';
    myId = conn.clientId;
    roomCode = conn.roomCode;
    const topics = getTopics(roomCode);

    room = {
      code: roomCode,
      hostId: myId,
      seq: 1,
      meetingSeq: 1,
      mode: mode || 'betting',
      meetingTemplateId: meetingTemplateId || 'hkir',
      locked: false,
      dayFinished: false,
      currentRaceIdx: 0,
      phase: 'lobby',
      players: [
        {
          id: myId,
          name: myName,
          isHost: true,
          ready: true,
          mountNum: (initialMeeting && typeof HKData !== 'undefined' && typeof HKData.pickDefaultLocalHorseNum === 'function')
            ? HKData.pickDefaultLocalHorseNum(initialMeeting.races[0])
            : (initialMeeting ? (initialMeeting.races[0].tipsterPicks[0] || 1) : 1),
          vehicle: 'horse',
          overseasMode: null,
          betCount: 0,
          pickedHorses: [],
          totalPrize: 0,
          racePrizeDelta: 0,
          wins: 0,
          balance: 10000
        }
      ],
      _meetingRef: initialMeeting || null
    };

    await new Promise((resolve, reject) => {
      client.subscribe(topics.toHost, { qos: 1 }, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 若房主網絡短暫閃斷後自動重連，立即重新訂閱並廣播最新房間狀態
    client.on('connect', () => {
      if (role !== 'host' || !room) return;
      try { client.subscribe(topics.toHost, { qos: 1 }); } catch (_) {}
      _syncRoomToAll();
    });

    client.on('message', (topic, buf) => {
      if (topic !== topics.toHost || !room) return;
      let msg = null;
      try { msg = JSON.parse(buf.toString()); } catch (_) { return; }
      if (!msg || !msg.from) return;
      _handleHostMessage(msg);
    });

    // 高頻 2 秒心跳 + 攜帶 phase/raceIdx/seq 供客端自動偵測完賽並補齊結果！
    heartbeatTimer = setInterval(() => {
      if (role !== 'host' || !room) return;
      _broadcast({
        type: 'hb',
        ts: Date.now(),
        seq: room.seq || 0,
        meetingSeq: room.meetingSeq || 1,
        pCount: room.players.length,
        phase: room.phase,
        raceIdx: room.currentRaceIdx,
        raceKey: _raceKey()
      }, 0);
      const now = Date.now();
      const resumed = lastHeartbeatTick && now - lastHeartbeatTick > 10000;
      lastHeartbeatTick = now;
      if (resumed) { for (const p of room.players) if (!p.isHost) guestLastSeen.set(p.id, now); return; }
      // 賽事進行中給予 24 秒寬限期 (防手機短暫訊號閃斷被誤踢)，大廳維持 12 秒快速反應離房！
      const timeoutMs = room.phase === 'racing' ? RACE_GRACE_MS : IDLE_GRACE_MS;
      const droppedNames = [];
      room.players = room.players.filter(p => {
        if (p.isHost) return true;
        const last = guestLastSeen.get(p.id) || now;
        if (now - last > timeoutMs) {
          guestLastSeen.delete(p.id);
          droppedNames.push(p.name);
          return false;
        }
        return true;
      });
      if (droppedNames.length > 0) {
        _syncRoomToAll();
        _emitRoomNotice(`⚠️ ${droppedNames.join('、')} 連線中斷，已自動離開房間 (${room.players.length}/${MAX_PLAYERS})`);
      }
    }, 2000);

    callbacks.onStatus(`房間 ${roomCode} 已開啟（${BROKERS[conn.brokerKey].name}，跨網絡秒連）`);
    callbacks.onRoomUpdate(room);
    return room;
  }

  function _handleHostMessage(msg) {
    const pid = msg.from;
    guestLastSeen.set(pid, Date.now());

    if (msg.type === 'hb') return;

    if (msg.type === 'sync_req') {
      const existing = room.players.find(p => p.id === pid);
      if (existing) {
        const wireRoom = _cleanRoomForWire(room);
        const needFreshMeeting = Boolean(msg.needMeeting)
          || (typeof msg.meetingSeq === 'number' && msg.meetingSeq !== (room.meetingSeq || 1));
        if (needFreshMeeting && room._meetingRef) {
          _sendToPlayer(pid, {
            type: 'meeting_sync',
            meeting: _cleanMeetingForWire(room._meetingRef),
            currentRaceIdx: room.currentRaceIdx,
            meetingSeq: room.meetingSeq || 1
          }, 1);
        }
        _sendToPlayer(pid, { type: 'room_state', room: wireRoom }, 1);
        // 若房主已完賽、已進下一場或已入頒獎台，主動補發精簡狀態，徹底根治卡在賽場或舊賽果頁！
        if (room.phase === 'results' && lastFinishedRace) {
          _sendToPlayer(pid, { type: 'race_finish', raceKey: lastFinishedRace.raceKey, finalSnap: lastFinishedRace.finalSnap, outcome: lastFinishedRace.outcome, room: wireRoom }, 1);
        } else if (room.phase === 'racing') {
          _sendActiveRace(pid);
        } else if (room.phase === 'podium') {
          _sendToPlayer(pid, { type: 'day_podium', room: wireRoom }, 1);
        } else if (room.phase === 'lobby' && !needFreshMeeting && typeof msg.raceIdx === 'number' && msg.raceIdx !== room.currentRaceIdx) {
          _sendToPlayer(pid, {
            type: 'race_advance',
            currentRaceIdx: room.currentRaceIdx,
            meetingSeq: room.meetingSeq || 1,
            room: wireRoom
          }, 1);
        }
      } else {
        _sendToPlayer(pid, { type: 'kicked', reason: '你因切換背景或斷線已離開房間，請重新加入。' }, 1);
      }
      return;
    }

    if (msg.type === 'finish_sync_req') {
      const existing = room.players.find(p => p.id === pid);
      if (existing) {
        const wireRoom = _cleanRoomForWire(room);
        if (lastFinishedRace && (room.phase === 'results' || msg.raceIdx === lastFinishedRace.raceIdx)) {
          _sendToPlayer(pid, { type: 'race_finish', raceKey: lastFinishedRace.raceKey, finalSnap: lastFinishedRace.finalSnap, outcome: lastFinishedRace.outcome, room: wireRoom }, 1);
        } else if (room.phase === 'podium') {
          _sendToPlayer(pid, { type: 'day_podium', room: wireRoom }, 1);
        } else if (room.phase === 'lobby') {
          _sendToPlayer(pid, {
            type: 'race_advance',
            currentRaceIdx: room.currentRaceIdx,
            meetingSeq: room.meetingSeq || 1,
            room: wireRoom
          }, 1);
          _sendToPlayer(pid, { type: 'room_state', room: wireRoom }, 1);
        } else {
          _sendToPlayer(pid, { type: 'room_state', room: wireRoom }, 1);
          _sendActiveRace(pid);
        }
      }
      return;
    }

    if (msg.type === 'bye') {
      // 若為手動按離開 (explicit: true) 或非比賽中才立即移出；比賽中途若因網絡閃斷觸發 Last Will，留待 24 秒寬限讓其無縫重連！
      if (!msg.explicit) return; // Broker Last Will is temporary, including during replay.
      guestLastSeen.delete(pid);
      const leaving = room.players.find(p => p.id === pid);
      if (leaving) {
        room.players = room.players.filter(p => p.id !== pid);
        _syncRoomToAll();
        _emitRoomNotice(`🚪 ${leaving.name} 離開了房間 (${room.players.length}/${MAX_PLAYERS})`);
      }
      return;
    }

    if (msg.type === 'hello') {
      // 若同一玩家重送 hello，直接重送最新狀態即可
      const existing = room.players.find(p => p.id === pid);
      if (existing) {
        if (room._meetingRef) {
          _sendToPlayer(pid, {
            type: 'meeting_sync',
            meeting: _cleanMeetingForWire(room._meetingRef),
            currentRaceIdx: room.currentRaceIdx,
            meetingSeq: room.meetingSeq || 1
          }, 1);
        }
        _sendToPlayer(pid, { type: 'room_state', room: _cleanRoomForWire(room) }, 1);
        _sendActiveRace(pid);
        return;
      }

      if (room.players.length >= MAX_PLAYERS) {
        _sendToPlayer(pid, { type: 'reject', reason: '房間已滿（最多 4 人）！' }, 1);
        return;
      }
      if (room.locked) {
        _sendToPlayer(pid, { type: 'reject', reason: '該房間賽日已開跑並鎖定，請等待本賽日 8 場賽事完結後再加入！' }, 1);
        return;
      }

      const takenMounts = new Set(room.players.map(p => p.mountNum));
      const curRaceRef = room._meetingRef && room._meetingRef.races ? room._meetingRef.races[room.currentRaceIdx] : null;
      let defaultMount = (curRaceRef && typeof HKData !== 'undefined' && typeof HKData.pickDefaultLocalHorseNum === 'function')
        ? HKData.pickDefaultLocalHorseNum(curRaceRef, takenMounts)
        : 1;
      if (!curRaceRef) {
        while (takenMounts.has(defaultMount) && defaultMount < 12) defaultMount++;
      }

      const joinName = (msg.name || '玩家').trim().slice(0, 12) || '玩家';
      room.players.push({
        id: pid,
        name: joinName,
        isHost: false,
        ready: false,
        mountNum: defaultMount,
        vehicle: 'horse',
        overseasMode: null,
        betCount: 0,
        pickedHorses: [],
        totalPrize: 0,
        racePrizeDelta: 0,
        wins: 0,
        balance: 10000
      });

      if (room._meetingRef) {
        _sendToPlayer(pid, {
          type: 'meeting_sync',
          meeting: _cleanMeetingForWire(room._meetingRef),
          currentRaceIdx: room.currentRaceIdx,
          meetingSeq: room.meetingSeq || 1
        }, 1);
      }
      _syncRoomToAll();
      _emitRoomNotice(`👋 ${joinName} 加入了房間 (${room.players.length}/${MAX_PLAYERS})`);
      return;
    }

    const player = room.players.find(p => p.id === pid);
    if (!player) return;

    if (msg.type === 'set_ready') {
      const prevReady = player.ready;
      player.ready = Boolean(msg.ready);
      if (typeof msg.betCount === 'number') player.betCount = msg.betCount;
      if (Array.isArray(msg.pickedHorses)) {
        player.pickedHorses = Array.from(new Set(msg.pickedHorses.map(Number).filter(Boolean)));
      }
      _syncRoomToAll();
      if (prevReady !== player.ready) {
        _emitRoomNotice(player.ready
          ? `✅ ${player.name} 已準備就緒！`
          : `⏳ ${player.name} 取消了準備`);
      }
    } else if (msg.type === 'sync_picks') {
      if (typeof msg.betCount === 'number') player.betCount = msg.betCount;
      if (Array.isArray(msg.pickedHorses)) {
        player.pickedHorses = Array.from(new Set(msg.pickedHorses.map(Number).filter(Boolean)));
      }
      _syncRoomToAll();
    } else if (msg.type === 'pick_mount') {
      const num = Number(msg.horseNum);
      const ovMode = (msg.overseasMode === 'invited' || msg.overseasMode === 'buyout') ? msg.overseasMode : null;
      const alreadyTaken = room.players.some(p => p.id !== pid && p.mountNum === num);
      if (alreadyTaken) {
        _sendToPlayer(pid, { type: 'mount_rejected', horseNum: num, reason: `${num}號馬已被其他玩家揀選，請改選另一匹座騎！` }, 1);
      } else {
        player.mountNum = num;
        player.overseasMode = ovMode;
        _syncRoomToAll();
        if (ovMode === 'invited') {
          _emitRoomNotice(`📩 ${player.name} 獲外隊練馬師誠邀擔任 ${num}號主戰騎師！`);
        } else if (ovMode === 'buyout') {
          _emitRoomNotice(`💰 ${player.name} 斥資買起 ${num}號外隊強豪策騎權！`);
        }
      }
    } else if (msg.type === 'pick_vehicle') {
      const v = (msg.vehicle === 'moto' || msg.vehicle === 'f1') ? msg.vehicle : 'horse';
      player.vehicle = v;
      _syncRoomToAll();
      if (v !== 'horse') {
        _emitRoomNotice(`🤡 ${player.name} 切換成搞怪載具：${v === 'f1' ? '🏎️ F1跑車' : '🏍️ 電單車'}（本場無獎金）`);
      }
    } else if (msg.type === 'jockey_input' || msg.type === 'jockey_action') {
      if (room.phase !== 'racing' || !_matchesRace(msg) || !Number.isSafeInteger(msg.inputSeq) || msg.inputSeq <= (guestInputSeqById.get(pid) || 0)) return;
      guestInputSeqById.set(pid, msg.inputSeq);
      if (msg.type === 'jockey_input') callbacks.onGuestInput(pid, msg.input);
      else { if(msg.input) callbacks.onGuestInput(pid, msg.input); callbacks.onGuestAction(pid); }
    } else if (msg.type === 'report_bet_prize') {
      if (room.phase !== 'results' || !_matchesRace(msg) || settledBetPlayers.has(pid)) return;
      settledBetPlayers.add(pid);
      const delta = Math.max(0, Math.round(Number(msg.prizeWon) || 0));
      player.racePrizeDelta = delta;
      player.totalPrize += delta;
      if (delta > 0) player.wins++;
      if (typeof msg.balance === 'number') player.balance = msg.balance;
      _syncRoomToAll();
    }
  }

  // ==================== 加入聯機房間 (客端玩家) ====================
  async function joinRoom({ roomCode: inputCode, playerName }) {
    if (!isMqttReady()) {
      throw new Error('聯機模組 (MQTT) 載入失敗，請檢查網絡並重新整理頁面。');
    }
    const cleanCode = (inputCode || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleanCode.length < 5) {
      throw new Error('請輸入正確的 6 位房間代碼！');
    }
    leaveRoom(true);
    sentUnloadBye = false;

    myName = (playerName || '馬迷').trim().slice(0, 12) || '馬迷';
    const brokerKey = BROKERS[cleanCode[0]] ? cleanCode[0] : 'E';
    callbacks.onStatus(`正在透過 ${BROKERS[brokerKey].name} 連線房間 ${cleanCode}...`);

    const cid = randomId('hkr');
    const topics = getTopics(cleanCode);
    const conn = await _connectBroker(brokerKey, {
      clientId: cid,
      will: { topic: topics.toHost, payload: { type: 'bye', from: cid } }
    });
    client = conn.client;
    role = 'guest';
    myId = conn.clientId;
    roomCode = cleanCode;
    hostLastSeen = Date.now();

    const myTopic = topics.toPlayer(myId);

    await new Promise((resolve, reject) => {
      client.subscribe([topics.toAll, myTopic], { qos: 1 }, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 若客端網絡閃斷後重連，自動重新訂閱並請求房主同步最新成員與賽果狀態
    client.on('connect', () => {
      if (role !== 'guest' || !roomCode) return;
      try { client.subscribe([topics.toAll, myTopic], { qos: 1 }); } catch (_) {}
      if (room) _sendToHost({ type: 'sync_req', raceIdx: room.currentRaceIdx }, 1);
    });

    return new Promise((resolve, reject) => {
      let settled = false;

      const finishReject = (message) => {
        if (!settled) {
          settled = true;
          clearInterval(helloRetryTimer);
          clearTimeout(joinTimeout);
          leaveRoom(true);
          reject(new Error(message));
        }
      };

      const joinTimeout = setTimeout(() => {
        finishReject(`找不到房間「${cleanCode}」或房主暫不在線，請確認房號及房主已開啟房間（並重新整理頁面）。`);
      }, 11000);

      client.on('message', (topic, buf) => {
        if (topic !== topics.toAll && topic !== myTopic) return;
        let msg = null;
        try { msg = JSON.parse(buf.toString()); } catch (_) { return; }
        if (!msg || typeof msg !== 'object') return;
        hostLastSeen = Date.now();
        if (hostLinkWarning && msg.type !== 'host_offline') {
          hostLinkWarning = false;
          callbacks.onRoomNotice('✅ 已恢復與房主連線，正在同步房間。');
          requestRoomSync();
        }

        if (msg.type === 'hb') {
          // 自癒檢查：偵測房主已進入完賽/下一場/頒獎台或人數變動時，立即主動補齊狀態！
          if (room) {
            const hostFinishedThisRace = msg.phase === 'results' && guestFinishedRaceIdx !== msg.raceIdx;
            const phaseOrSeqDrift = (msg.seq && msg.seq > (room.seq || 0))
              || (msg.meetingSeq && msg.meetingSeq !== (room.meetingSeq || 1))
              || (typeof msg.pCount === 'number' && msg.pCount !== room.players.length)
              || (msg.phase && msg.phase !== room.phase)
              || (typeof msg.raceIdx === 'number' && msg.raceIdx !== room.currentRaceIdx);
            if (hostFinishedThisRace) {
              requestFinishSync(msg.raceIdx);
            } else if (phaseOrSeqDrift || (msg.phase === 'racing' && msg.raceKey !== guestRaceKey)) {
              _sendToHost({
                type: 'sync_req',
                raceIdx: room.currentRaceIdx,
                meetingSeq: room.meetingSeq || 1
              }, 1);
            }
          }
          return;
        }

        if (msg.type === 'host_offline') {
          if (!hostLinkWarning) callbacks.onRoomNotice('🔄 房主暫時離線，保留房間及賽日，等待重連。');
          hostLinkWarning = true;
          return;
        }

        if (msg.type === 'host_bye') {
          callbacks.onDisconnect('房主已關閉房間，已返回單人模式。');
          leaveRoom(true);
          return;
        }

        if (msg.type === 'kicked') {
          callbacks.onDisconnect(msg.reason || '已與房間中斷連線，返回單人模式。');
          leaveRoom(true);
          return;
        }

        if (msg.type === 'reject') {
          finishReject(msg.reason || '無法加入該房間');
          return;
        }

        if (msg.type === 'room_notice') {
          callbacks.onRoomNotice(msg.text);
          return;
        }

        if (msg.type === 'room_state') {
          if (!msg.room || (room && (msg.room.seq || 0) < (room.seq || 0))) return;
          if (room && msg.room.meetingSeq !== room.meetingSeq) {guestFinishedRaceIdx = -1; guestRaceKey = null; remoteProxy = null;}
          room = msg.room;
          if (!settled) {
            settled = true;
            clearInterval(helloRetryTimer);
            clearTimeout(joinTimeout);
            callbacks.onStatus(`✅ 已成功加入房間 ${room.code}`);
            resolve(room);
          }
          callbacks.onRoomUpdate(room);
        } else if (msg.type === 'meeting_sync') {
          if (room && msg.meetingSeq < room.meetingSeq) return;
          callbacks.onMeetingSync(msg.meeting, msg.currentRaceIdx, msg.meetingSeq || 1);
        } else if (msg.type === 'race_advance') {
          if (room && msg.room && (msg.room.seq || 0) < (room.seq || 0)) return;
          if (msg.room) room = msg.room;
          guestRaceKey = null; remoteProxy = null;
          if (room) callbacks.onRoomUpdate(room);
          callbacks.onRaceAdvance(msg.currentRaceIdx, msg.meetingSeq || (room ? room.meetingSeq : 1));
        } else if (msg.type === 'mount_rejected') {
          callbacks.onMountRejected(msg.horseNum, msg.reason);
          alert(msg.reason);
        } else if (msg.type === 'race_start') {
          if (!room || msg.meetingSeq !== room.meetingSeq || msg.raceIdx !== room.currentRaceIdx || room.phase !== 'racing' || !_matchesRace(msg) || guestRaceKey === msg.raceKey) return;
          guestFinishedRaceIdx = -1;
          guestRaceKey = msg.raceKey;
          if (callbacks.onRaceStart(msg) === false) guestRaceKey = null;
        } else if (msg.type === 'race_frame') {
          if (!_matchesRace(msg) || guestRaceKey !== msg.raceKey || guestFinishedRaceIdx === room.currentRaceIdx) return;
          if (remoteProxy) remoteProxy.applySnapshot(msg.snap);
          callbacks.onRaceFrame(msg.snap);
        } else if (msg.type === 'race_clock') {
          if (!_matchesRace(msg) || guestRaceKey !== msg.raceKey || guestFinishedRaceIdx === room.currentRaceIdx) return;
          callbacks.onRaceClock(msg.t);
        } else if (msg.type === 'race_commentary') {
          if (!_matchesRace(msg) || guestRaceKey !== msg.raceKey || guestFinishedRaceIdx === room.currentRaceIdx) return;
          const resolvedMsg = (typeof HKCommentary !== 'undefined' && typeof HKCommentary.resolveForViewer === 'function')
            ? HKCommentary.resolveForViewer(msg.msg, myId)
            : msg.msg;
          if (remoteProxy) remoteProxy.recordCommentary(resolvedMsg, msg.meta);
          callbacks.onRaceCommentary(resolvedMsg, msg.meta);
        } else if (msg.type === 'race_feedback') {
          if (!_matchesRace(msg) || guestRaceKey !== msg.raceKey || guestFinishedRaceIdx === room.currentRaceIdx) return;
          callbacks.onRaceFeedback(msg.category, msg.ev);
        } else if (msg.type === 'race_finish') {
          if (!msg.room || !room || msg.room.meetingSeq !== room.meetingSeq || msg.room.currentRaceIdx !== room.currentRaceIdx || !_matchesRace(msg) || (msg.room.seq || 0) < (room.seq || 0)) return;
          room = msg.room;
          const finishedIdx = (msg.outcome && typeof msg.outcome.raceIdx === 'number')
            ? msg.outcome.raceIdx
            : (room ? room.currentRaceIdx : -1);
          const alreadyProcessed = (finishedIdx >= 0 && guestFinishedRaceIdx === finishedIdx);
          guestFinishedRaceIdx = finishedIdx;
          // 將客端本地錄製的重播影格補進 outcome，減少聯機封包體積同時保留完整 60fps 重播！
          const fullOutcome = { ...msg.outcome };
          if (!alreadyProcessed && remoteProxy && guestRaceKey === msg.raceKey) {
            if (msg.finalSnap) remoteProxy.applySnapshot(msg.finalSnap);
            fullOutcome.replayData = remoteProxy.exportLocalReplayData(msg.outcome.results, msg.outcome);
          }
          callbacks.onRoomUpdate(room);
          if (!alreadyProcessed) {
            callbacks.onRaceFinish(fullOutcome);
          }
        } else if (msg.type === 'day_podium') {
          room = msg.room;
          callbacks.onRoomUpdate(room);
          callbacks.onDayPodium(room);
        }
      });

      // 立即發送 QoS 1 hello，並在未收到房主回覆前每 1.2 秒重試一次
      _sendToHost({ type: 'hello', name: myName }, 1);
      helloRetryTimer = setInterval(() => {
        if (!settled && role === 'guest') {
          _sendToHost({ type: 'hello', name: myName }, 1);
        }
      }, 1200);

      // 每 2 秒回報心跳給房主；房主超過 22 秒無訊號才主動斷線返單人 (抗手機切頁短暫訊號閃斷)
      heartbeatTimer = setInterval(() => {
        if (role !== 'guest' || !room) return;
        const now = Date.now();
        const resumed = lastHeartbeatTick && now - lastHeartbeatTick > 10000;
        lastHeartbeatTick = now;
        _sendToHost({ type: 'hb' }, 1);
        if (room.phase === 'racing' && remoteProxy && guestRaceKey === _raceKey()) sendGuestInput(remoteProxy.input);
        if (resumed) { hostLastSeen = now; requestRoomSync(); }
        const silence = now - hostLastSeen;
        if (silence > HOST_WARN_MS && !hostLinkWarning) {
          hostLinkWarning = true;
          callbacks.onRoomNotice('🔄 房主連線暫停，保留房間，嘗試重新同步。');
        }
        if (hostLinkWarning) requestRoomSync();
        if (silence > (room.phase === 'racing' ? RACE_GRACE_MS : IDLE_GRACE_MS)) {
          leaveRoom(true);
          callbacks.onDisconnect('房主長時間未能恢復連線，已返回單人模式。');
        }
      }, 2000);
    });
  }

  function leaveRoom(silent = false) {
    if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null; }
    if (helloRetryTimer) { clearInterval(helloRetryTimer); helloRetryTimer = null; }
    _clearFinishRetries();

    const oldClient = client;
    const oldRole = role;
    const oldCode = roomCode;
    const oldId = myId;

    // 立即清理本地狀態讓介面零延遲切回單人
    client = null;
    guestLastSeen.clear();
    lastFinishedRace = null;
    guestFinishedRaceIdx = -1;
    activeRaceStart = null; lastRaceSnapshot = null; guestRaceKey = null; guestInputSeq = 0;
    guestInputSeqById.clear(); settledBetPlayers.clear(); lastFinishReqMs = 0;
    hostLinkWarning = false; lastHeartbeatTick = 0;
    role = null;
    myId = null;
    roomCode = null;
    room = null;
    remoteProxy = null;

    // 關鍵修正：先以 QoS 1 送出 bye/host_bye 並待封包送達 Broker 後再關閉連線，避免 end(true) 吃掉離房通知！
    if (oldClient) {
      if (oldClient.connected && oldCode && (oldRole === 'host' || oldRole === 'guest')) {
        const topics = getTopics(oldCode);
        const topic = oldRole === 'host' ? topics.toAll : topics.toHost;
        const payload = oldRole === 'host' ? { type: 'host_bye' } : { type: 'bye', from: oldId, explicit: true };
        let closed = false;
        const closeNow = (force) => {
          if (closed) return;
          closed = true;
          try { oldClient.end(force); } catch (_) {}
        };
        try {
          oldClient.publish(topic, JSON.stringify(payload), { qos: 1, retain: false }, () => closeNow(false));
        } catch (_) {
          closeNow(true);
        }
        setTimeout(() => closeNow(true), 350);
      } else {
        try { oldClient.end(true); } catch (_) {}
      }
    }

    if (!silent) callbacks.onRoomUpdate(null);
  }

  // 關閉瀏覽器分頁或手機切換/滑掉瀏覽器時，雙保險立即通知同房玩家 (支援 iOS Safari pagehide!)
  function _sendUnloadBye() {
    if (sentUnloadBye || !client || !client.connected || !roomCode) return;
    sentUnloadBye = true;
    try {
      if (role === 'host') _broadcast({ type: 'host_offline' }, 1);
      else if (role === 'guest') _sendToHost({ type: 'bye', explicit: false }, 1);
    } catch (_) {}
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', _sendUnloadBye);
    window.addEventListener('beforeunload', _sendUnloadBye);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && client && client.connected && room) {
        sentUnloadBye = false;
        lastHeartbeatTick = Date.now();
        if (role === 'host') { for (const p of room.players) if (!p.isHost) guestLastSeen.set(p.id, lastHeartbeatTick); }
        else hostLastSeen = lastHeartbeatTick;
        if (role === 'guest') {
          _sendToHost({ type: 'hb' }, 0);
          _sendToHost({ type: 'sync_req', raceIdx: room.currentRaceIdx }, 1);
        } else if (role === 'host') {
          _broadcast({ type: 'hb', ts: Date.now(), seq: room.seq || 0, pCount: room.players.length, phase: room.phase, raceIdx: room.currentRaceIdx }, 0);
        }
      }
    });
  }

  // ==================== 房主操作 API ====================
  function hostUpdateSettings({ mode, meetingTemplateId, meeting }) {
    if (role !== 'host' || !room) return false;
    if (room.locked) return false; // 嚴格鎖定保護！

    if (mode) room.mode = mode;
    if (meetingTemplateId) room.meetingTemplateId = meetingTemplateId;
    if (meeting) {
      activeRaceStart = null; lastRaceSnapshot = null; room.raceKey = null;
      room._meetingRef = meeting;
      room.meetingSeq = (room.meetingSeq || 1) + 1;
      room.currentRaceIdx = 0;
      room.dayFinished = false;
      room.phase = 'lobby';
      const firstRace = meeting && Array.isArray(meeting.races) ? meeting.races[0] : null;
      const used = new Set();
      room.players.forEach((p, i) => {
        p.totalPrize = 0;
        p.racePrizeDelta = 0;
        p.wins = 0;
        p.balance = 10000;
        p.ready = p.isHost;
        p.betCount = 0;
        p.pickedHorses = [];
        p.overseasMode = null;
        let mNum = (firstRace && typeof HKData !== 'undefined' && typeof HKData.pickDefaultLocalHorseNum === 'function')
          ? HKData.pickDefaultLocalHorseNum(firstRace, used)
          : (i + 1);
        while (used.has(mNum)) mNum++;
        used.add(mNum);
        p.mountNum = mNum;
      });
      _broadcast({
        type: 'meeting_sync',
        meeting: _cleanMeetingForWire(meeting),
        currentRaceIdx: 0,
        meetingSeq: room.meetingSeq
      }, 1);
    }
    _syncRoomToAll();
    return true;
  }

  function hostStartRace(raceIdx, race, raceSeed, hostPickedHorses = null) {
    if (role !== 'host' || !room || room.phase !== 'lobby') return null;
    // 嚴格開賽守衛：必須全體房內玩家皆已按下「準備就緒」方可開賽！
    if (getUnreadyPlayers().length > 0) return null;

    if (Array.isArray(hostPickedHorses)) {
      const hostP = room.players.find(p => p.id === myId);
      if (hostP) {
        hostP.pickedHorses = Array.from(new Set(hostPickedHorses.map(Number).filter(Boolean)));
      }
    }

    _clearFinishRetries();
    lastFinishedRace = null;
    room.locked = true; // 第 1 場開跑後鎖定直至全日 8 場完賽！
    room.phase = 'racing';
    room.currentRaceIdx = raceIdx;
    room.raceKey = `${room.meetingSeq}:${raceIdx}`;
    lastRaceSnapshot = null; guestInputSeqById.clear(); settledBetPlayers.clear();
    lastBroadcastMs = 0;

    const humanPlayers = [];
    if (room.mode === 'jockey') {
      const taken = new Set();
      room.players.forEach(p => {
        let m = p.mountNum || 1;
        const mHorse = race.horses.find(h => h.number === m);
        const lockedOverseas = Boolean(mHorse && mHorse.isOverseas && !p.overseasMode);
        if (!mHorse || taken.has(m) || lockedOverseas) {
          const freeLocal = race.horses.find(h => !h.isOverseas && !taken.has(h.number));
          const freeAny = race.horses.find(h => !taken.has(h.number));
          m = freeLocal ? freeLocal.number : (freeAny ? freeAny.number : 1);
          p.overseasMode = null;
        }
        taken.add(m);
        p.mountNum = m;
        humanPlayers.push({
          id: p.id,
          name: p.name,
          horseNum: m,
          vehicle: p.vehicle || 'horse',
          overseasMode: p.overseasMode || null
        });
      });
    }

    const roomBettors = room.mode === 'betting'
      ? room.players
          .filter(p => Array.isArray(p.pickedHorses) && p.pickedHorses.length > 0)
          .map(p => ({ id: p.id, name: p.name, horseNums: [...p.pickedHorses] }))
      : [];

    activeRaceStart = { type: 'race_start', raceKey: _raceKey(), meetingSeq: room.meetingSeq, raceIdx, mode: room.mode, raceSeed, humanPlayers, roomBettors, physicsRevision: PHYSICS_REVISION };
    _syncRoomToAll();
    _broadcast(activeRaceStart, 1);
    return { humanPlayers, roomBettors };
  }

  function hostBroadcastFrame(engine) {
    if (role !== 'host' || !room) return;
    const now = performance.now();
    // 公眾下注模式：全員以同一組 raceSeed 本地 60fps 確定性運算，只需每 1.2 秒送出極輕量時鐘對齊，零延遲零卡頓！
    if (engine.mode === 'betting') {
      if (now - lastBroadcastMs < 1200) return;
      lastBroadcastMs = now;
      lastRaceSnapshot = { type: 'race_clock', raceKey: _raceKey(), t: Math.round(engine.raceClockSec * 100) / 100 };
      _broadcast(lastRaceSnapshot, 0);
      return;
    }
    // 騎師實時對戰模式：每 75ms (~13.3Hz) 廣播精簡快照 (避開公共 Broker 限流，客端配合 60fps 速度推算與本地轉向預測仍極致順滑！)
    if (now - lastBroadcastMs < 75 && engine.phase !== 'finished') return;
    lastBroadcastMs = now;
    lastRaceSnapshot = { type: 'race_frame', raceKey: _raceKey(), snap: engine.exportLiveSnapshot() };
    _broadcast(lastRaceSnapshot, 0);
  }

  function hostBroadcastCommentary(msg, meta) {
    if (role !== 'host') return;
    _broadcast({ type: 'race_commentary', raceKey: _raceKey(), msg, meta }, 0);
  }

  function hostSendFeedback(playerId, category, ev) {
    _sendToPlayer(playerId, { type: 'race_feedback', raceKey: _raceKey(), category, ev }, 0);
  }

  function hostFinishRace(outcome, engine = null) {
    if (role !== 'host' || !room || room.phase !== 'racing') return;
    const finalSnap = engine && typeof engine.exportLiveSnapshot === 'function' ? engine.exportLiveSnapshot() : null;
    room.phase = 'results';

    if (room.mode === 'jockey' && outcome.jockeyReports) {
      room.players.forEach(p => {
        const rep = outcome.jockeyReports[p.id];
        if (rep) {
          p.racePrizeDelta = rep.totalEarn;
          p.totalPrize += rep.totalEarn;
          if (rep.rank === 1 && !rep.isExhibition) p.wins++;
        }
      });
    }

    const totalRaces = room._meetingRef ? room._meetingRef.races.length : 8;
    if (room.currentRaceIdx + 1 >= totalRaces) {
      room.dayFinished = true;
      room.locked = false; // 全日完賽，解鎖房主設定！
    }

    // 超精簡完賽封包 (~1.3KB，縮小 90% 防丟包) + 房主本地快取 + 兩次自動備援補發確保 100% 參加者收到！
    const compactOutcome = _packOutcomeForWire(outcome, room.currentRaceIdx);
    lastFinishedRace = { raceIdx: room.currentRaceIdx, outcome: compactOutcome, raceKey: _raceKey(), finalSnap };

    _syncRoomToAll();
    const wireRoom = _cleanRoomForWire(room);
    const finishMsg = { type: 'race_finish', raceKey: _raceKey(), outcome: compactOutcome, finalSnap, room: wireRoom };
    _broadcast(finishMsg, 1);

    // 備援重送機制：防止客端剛巧於衝線瞬間網絡閃斷或 Broker 掉包 (客端已去重，不會重複彈出)
    _clearFinishRetries();
    const expectedIdx = room.currentRaceIdx;
    [950, 2600].forEach(delayMs => {
      const tid = setTimeout(() => {
        if (role !== 'host' || !room || room.phase !== 'results' || room.currentRaceIdx !== expectedIdx || !lastFinishedRace) return;
        _broadcast({ type: 'race_finish', raceKey: lastFinishedRace.raceKey, finalSnap: lastFinishedRace.finalSnap, outcome: lastFinishedRace.outcome, room: _cleanRoomForWire(room) }, 1);
      }, delayMs);
      finishRetryTimers.push(tid);
    });
  }

  function hostAdvanceRace(nextIdx) {
    if (role !== 'host' || !room) return;
    _clearFinishRetries();
    lastFinishedRace = null;
    activeRaceStart = null; lastRaceSnapshot = null; room.raceKey = null;
    const totalRaces = room._meetingRef ? room._meetingRef.races.length : 8;
    if (nextIdx >= totalRaces) {
      room.dayFinished = true;
      room.locked = false;
      room.phase = 'podium';
      const wireRoom = _cleanRoomForWire(room);
      _syncRoomToAll();
      _broadcast({ type: 'day_podium', room: wireRoom }, 1);
      callbacks.onDayPodium(room);
      return;
    }

    room.currentRaceIdx = nextIdx;
    room.phase = 'lobby';
    const nextRace = room._meetingRef ? room._meetingRef.races[nextIdx] : null;
    const used = new Set();
    room.players.forEach((p, idx) => {
      p.ready = p.isHost;
      p.betCount = 0;
      p.pickedHorses = [];
      p.racePrizeDelta = 0;
      p.overseasMode = null;
      let m = (nextRace && typeof HKData !== 'undefined' && typeof HKData.pickDefaultLocalHorseNum === 'function')
        ? HKData.pickDefaultLocalHorseNum(nextRace, used)
        : (nextRace && nextRace.tipsterPicks[idx] ? nextRace.tipsterPicks[idx] : (idx + 1));
      while (used.has(m)) m++;
      used.add(m);
      p.mountNum = m;
    });
    _syncRoomToAll();
    // 只需廣播超輕量 race_advance (~600 bytes)，免重傳整份 8 場賽程表及重播影格，零掉包且保留客端第 1 場重播檔！
    _broadcast({
      type: 'race_advance',
      currentRaceIdx: nextIdx,
      meetingSeq: room.meetingSeq || 1,
      room: _cleanRoomForWire(room)
    }, 1);
  }

  // ==================== 通用 / 客端操作 API ====================
  function pickMount(horseNum, overseasMode = null) {
    if (!room) return false;
    const ovMode = (overseasMode === 'invited' || overseasMode === 'buyout') ? overseasMode : null;
    if (role === 'host') {
      const taken = room.players.some(p => p.id !== myId && p.mountNum === horseNum);
      if (taken) {
        alert(`${horseNum}號馬已被其他玩家揀選，請選另一匹座騎！`);
        return false;
      }
      const me = room.players.find(p => p.id === myId);
      if (me) {
        me.mountNum = horseNum;
        me.overseasMode = ovMode;
      }
      _syncRoomToAll();
      if (ovMode === 'invited') {
        _emitRoomNotice(`📩 ${myName} 獲外隊練馬師誠邀擔任 ${horseNum}號主戰騎師！`);
      } else if (ovMode === 'buyout') {
        _emitRoomNotice(`💰 ${myName} 斥資買起 ${horseNum}號外隊強豪策騎權！`);
      }
      return true;
    } else if (role === 'guest') {
      _sendToHost({ type: 'pick_mount', horseNum, overseasMode: ovMode }, 1);
      return true;
    }
    return false;
  }

  function pickVehicle(vehicleType) {
    const v = (vehicleType === 'moto' || vehicleType === 'f1') ? vehicleType : 'horse';
    if (!room) return;
    if (role === 'host') {
      const me = room.players.find(p => p.id === myId);
      if (me) me.vehicle = v;
      _syncRoomToAll();
      if (v !== 'horse') {
        _emitRoomNotice(`🤡 ${myName} 切換成搞怪載具：${v === 'f1' ? '🏎️ F1跑車' : '🏍️ 電單車'}（本場無獎金）`);
      }
    } else if (role === 'guest') {
      _sendToHost({ type: 'pick_vehicle', vehicle: v }, 1);
    }
  }

  function setMyReady(ready, betCount = 0, pickedHorses = null) {
    if (!room) return;
    const cleanPicks = Array.isArray(pickedHorses)
      ? Array.from(new Set(pickedHorses.map(Number).filter(Boolean)))
      : null;
    if (role === 'host') {
      const me = room.players.find(p => p.id === myId);
      if (me) {
        me.ready = Boolean(ready);
        me.betCount = betCount;
        if (cleanPicks !== null) me.pickedHorses = cleanPicks;
      }
      _syncRoomToAll();
    } else if (role === 'guest') {
      _sendToHost({ type: 'set_ready', ready: Boolean(ready), betCount, pickedHorses: cleanPicks }, 1);
    }
  }

  function syncMyBetPicks(betCount = 0, pickedHorses = []) {
    if (!room) return;
    const cleanPicks = Array.from(new Set((pickedHorses || []).map(Number).filter(Boolean)));
    if (role === 'host') {
      const me = room.players.find(p => p.id === myId);
      if (me) {
        me.betCount = betCount;
        me.pickedHorses = cleanPicks;
      }
      _syncRoomToAll();
    } else if (role === 'guest') {
      _sendToHost({ type: 'sync_picks', betCount, pickedHorses: cleanPicks }, 1);
    }
  }

  function reportBetPrize(raceNumber, prizeWon, balance) {
    if (!room) return;
    const delta = Math.max(0, Math.round(prizeWon || 0));
    if (role === 'host') {
      if (room.phase !== 'results' || settledBetPlayers.has(myId)) return;
      settledBetPlayers.add(myId);
      const me = room.players.find(p => p.id === myId);
      if (me) {
        me.racePrizeDelta = delta;
        me.totalPrize += delta;
        if (delta > 0) me.wins++;
        if (typeof balance === 'number') me.balance = balance;
      }
      _syncRoomToAll();
    } else if (role === 'guest') {
      _sendToHost({ type: 'report_bet_prize', raceKey: _raceKey(), raceNumber, prizeWon: delta, balance }, 1);
    }
  }

  function sendGuestInput(inputObj) {
    if (role === 'guest' && room && room.phase === 'racing' && guestRaceKey === _raceKey()) {
      _sendToHost({ type: 'jockey_input', raceKey: guestRaceKey, inputSeq: ++guestInputSeq, input: {...inputObj} }, 1);
    }
  }

  function sendGuestAction() {
    if (role === 'guest' && room && room.phase === 'racing' && guestRaceKey === _raceKey()) {
      _sendToHost({ type: 'jockey_action', raceKey: guestRaceKey, inputSeq: ++guestInputSeq, input: remoteProxy ? {...remoteProxy.input} : null }, 1);
    }
  }

  function requestFinishSync(raceIdx = null) {
    if (role !== 'guest' || !room) return;
    const now = Date.now();
    if (now - lastFinishReqMs < 900) return;
    lastFinishReqMs = now;
    _sendToHost({
      type: 'finish_sync_req',
      raceIdx: typeof raceIdx === 'number' ? raceIdx : room.currentRaceIdx
    }, 1);
  }

  function requestRoomSync(opts = {}) {
    if (role !== 'guest' || !room) return;
    _sendToHost({
      type: 'sync_req',
      raceIdx: room.currentRaceIdx,
      needMeeting: Boolean(opts.needMeeting),
      meetingSeq: typeof opts.meetingSeq === 'number' ? opts.meetingSeq : undefined
    }, 1);
  }

  function requestMeetingSync() {
    if (role !== 'guest' || !room) return;
    const now = Date.now();
    if (now - lastFinishReqMs < 900) return;
    lastFinishReqMs = now;
    _sendToHost({ type: 'sync_req', raceIdx: room.currentRaceIdx, needMeeting: true }, 1);
  }

  // ==================== 客端 60fps 平滑插值代理 + 本地重播錄製 ====================
  function createRemoteProxy(race, mode, localPlayerId, humanPlayers, betHorseNums) {
    const betSet = new Set(betHorseNums || []);
    const myHuman = (humanPlayers || []).find(hp => hp.id === localPlayerId);
    const localHorseNum = myHuman ? myHuman.horseNum : null;

    const proxy = {
      race,
      mode,
      isReplay: false,
      localPlayerId,
      playerHorseNum: localHorseNum,
      cameraTargetNum: localHorseNum,
      phase: 'countdown',
      countdownTimer: 3.0,
      raceClockSec: 0,
      elapsedReal: 0,
      rhythmPhase: 0,
      rhythmValue: 0.5,
      whipCooldown: 0,
      whipsUsed: 0,
      maxWhips: 12,
      isPhotoFinish: false,
      hostFinished: false,
      finishOutcomePending: false,
      lastSnapMs: performance.now(),
      positionSnapshots: [],
      presentationEr: null,
      networkStats: {maxGapMs:0, longGaps:0, staleSnapshots:0, maxCorrectionM:0},
      lastStallSyncMs: 0,
      input: { up: false, down: false, hold: false, urge: false },
      particles: [],
      localReplayFrames: [],
      localReplayEvents: [],
      runners: race.horses.map(h => {
        const hm = (humanPlayers || []).find(hp => hp.horseNum === h.number);
        return {
          horse: h,
          isPlayer: Boolean(hm && hm.id === localPlayerId),
          vehicle: (hm && (hm.vehicle === 'moto' || hm.vehicle === 'f1')) ? hm.vehicle : 'horse',
          humanPlayerId: hm ? hm.id : null,
          humanPlayerName: hm ? hm.name : null,
          isBacked: betSet.has(h.number),
          x: 0, targetX: 0,
          lane: ((h.draw - 1) / Math.max(1, race.horses.length - 1)) * 5.6 + 0.2,
          targetLane: ((h.draw - 1) / Math.max(1, race.horses.length - 1)) * 5.6 + 0.2,
          speed: 0,
          stridePhase: 0, targetStride: 0,
          stamina: 100, maxStamina: 100,
          whipBoostTimer: 0, whipAnimTimer: 0,
          isDrafting: false, isBoxed: false, isFatigued: false, finished: false,
          rank: h.draw
        };
      }),

      recordCommentary(msg, meta = {}) {
        this.localReplayEvents.push({
          t: Math.round(this.raceClockSec * 100) / 100,
          msg,
          priority: (meta && meta.priority) ?? 2,
          excitement: (meta && meta.excitement) ?? 0.5
        });
      },

      applySnapshot(snap) {
        if (!snap || !Number.isFinite(snap.t) || !Number.isFinite(snap.er) || !Array.isArray(snap.r)) return;
        if ((this.lastSnapEr != null && snap.er < this.lastSnapEr) || (this.hostFinished && snap.ph !== 'finished')) { this.networkStats.staleSnapshots++; return; }
        const now = performance.now();
        if (this.lastSnapEr != null) {
          const gap = Math.max(0, now-this.lastSnapMs);
          this.networkStats.maxGapMs = Math.max(this.networkStats.maxGapMs, gap);
          if (gap > 250) this.networkStats.longGaps++;
        }
        this.lastSnapEr = snap.er;
        this.lastSnapMs = now;
        const sample = {er:snap.er, ph:snap.ph, rows:new Map(snap.r.map(row=>[row[0],row]))};
        const queue = this.positionSnapshots;
        if (queue.length && queue.at(-1).er === sample.er) queue[queue.length-1] = sample;
        else queue.push(sample);
        if(queue.length > SNAP_BUFFER_SIZE) queue.shift();
        if(this.presentationEr == null) this.presentationEr = snap.er;
        const prevPhase = this.phase;
        if (snap.ph === 'finished') {
          this.hostFinished = true;
          const myRunner = this.getPlayerRunner();
          // 若客端畫面上的座騎尚未視覺衝過終點線，先維持 running 讓座騎完整衝過終點再收韁！
          if (myRunner && myRunner.x < this.race.distance - 0.2) {
            if (this.phase === 'countdown') this.phase = 'running';
          } else {
            this.phase = 'finished';
            HKSound.stopRaceAmbience();
          }
        } else {
          this.phase = snap.ph;
        }
        this.countdownTimer = snap.cd;
        this.raceClockSec = snap.t;
        this.elapsedReal = snap.er;
        this.rhythmPhase = snap.rp;
        this.rhythmValue = snap.rv;
        this.isPhotoFinish = Boolean(snap.pf);

        if (prevPhase === 'countdown' && this.phase !== 'countdown') {
          HKSound.playGateBell();
          HKSound.startRaceAmbience(this.race.venue.surface === 'dirt');
        }

        if (snap.ctrls && snap.ctrls[this.localPlayerId]) {
          const c = snap.ctrls[this.localPlayerId];
          this.whipCooldown = c.wc;
          this.whipsUsed = c.wu;
          this.maxWhips = c.mw;
        }

        if (Array.isArray(snap.r)) {
          for (const row of snap.r) {
            const runner = this.runners.find(x => x.horse.number === row[0]);
            if (!runner) continue;
            runner.targetX = row[1]; // authoritative position; never extrapolate this field
            runner.targetLane = row[2];
            runner.speed = row[3];
            runner.targetStride = row[4];
            runner.stamina = row[5];
            runner.maxStamina = row[6] || 100;
            runner.whipBoostTimer = row[7];
            runner.whipAnimTimer = row[8];
            const flags = row[9] || 0;
            runner.isDrafting = Boolean(flags & 1);
            runner.isBoxed = Boolean(flags & 2);
            runner.isFatigued = Boolean(flags & 4);
            runner.finished = Boolean(flags & 8);
            runner.finishTime = Number.isFinite(row[10]) ? row[10] : null;
            runner.laneBlocked = Boolean(flags & 16);
            runner.paceLimited = Boolean(flags & 32);
          }

          if (this.phase !== 'countdown') {
            const frame = {
              t: snap.t, phase: snap.ph,
              runners: snap.r.map(row => ({
                n: row[0], x: row[1], l: row[2], s: row[3], sp: row[4], st: row[5], ms: row[6],
                ft: Number.isFinite(row[10]) ? row[10] : null, wb: row[7], wa: row[8],
                d: (row[9] & 1) ? 1 : 0, b: (row[9] & 2) ? 1 : 0, f: (row[9] & 8) ? 1 : 0,
                lc: (row[9] & 16) ? 1 : 0, pc: (row[9] & 32) ? 1 : 0
              }))
            };
            const last = this.localReplayFrames.at(-1);
            if (!last || frame.t > last.t) this.localReplayFrames.push(frame);
            else if (frame.t === last.t) this.localReplayFrames[this.localReplayFrames.length-1] = frame;
          }
        }
      },

      exportLocalReplayData(results, meta = {}) {
        const vehicleMap = {};
        this.runners.forEach(r => {
          if (r.vehicle === 'moto' || r.vehicle === 'f1') vehicleMap[r.horse.number] = r.vehicle;
        });
        return {
          race: this.race,
          mode: this.mode,
          playerHorseNum: this.playerHorseNum,
          vehicleMap,
          betHorseNums: Array.from(betSet),
          frames: this.localReplayFrames,
          events: this.localReplayEvents,
          winnerTime: results && results[0] ? results[0].finishTime : this.raceClockSec,
          engineVersion: 2, physicsRevision: meta.physicsRevision || PHYSICS_REVISION,
          difficulty: meta.difficulty || 'standard', seed: meta.seed ?? null,
          marginBasis: meta.marginBasis || 'distance-at-winner-crossing', marginReferenceSpeed: meta.marginReferenceSpeed ?? null, replaySource: 'network-snapshots',
          networkStats: {...this.networkStats}
        };
      },

      update(dt) {
        const clamped = Math.min(0.05, Math.max(0, dt));
        this.elapsedReal += clamped;
        this.rhythmPhase += clamped * 4.4;
        this.rhythmValue = (Math.sin(this.rhythmPhase) + 1) * 0.5;
        if (this.whipCooldown > 0) this.whipCooldown = Math.max(0, this.whipCooldown - clamped);

        // 倒數階段於本地平滑遞減，消除跳秒感
        if (this.phase === 'countdown') {
          this.countdownTimer = Math.max(0, this.countdownTimer - clamped);
          return;
        }

        // 速度推算 (Dead-Reckoning)：封包到達空檔間以真實速度持續 60fps 推進馬匹；
        // 若房主尚未完賽但逾 2.5 秒無新影格，才自動平緩停步並請求同步，絕不在玩家衝線前誤煞車！
        const nowPerf = performance.now();
        const sinceSnapMs = nowPerf - (this.lastSnapMs || nowPerf);
        const awaitingFinishCross = Boolean(this.hostFinished || this.finishOutcomePending);
        const isStalled = this.phase !== 'finished' && !awaitingFinishCross && sinceSnapMs > 2500;
        const missingFinishPacket = this.hostFinished && !this.finishOutcomePending && sinceSnapMs > 2500;
        if ((isStalled || missingFinishPacket) && nowPerf - (this.lastStallSyncMs || 0) > 2000) {
          this.lastStallSyncMs = nowPerf;
          requestFinishSync();
          if (isStalled) requestRoomSync();
        }

        const speedMult = this.phase === 'photo_slowmo' ? 0.35 : 1.0;
        const simDt = clamped * 2.45 * speedMult;
        if (this.phase !== 'finished' && !isStalled) this.raceClockSec += simDt;

        // One common delayed presentation clock for the entire field.
        // Host elapsedReal is measured in fixed engine steps, including photo slow motion.
        const queue = this.positionSnapshots, latest = queue.at(-1);
        let a = latest, b = latest, u = 0, extra = 0;
        if (latest) {
          const age = Math.max(0, sinceSnapMs / 1000);
          const rate = latest.ph === 'photo_slowmo' ? 0.35 : 1;
          const desired = latest.er + Math.min(MAX_PREDICT_SEC, age-SNAP_BUFFER_SEC) * rate;
          const target = Math.max(queue[0].er, desired);
          const error = target - this.presentationEr;
          const step = Math.max(0, Math.min(error, clamped * rate * (1 + Math.min(1, Math.max(0,error)*3))));
          this.presentationEr += step;
          const clock = this.presentationEr;
          a = queue[0]; b = queue[0];
          for(let i=1;i<queue.length;i++){
            b=queue[i];
            if(b.er>=clock)break;
            a=b;
          }
          if(clock >= latest.er){a=b=latest;extra=latest.ph==='finished'?0:Math.min(MAX_PREDICT_SEC*rate,clock-latest.er);}
          else u = b.er>a.er ? Math.max(0,Math.min(1,(clock-a.er)/(b.er-a.er))) : 0;
          while(queue.length>2 && queue[1].er < clock)queue.shift();
        }
        const laneBlend = 1-Math.exp(-clamped*9.5);
        const maxPostFinishX = this.race.distance + 48;
        for (const r of this.runners) {
          const ra=a?.rows.get(r.horse.number), rb=b?.rows.get(r.horse.number);
          if (ra && rb) {
            const mix=(i)=>ra[i]+(rb[i]-ra[i])*u;
            const sampleSpeed=Math.max(0,mix(3));
            let desiredX=mix(1)+sampleSpeed*2.45*extra;
            if (!r.finished) desiredX=Math.min(this.race.distance,desiredX);
            // Never teleport or move backwards. If ahead of authority, wait for it to catch up.
            // Limit visual catch-up to twice ordinary movement speed, even after a long stall.
            const forwardLimit=Math.max(12,sampleSpeed*2.45*2)*clamped;
            const correction=desiredX-r.x;
            this.networkStats.maxCorrectionM=Math.max(this.networkStats.maxCorrectionM,Math.abs(correction));
            r.x=Math.min(maxPostFinishX,r.x+Math.max(0,Math.min(forwardLimit,correction)));
            r.stridePhase += sampleSpeed*clamped*1.45;
            let lane=mix(2);
            // Preserve responsive local lateral controls, but reconcile gradually.
            if(r.isPlayer && r.x<this.race.distance && !r.finished && !isStalled && this.input.up!==this.input.down){
              const direction=this.input.down?1:-1;
              const speed=r.vehicle==='f1'?3.60:r.vehicle==='moto'?3.25:2.65;
              lane=Math.max(.15,Math.min(6.15,r.targetLane+direction*speed*.16));
              r.lane+=direction*speed*clamped;
            }
            r.lane=Math.max(.15,Math.min(6.15,r.lane+Math.max(-3.6*clamped,Math.min(3.6*clamped,(lane-r.lane)*laneBlend))));
          }

          if (r.whipBoostTimer > 0) r.whipBoostTimer = Math.max(0, r.whipBoostTimer - clamped);
          if (r.whipAnimTimer > 0) r.whipAnimTimer = Math.max(0, r.whipAnimTimer - clamped);

          if (Math.random() < 0.25 * (r.speed / 16)) {
            this.particles.push({
              x: r.x - 1.2,
              lane: r.lane + (Math.random() - 0.5) * 0.2,
              vx: -r.speed * 0.25,
              vy: -10,
              life: 0.3,
              maxLife: 0.3,
              size: 2.8,
              color: this.race.venue.surface === 'dirt' ? '#b4834b' : '#2d6a3e'
            });
          }
        }
        for (let i = this.particles.length - 1; i >= 0; i--) {
          this.particles[i].life -= clamped;
          this.particles[i].x += this.particles[i].vx * clamped;
          if (this.particles[i].life <= 0) this.particles.splice(i, 1);
        }

        const sorted = this.getSortedRunners();
        sorted.forEach((r, idx) => { r.rank = idx + 1; });
        const leadProg = Math.min(1, sorted[0].x / this.race.distance);
        HKSound.setCrowdIntensity(leadProg);
      },

      getPlayerRunner() {
        return this.runners.find(r => r.isPlayer) || null;
      },
      getSortedRunners() {
        return [...this.runners].sort((a,b) => a.finished && b.finished && Number.isFinite(a.finishTime) && Number.isFinite(b.finishTime) ? a.finishTime-b.finishTime : b.x-a.x);
      },
      getLeader() {
        return this.getSortedRunners()[0];
      },
      setCameraTarget(num) {
        this.cameraTargetNum = num;
      },
      setPlaybackSpeed() {},
      triggerAction() {
        sendGuestAction();
      }
    };

    remoteProxy = proxy;
    return proxy;
  }

  return {
    MAX_PLAYERS,
    setCallbacks,
    isInRoom,
    isHost,
    isGuest,
    getRoom,
    getMyId,
    getRemoteProxy,
    getUnreadyPlayers,
    areAllPlayersReady,
    createRoom,
    joinRoom,
    leaveRoom,
    hostUpdateSettings,
    hostStartRace,
    hostBroadcastFrame,
    hostBroadcastCommentary,
    hostSendFeedback,
    hostFinishRace,
    hostAdvanceRace,
    pickMount,
    pickVehicle,
    setMyReady,
    syncMyBetPicks,
    reportBetPrize,
    sendGuestInput,
    sendGuestAction,
    requestFinishSync,
    requestRoomSync,
    requestMeetingSync,
    createRemoteProxy
  };
})();
