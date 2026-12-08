// Physics 3.0 prototype: pure horse dynamics; no UI, database, rank-dependent speed or controller-specific physical rules.
const HKPhysicsCore = (() => {
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const n=(v,f=1)=>Number.isFinite(v)?v:f;
  const LIMIT=19.7, BODY=1.70, CLEAR=.32, WIDTH=1, MIN_LANE=.15, MAX_LANE=6.15;
  const PACE=Object.freeze({hold:.36,cruise:.52,push:1});
  // Independent pace/energy curves, plus a distinct acceleration and burst response.
  // Shared geometry, aptitude, stamina accounting and physical speed cap below.
  const STYLES=Object.freeze({
    front:Object.freeze({gate:1.13,cruise:1.012,pace:[.982,1.013,1.094],energy:[.47,.59,1.23],accel:1.06,accelWork:.13,speedWork:.90,burst:.88,burstEff:1.02,burstDuration:1.10,fade:.32,fatigueAt:.15,fatigueFloor:.74,burstAt:.12}),
    stalker:Object.freeze({gate:1.06,cruise:1.004,pace:[.993,1.013,1.087],energy:[.39,.59,1.43],accel:1.00,accelWork:.11,speedWork:.86,burst:1.05,burstEff:1.08,burstDuration:1.05,fade:.26,fatigueAt:.16,fatigueFloor:.73,burstAt:.12}),
    midfield:Object.freeze({gate:.98,cruise:1.000,pace:[1.000,1.013,1.086],energy:[.33,.56,1.45],accel:1.02,accelWork:.085,speedWork:.65,burst:1.62,burstEff:1.26,burstDuration:1.32,fade:.20,fatigueAt:.17,fatigueFloor:.72,burstAt:.105}),
    closer:Object.freeze({gate:.99,cruise:1.006,pace:[1.007,1.013,1.091],energy:[.28,.54,2.03],accel:1.01,accelWork:.065,speedWork:.48,burst:2.48,burstEff:1.48,burstDuration:1.02,fade:.42,fatigueAt:.145,fatigueFloor:.72,burstAt:.075})
  });
  const traits=r=>STYLES[r.horse?.style?.id]||STYLES.midfield;
  function profile(h,going,form,race={}){
    const p=h.paddock||{},s=STYLES[h.style?.id]||STYLES.midfield;
    // Surface fit already contains the local surface preference. Overseas fit is separate.
    const surface=h.isOverseas&&h.preferredSurface? (h.preferredSurface===race.venue?.surface?1.011:.978):n(h.surfaceFit);
    const fit=clamp(surface*n(h.goingFit)*HKData.courseFit(h,race.venue)*(h.isOverseas?n(h.overseasFit):1),.86,1.10);
    const speed=16.45+0.012*(h.stats.speed-75)+.005*(h.jockey.skill-90)-.013*(h.weight-122);
    const speedFactor=clamp(n(going.speedMod)*(1+.60*(n(p.speedMult)-1))*(1+.40*(fit-1))*(1+.60*(form-1)),.88,1.13);
    // Going affects common capacity once; individual adaptation and distance affect demand, not another capacity multiplier.
    const condition=clamp(n(going.staminaMod)*(1+.75*(n(p.stamMult)-1))*(h.isOverseas?1+.40*(n(h.overseasStamMult)-1):1),.82,1.18);
    const stamEff=clamp(1+.95*(1-fit),.90,1.15)*HKData.distanceFit(h,race.distance||1200);
    return {maxSpeed:clamp(speed*speedFactor*s.cruise,13,18.4),maxStamina:clamp((100+.65*(h.stats.stamina-75))*condition*(1-.002*(h.weight-122)),65,145),stamEff,energyStress:clamp(1-condition,0,.18),accelPower:clamp((.85+.016*(h.stats.accel-60))*(1+.5*(fit-1)),.50,1.60),environment:{bias:HKData.raceEnvironment(race.environment).bias}};
  }
  function manual(input){return input.hold?PACE.hold:input.urge?PACE.push:PACE.cruise;}
  function gateSpeed(r,quality){
    const rating=r.horse.stats.gate,skill=r.horse.jockey.gateSkill;
    const base=3.7+.065*(rating-75)+.014*(skill-88);
    return clamp(base*traits(r).gate*({perfect:1.22,good:1,slow:.62,early:.48}[quality]||.62),1.2,6.8);
  }
  // One seeded gate draw, with outcome and reaction interval derived from the same sample.
  // Horse gate rating is primary; jockey gate skill is secondary. Draw does not enter.
  function aiGateEvent(r,roll){
    const rating=.70*r.horse.stats.gate+.30*r.horse.jockey.gateSkill;
    const delta=rating-80,u=clamp(roll,0,1-1e-12);
    const early=clamp(.045-.001*delta,.012,.085);
    const slow=clamp(.15-.004*delta,.045,.28);
    const perfect=clamp(.43+.012*delta,.20,.70);
    if(u<early)return {quality:'early',reaction:0};
    if(u<early+perfect)return {quality:'perfect',reaction:.035+.195*(u-early)/perfect};
    if(u<1-slow)return {quality:'good',reaction:.25+.34*(u-early-perfect)/(1-slow-early-perfect)};
    return {quality:'slow',reaction:.60};
  }
  // Equal longitudinal positions are not ordered by gate or horse number.
  // Rank zero is the unstarted state; exact ties share a competition rank.
  function rankRunners(sorted){
    let rank=0,previous=null;
    sorted.forEach((r,i)=>{
      if(!r.finished&&r.x<=0&&!sorted[0].finished&&sorted[0].x<=0){r.rank=0;return;}
      const tie=previous&&(r.finished&&previous.finished?Number.isFinite(r.finishTime)&&r.finishTime===previous.finishTime:!r.finished&&!previous.finished&&r.x===previous.x);
      if(!tie)rank=i+1;
      r.rank=rank;previous=r;
    });
  }
  // Three command knots per style. Interpolate for API compatibility; human and AI still choose discrete commands.
  function curve(u,points){
    const x=clamp(u,0,1);
    if(x<=PACE.hold)return points[0];
    if(x<=PACE.cruise)return points[0]+(points[1]-points[0])*(x-PACE.hold)/(PACE.cruise-PACE.hold);
    return points[1]+(points[2]-points[1])*(x-PACE.cruise)/(1-PACE.cruise);
  }
  function ratio(r,u){
    const s=traits(r),base=curve(u,s.pace);
    return base+(base>s.pace[1]?(base-s.pace[1])*.004*(r.horse.stats.speed-75):0);
  }
  function cost(r,u){return curve(u,traits(r).energy);}
  function fatigueThreshold(r){return clamp(traits(r).fatigueAt-.00065*(r.horse.stats.stamina-75),.10,.21);}
  function fatigue(r,e){const s=traits(r);return s.fatigueFloor+(1-s.fatigueFloor)*Math.sqrt(clamp(e/fatigueThreshold(r),0,1));}
  // Single-tap envelope: closer peak is stronger and fades faster; midfield sustains.
  function burstResponse(r){
    if(!(r.whipBoostTimer>0))return 0;
    const s=traits(r),fraction=clamp(r.whipBoostTimer/Math.max(.001,r.whipDuration||r.whipBoostTimer),0,1);
    return Math.max(0,r.whipPower-1)*(1-s.fade*(1-fraction)*(1-fraction));
  }
  function laneFactors(r,lane=r.lane){
    const e=r.environment||{},line=clamp((lane-3.15)/3,-1,1),quality=n(e.bias,0)*line;
    return {speed:1+.018*quality,cost:1-.075*quality};
  }
  // The old cap remains the ordinary target ceiling. Wheel-whip headroom depends
  // on individual speed and acceleration ratings, never race rank or running style.
  function wheelSpeedLimit(r){
    return LIMIT+clamp(.20+.025*(r.horse.stats.speed-65)+.020*(r.horse.stats.accel-65),.15,1.45);
  }
  function target(r,u,boost=0,lane=r.lane,wheel=r.whipWheel===true){
    const s=traits(r),e=clamp(r.stamina/r.maxStamina,0,1);
    const accel=clamp(.75+.010*(r.horse.stats.accel-50),.65,1.24);
    // At low but positive energy a paid burst can still work; zero energy means zero burst.
    const reserve=Math.sqrt(clamp(e/s.burstAt,0,1));
    const raw=r.maxSpeed*(ratio(r,u)*fatigue(r,e)+boost*s.burst*accel*reserve)*laneFactors(r,lane).speed;
    if(!wheel||!(boost>0)||raw<=LIMIT)return Math.min(LIMIT,raw);
    const headroom=wheelSpeedLimit(r)-LIMIT;
    return LIMIT+headroom*(1-Math.exp(-(raw-LIMIT)/headroom));
  }
  function stride(r,u,boost,dist,traffic,simDt){
    const s=traits(r),draft=traffic.drafting?.70:1,old=r.speed;
    const scale=100*r.maxSpeed/Math.max(1,dist)*r.stamEff*laneFactors(r).cost;
    // Running work and high-speed maintenance are separate from acceleration work and the paid whip.
    const extra=Math.max(0,old/r.maxSpeed-ratio(r,u));
    const runWork=(cost(r,u)+s.speedWork*extra)*scale*draft*simDt;
    r.stamina=Math.max(0,r.stamina-runWork);
    const e=r.stamina/r.maxStamina;
    r.isFatigued=e<fatigueThreshold(r);
    const desired=target(r,u,boost);
    const safe=traffic.aheadGap<7?Math.max(0,traffic.aheadSpeed+Math.max(0,traffic.aheadGap-BODY)*1.4):Infinity;
    const wanted=Math.min(desired,safe,r.gateWaiting?r.gateWaitingSpeed:Infinity);
    r.isBoxed=wanted<desired-.15;
    const acceleration=3*r.accelPower*s.accel*(1+Math.max(0,boost)*4*s.burst)*(.78+.22*Math.sqrt(clamp(e/fatigueThreshold(r),0,1)));
    const speed=clamp(old+clamp(wanted-old,-5.5*simDt,acceleration*simDt),0,wheelSpeedLimit(r));
    const work=s.accelWork*Math.max(0,speed-old)*r.stamEff;
    r.stamina=Math.max(0,r.stamina-work);
    return speed;
  }
  function traffic(r,snap,runners){
    let aheadGap=999,aheadSpeed=999,drafting=false;
    const self=snap.get(r);
    for(const other of runners){
      const o=snap.get(other);
      if(other===r||o.finished||other.vehicle!=='horse')continue;
      const dx=o.x-self.x,dl=Math.abs(o.lane-r.lane);
      if(dx>=0&&dl<CLEAR+.06&&dx<aheadGap){aheadGap=dx;aheadSpeed=o.speed;}
      if(dx>BODY&&dx<10.5&&dl<.65)drafting=true;
    }
    return {aheadGap,aheadSpeed,drafting,boxed:aheadGap<BODY+.65,blockerSpeed:aheadSpeed};
  }
  function laneSafe(r,lane,snap,runners,resolved=new Set()){
    const self=snap.get(r),lo=Math.min(self.lane,lane),hi=Math.max(self.lane,lane);
    for(const other of runners){
      if(other===r||other.vehicle!=='horse')continue;
      const o=snap.get(other);if(o.finished)continue;
      const ol=resolved.has(other)?other.lane:o.lane;
      const gap=Math.abs(o.x-self.x);
      const swept=Math.max(lo-ol,ol-hi,0);
      if(gap<BODY+.35&&swept<CLEAR&&swept<Math.abs(ol-self.lane)-.001)return false;
    }
    return true;
  }
  // Rider policy only: seek usable cover during the settling phase, clear running when attacking.
  function planLane(r,snap,runners,desired,bend,seekCover=false,attack=false){
    const self=snap.get(r);let best=r.lane,bestScore=-Infinity;
    const offsets=[0,-.42,.42,-.84,.84,-1.26,1.26,-1.68,1.68];
    if(seekCover)for(const other of runners){
      const o=snap.get(other),gap=o.x-self.x;
      if(other!==r&&!o.finished&&other.vehicle==='horse'&&gap>3&&gap<22&&Math.abs(o.lane-r.lane)<=2.1)offsets.push(o.lane-r.lane);
    }
    for(const off of offsets){
      const lane=clamp(r.lane+off,MIN_LANE,MAX_LANE);
      if(!laneSafe(r,lane,snap,runners))continue;
      let score=-Math.abs(lane-r.lane)*(attack?1.7:2.6)-(bend?lane*.55:0)+250*(laneFactors(r,lane).speed-laneFactors(r).speed),cover=0;
      // A settling horse needs a real advantage before abandoning its current line.
      if(!attack&&Math.abs(lane-r.lane)>.06)score-=2.1;
      for(const other of runners){
        if(other===r||other.vehicle!=='horse')continue;
        const o=snap.get(other);if(o.finished)continue;
        const dl=Math.abs(o.lane-lane),gap=o.x-self.x;
        if(gap>=0&&gap<25&&dl<CLEAR+.10){
          const projected=gap+(o.speed-desired)*1.4;
          // Maintain safe clearance. A useful pacemaker is not an obstacle to be passed automatically.
          score-=seekCover?Math.max(0,3.5-projected)*2.6:Math.max(0,7-projected)*2+Math.max(0,16-projected)*.25;
          if(seekCover&&o.speed<desired-1.2)score-=Math.max(0,9-projected)*1.3;
        }else if(gap<0&&gap>-8&&dl<CLEAR+.10&&Math.abs(lane-r.lane)>.06){
          // Avoid cutting across a closing horse, not move away just because one follows us.
          score-=Math.max(0,3+gap+(o.speed-self.speed)*.65);
        }
        if(seekCover&&gap>BODY+1&&gap<22&&dl<.50&&o.speed>=desired-1.25){
          const projected=gap+(o.speed-desired)*.9;
          cover=Math.max(cover,8.5*Math.max(0,1-Math.abs(projected-6.5)/15));
        }
      }
      score+=cover;
      if(score>bestScore){bestScore=score;best=lane;}
    }
    return best;
  }
  function travel(r,prior,simDt,curveRatio,resolved,snap){
    const lateral=Math.abs(r.lane-prior.lane)*WIDTH;
    const length=(prior.speed+r.speed)*.5*simDt;
    let nextX=prior.x+Math.sqrt(Math.max(0,length*length-lateral*lateral))*curveRatio;
    for(const other of resolved){
      if(other.finished||other.vehicle!=='horse'||Math.abs(other.lane-r.lane)>=CLEAR||snap.get(other).x<prior.x)continue;
      const cap=Math.max(prior.x,other.x-BODY);
      if(nextX>cap){nextX=cap;r.speed=Math.min(r.speed,(nextX-prior.x)/simDt/curveRatio);r.isBoxed=true;}
    }
    return {nextX,lateral};
  }
  // AI chooses only the same three rider commands as the player.
  const TACTICS=Object.freeze({
    front:{opening:.11,kick:.20,settleGap:2,cover:false},
    stalker:{opening:.065,kick:.25,settleGap:7,cover:true},
    midfield:{opening:.025,kick:.34,settleGap:10,cover:true},
    closer:{opening:0,kick:.24,settleGap:14,cover:true}
  });
  function tactic(r){return TACTICS[r.horse.style.id]||TACTICS.midfield;}
  function packContext(r,snap,runners){
    const self=snap.get(r);let lead=self.x,aheadGap=Infinity,behindGap=Infinity,aheadSpeed=0,coverGap=Infinity,coverSpeed=0;
    const front=[];
    for(const other of runners){
      if(other.vehicle!=='horse')continue;
      const o=snap.get(other);if(o.finished)continue;
      front.push(o);
      if(other===r)continue;
      const dx=o.x-self.x;lead=Math.max(lead,o.x);
      if(dx>0&&dx<aheadGap){aheadGap=dx;aheadSpeed=o.speed;}
      if(dx<0)behindGap=Math.min(behindGap,-dx);
      if(dx>BODY&&Math.abs(o.lane-self.lane)<.65&&dx<coverGap){coverGap=dx;coverSpeed=o.speed;}
    }
    front.sort((a,b)=>b.x-a.x);
    const ref=front[Math.min(2,front.length-1)]||self;
    return {leadGap:lead-self.x,groupGap:Math.max(0,ref.x-self.x),groupSpeed:ref.speed,aheadGap,aheadSpeed,behindGap,coverGap,coverSpeed};
  }
  function aiCost(r,u,dist,metres,draft=1){
    const pace=Math.max(.85,ratio(r,u));
    return cost(r,u)*100/Math.max(1,dist)*metres*r.stamEff*laneFactors(r).cost*draft/pace*1.035;
  }
  // A rider may trade some late reserve for a reachable position. No changes to the horse's physical limits.
  function aiReserve(r,remaining,dist){
    return r.maxStamina*(fatigueThreshold(r)*.82+.025*clamp(remaining/(dist*.35),0,1));
  }
  function aiAttack(r,dist,pack){
    const t=tactic(r),remaining=dist-r.x,p=r.x/dist;
    if(p>=1-t.kick)return true;
    if(p<.54||!pack)return false;
    const gap=Math.max(0,pack.groupGap-t.settleGap*.4);
    const gain=Math.max(.3,target(r,PACE.push,.045)-Math.max(1,pack.groupSpeed||r.speed));
    return gap/gain>Math.max(0,(remaining-dist*t.kick)/Math.max(12,r.speed))&&gap>8;
  }
  function aiPace(r,dist,traffic,pack={}){
    const t=tactic(r),remaining=Math.max(0,dist-r.x),p=r.x/dist;
    const attack=aiAttack(r,dist,pack),draft=t.cover&&traffic.drafting&&!attack?.80:1;
    const reserve=aiReserve(r,remaining,dist);
    const cruiseCost=aiCost(r,PACE.cruise,dist,remaining,draft);
    const holdCost=aiCost(r,PACE.hold,dist,remaining,draft);
    const kickLen=Math.min(remaining,dist*t.kick);
    const premium=aiCost(r,PACE.push,dist,kickLen)-aiCost(r,PACE.cruise,dist,kickLen);
    const pulse=Math.min(remaining,Math.max(8,r.speed)*.95);
    const pulseExtra=aiCost(r,PACE.push,dist,pulse)-aiCost(r,PACE.cruise,dist,pulse);
    const detached=pack.groupGap>t.settleGap*.55+4||pack.aheadGap>10&&pack.aheadGap<Infinity;
    const whipFund=Math.min(7,remaining/65)*(t.cover?1:.55);
    if(attack){
      // Preserve enough energy to keep moving; prefer speed now if the remaining gap warrants it.
      if(r.stamina>reserve+cruiseCost+pulseExtra+whipFund)return PACE.push;
      if(r.stamina>reserve+holdCost+pulseExtra+whipFund&&detached&&remaining>100)return PACE.push;
      return r.stamina>reserve+holdCost+.5?PACE.cruise:PACE.hold;
    }
    const contactBudget=reserve+holdCost+pulseExtra+premium*.28+whipFund;
    const normalBudget=reserve+cruiseCost+pulseExtra+premium*.40+whipFund;
    if(!traffic.boxed&&((detached&&r.stamina>contactBudget)||((p<t.opening||!t.cover&&pack.leadGap>3)&&r.stamina>normalBudget)))return PACE.push;
    if(pack.leadGap<1&&pack.behindGap>5&&p>t.opening)return PACE.hold;
    if(t.cover&&pack.leadGap<t.settleGap*.6&&pack.behindGap>3&&p>.08)return PACE.hold;
    if(t.cover&&pack.coverGap>BODY+1&&pack.coverGap<6&&pack.coverSpeed<target(r,PACE.cruise)-.25&&!detached)return PACE.hold;
    if(!detached&&r.stamina<reserve+cruiseCost+premium*.18)return PACE.hold;
    return PACE.cruise;
  }
  function whipSpec(grade,wheel){
    if(wheel)return {cost:.65,power:1.060,duration:.70,cooldown:.40};
    if(grade==='perfect')return {cost:2.2,power:1.065,duration:1.35,cooldown:.55};
    if(grade==='good')return {cost:2.9,power:1.040,duration:.92,cooldown:.55};
    return {cost:3.6,power:1.025,duration:.55,cooldown:.55};
  }
  function whip(r,grade,wheel){
    const base=whipSpec(grade,wheel),s=traits(r);
    const spec={...base,duration:base.duration*s.burstDuration};
    const actualCost=spec.cost/s.burstEff;
    if((!wheel&&r.whipBoostTimer>.08)||r.stamina<actualCost)return null;
    r.stamina-=actualCost;
    // Refresh a single boost, never add powers or durations. A wheel tap replaces the previous boost with the wheel spec.
    r.whipPower=spec.power;r.whipBoostTimer=spec.duration;r.whipDuration=spec.duration;r.whipWheel=wheel;r.whipAnimTimer=wheel?.24:.35;
    return spec;
  }
  return Object.freeze({PACE,STYLES,profile,manual,gateSpeed,aiGateEvent,rankRunners,wheelSpeedLimit,target,cost,laneFactors,stride,burstResponse,fatigueThreshold,traffic,laneSafe,planLane,travel,aiPace,aiCost,aiReserve,aiAttack,tactic,packContext,whip,whipSpec});
})();

// ============================================================
// 香江駿馬 - 實時賽事物理與 AI / 騎師操控引擎 (engine.js)
// ============================================================

const HKRaceEngine = (() => {
  const NUM_LANES = 7; // 0 = 最內欄 (慳位), 6 = 最外疊
  const TIME_SCALE = 2.45; // 模擬倍速 (讓 1200m 約 29 秒完成，節奏緊湊刺激)
  const HORSE_LENGTH_M = 2.45; // 1 個馬位約 2.45 米
  const BODY_LENGTH_M = 1.70; // forgiving collision core; margins still use 2.45m
  const LANE_CLEARANCE = 0.32; // renderer lane units; gate spacing is at least 0.50
  const MAX_REPLAY_INPUT_EVENTS = 12000;
  const LANE_WIDTH_M = 1.0; // approximate physical lane width, not a surveyed track
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const FIXED_DT = 1 / 60; // 固定 60Hz 物理步長，確保多裝置以相同種子運算 100% 結果完全一致！

  // 高品質 32-bit 確定性偽隨機數生成器 (Mulberry32)
  function createSeededRng(seed) {
    let a = (seed >>> 0) || 1337;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  class RaceEngine {
    constructor(race, options = {}) {
      this.race = race;
      this.mode = options.mode || 'betting'; // 'jockey' | 'betting'
      this.seed = typeof options.seed === 'number' ? (options.seed >>> 0) : Math.floor(Math.random() * 0x7fffffff);
      this._rng = createSeededRng(this.seed);
      this._stepAccum = 0;
      this._clockSyncMult = 1.0; // 聯機確定性同步微調倍速 (0.92 ~ 1.08)
      this.localPlayerId = options.localPlayerId || 'local';
      this.playerHorseNum = options.playerHorseNum || null;
      this.betHorseNums = new Set(options.betHorseNums || []);
      // 聯機公眾下注模式全員投注名單 [{ name, horseNums }]，供廣東話旁述公平點名所有玩家心水馬！
      this.roomBettors = Array.isArray(options.roomBettors) ? options.roomBettors : [];
      this.onCommentary = options.onCommentary || (() => {});
      this.onFinish = options.onFinish || (() => {});
      this.onGateEvent = options.onGateEvent || (() => {});
      this.onWhipFeedback = options.onWhipFeedback || (() => {});
      this.onRemoteFeedback = options.onRemoteFeedback || (() => {});

      // 多人聯機騎師控制器表 (單人模式時自動建立 local 單一控制器，支援搞怪載具 horse | moto | f1 及外隊策騎模式 invited | buyout)
      const defaultVehicle = (options.vehicleType === 'moto' || options.vehicleType === 'f1') ? options.vehicleType : 'horse';
      const defaultOverseasMode = options.overseasMode || null;
      const humanList = Array.isArray(options.humanPlayers) && options.humanPlayers.length > 0
        ? options.humanPlayers.map(hp => ({
            ...hp,
            vehicle: (hp.vehicle === 'moto' || hp.vehicle === 'f1') ? hp.vehicle : 'horse',
            overseasMode: hp.overseasMode || null
          }))
        : (this.mode === 'jockey' && this.playerHorseNum
          ? [{ id: this.localPlayerId, name: '你', horseNum: this.playerHorseNum, vehicle: defaultVehicle, overseasMode: defaultOverseasMode }]
          : []);
      this.humanPlayers = humanList;
      this.difficulty = this.mode === 'jockey' ? 'standard' : 'not-applicable';
      this.controllers = {};
      humanList.forEach(hp => {
        this.controllers[hp.id] = {
          id: hp.id,
          name: hp.name || '騎師',
          horseNum: hp.horseNum,
          vehicle: hp.vehicle || 'horse',
          overseasMode: hp.overseasMode || null,
          input: { up: false, down: false, hold: false, urge: false },
          whipCooldown: 0,
          whipsUsed: 0,
          maxWhips: 12,
          gatePressed: false,
          gateQuality: null,
          stats: {
            gateGrade: '普通',
            perfectWhips: 0,
            totalWhips: 0,
            draftSeconds: 0,
            boxedSeconds: 0,
            innerRailSeconds: 0
          }
        };
      });
      if (!this.playerHorseNum && this.controllers[this.localPlayerId]) {
        this.playerHorseNum = this.controllers[this.localPlayerId].horseNum;
      }

      this.phase = 'countdown'; // countdown | gate_window | running | photo_slowmo | finished
      this.countdownTimer = 3.0;
      this.lastCountdownSec = 4;
      this.gateOpenTime = 0;
      this.gateWindowDuration = 0.60;

      this.elapsedReal = 0;      // 真實經過秒數
      this.raceClockSec = 0;     // 模擬賽事顯示秒數 (真實馬賽時間感)
      this.playbackSpeed = 1.0;  // 觀賽倍速 (僅限公眾下注模式)
      this.cameraTargetNum = this.playerHorseNum; // 鏡頭跟隨馬匹 (null = 領先馬)

      // 本機玩家輸入與節奏相容參考
      const localCtrl = this.controllers[this.localPlayerId];
      this.input = localCtrl ? localCtrl.input : { up: false, down: false, hold: false, urge: false };
      this.rhythmPhase = 0;
      this.rhythmValue = 0.5;
      this.whipCooldown = 0;
      this.whipsUsed = 0;
      this.maxWhips = 12;
      this.jockeyStats = localCtrl ? localCtrl.stats : {
        gateGrade: '普通', perfectWhips: 0, totalWhips: 0, draftSeconds: 0, boxedSeconds: 0, innerRailSeconds: 0
      };

      // 評述進度標記
      this.milestones = {
        early: false,
        halfway: false,
        bend: false,
        straight: false,
        final200: false,
        photo: false,
        boxedWarnTimer: 0
      };

      this.isPhotoFinish = false;
      this.photoSnapshotTaken = false;
      this.finishOrder = [];
      this.particles = [];

      // 賽事重播關鍵影格錄製 (約 12.5 fps 採樣，重播時 60fps 線性插值)
      this.replayFrames = [];
      this.replayEvents = [];
      this.replayInputs = [];
      this.replayInputsDropped = 0;
      this._lastInputMasks = new Map();
      this._replaySampleAccum = 0;

      this._initRunners();
    }

    _rand(min, max) {
      return this._rng() * (max - min) + min;
    }

    // 供聯機客端依房主時間軸作極微細速度對齊，全程流暢無跳格 (支援倒數階段被分頁節流時自動開閘追上!)
    syncRemoteClock(hostRaceClockSec) {
      if (this.phase === 'finished') return;
      if (this.phase === 'countdown') {
        if (hostRaceClockSec > 0.35) {
          this.countdownTimer = 0;
          this._openGates();
        } else {
          return;
        }
      }
      const diff = hostRaceClockSec - this.raceClockSec;
      if (diff > 2.0) {
        // 若客端分頁曾休眠落後超過 2 秒，快速補算固定步長追上進度
        let guard = 360;
        while (this.raceClockSec < hostRaceClockSec - 0.15 && this.phase !== 'finished' && guard-- > 0) {
          this._stepFixed(FIXED_DT);
        }
        this._clockSyncMult = 1.0;
      } else if (Math.abs(diff) > 0.2) {
        this._clockSyncMult = Math.max(0.92, Math.min(1.08, 1 + diff * 0.12));
      } else {
        this._clockSyncMult = 1.0;
      }
    }

    _emitCommentary(rawMsg, meta = {}) {
      const localMsg = (typeof HKCommentary !== 'undefined' && typeof HKCommentary.resolveForViewer === 'function')
        ? HKCommentary.resolveForViewer(rawMsg, this.localPlayerId)
        : rawMsg;
      if (this.replayEvents) {
        this.replayEvents.push({
          t: Math.round(this.raceClockSec * 100) / 100,
          msg: localMsg,
          priority: meta.priority ?? 2,
          excitement: meta.excitement ?? 0.5
        });
      }
      this.onCommentary(localMsg, { ...meta, rawMsg });
    }

    _recordInput(n, kind, detail = {}) {
      if (this.replayInputs.length >= MAX_REPLAY_INPUT_EVENTS) {
        this.replayInputsDropped++;
        return;
      }
      this.replayInputs.push({t: this.raceClockSec, n, kind, ...detail});
    }

    // Record applied control changes, not browser key events or personal identifiers.
    _recordControlChanges() {
      for (const ctrl of Object.values(this.controllers)) {
        const i = ctrl.input;
        const mask = (i.up ? 1 : 0) | (i.down ? 2 : 0) | (i.hold ? 4 : 0) | (i.urge ? 8 : 0);
        if (this._lastInputMasks.get(ctrl.horseNum) !== mask) {
          this._lastInputMasks.set(ctrl.horseNum, mask);
          this._recordInput(ctrl.horseNum, 'control', {mask});
        }
      }
    }

    _recordReplayFrame(force = false) {
      if (!force && this._replaySampleAccum < 0.10) return;
      this._replaySampleAccum = 0;
      const frame = {
        t: this.raceClockSec,
        phase: this.phase,
        runners: this.runners.map(r => ({
          n: r.horse.number,
          x: r.x,
          l: r.lane,
          s: r.speed,
          sp: r.stridePhase,
          st: r.stamina,
          ms: r.maxStamina,
          ft: r.finishTime,
          wb: r.whipBoostTimer,
          wa: r.whipAnimTimer,
          d: r.isDrafting ? 1 : 0,
          b: r.isBoxed ? 1 : 0,
          lc: r.laneBlocked ? 1 : 0,
          pc: r.paceLimited ? 1 : 0,
          f: r.finished ? 1 : 0
        }))
      };
      const last = this.replayFrames[this.replayFrames.length - 1];
      if (last && last.t === frame.t) this.replayFrames[this.replayFrames.length - 1] = frame;
      else this.replayFrames.push(frame);
    }

    _initRunners() {
      const dist = this.race.distance;
      const going = this.race.going;
      const numHorses = this.race.horses.length;

      this.runners = this.race.horses.map((horse) => {
        const humanMatch = this.mode === 'jockey'
          ? this.humanPlayers.find(hp => hp.horseNum === horse.number)
          : null;
        const isPlayer = Boolean(humanMatch && humanMatch.id === this.localPlayerId);
        const vehicle = (humanMatch && (humanMatch.vehicle === 'moto' || humanMatch.vehicle === 'f1'))
          ? humanMatch.vehicle
          : 'horse';
        // 檔位對應初始跑道 (內檔靠 0 欄，外檔靠外疊)
        const startLane = ((horse.draw - 1) / Math.max(1, numHorses - 1)) * (NUM_LANES - 1.4) + 0.2;

        let maxSpeed=16.45,maxStamina=100,stamEff=1,accelPower=1,energyStress=0,environment={bias:HKData.raceEnvironment(this.race.environment).bias};
        // 臨場正常浮動 (±2%) + 11% 真實爆冷火花 (讓大熱與大勇馬表現可靠，同時保留真實賽馬爆冷魅力！)
        const upsetSpark = this._rng() < 0.11 ? (this._rng() < 0.60 ? 0.016 : -0.012) : 0.0;
        let raceDayForm = this._rand(0.988, 1.012) + upsetSpark;

        // Standard horses use only the new core. Legacy profile remains confined to entertainment vehicles.
        if(vehicle==='horse'){
          const p=HKPhysicsCore.profile(horse,going,raceDayForm,this.race);
          maxSpeed=p.maxSpeed;maxStamina=p.maxStamina;stamEff=p.stamEff;accelPower=p.accelPower;energyStress=p.energyStress;raceDayForm=1;
        }

        // 搞怪娛樂模式載具物理覆寫 (電單車 ~92-125 km/h、F1 跑車 ~125-180 km/h，純娛樂不設任何獎金！)
        if (vehicle === 'moto') {
          maxSpeed = 25.4;
          maxStamina = 180;
          stamEff = 0.72;
          accelPower = 2.6;
          raceDayForm = 1.0;
        } else if (vehicle === 'f1') {
          maxSpeed = 33.8;
          maxStamina = 240;
          stamEff = 0.60;
          accelPower = 3.8;
          raceDayForm = 1.0;
        }

        return {
          horse,
          isPlayer,
          vehicle,
          humanPlayerId: humanMatch ? humanMatch.id : null,
          humanPlayerName: humanMatch ? humanMatch.name : null,
          isBacked: this.betHorseNums.has(horse.number),
          x: 0,                     // 已跑距離 (米)
          lane: startLane,          // 當前跑道線 (0 = 內欄, 6 = 外疊)
          targetLane: startLane,
          speed: 0,                 // 當前速度 (m/s)
          maxSpeed: maxSpeed * raceDayForm,
          stamina: maxStamina,
          maxStamina,
          stamEff,
          environment,
          energyStress: vehicle === 'horse' ? energyStress : 0,
          accelPower,
          stridePhase: this._rng() * Math.PI * 2,
          whipBoostTimer: 0,
          whipAnimTimer: 0,
          whipPower: 0,
          isDrafting: false,
          isBoxed: false,
          laneBlocked: false,
          paceLimited: false,
          assistLaneTimer: 0,
          isFatigued: false,
          finished: false,
          finishTime: null,
          finishSpeed: null,
          distanceTravelled: 0,
          rank: 0, // not ranked before any horse has moved
          // AI 決策計時器 (使用確定性種子 RNG)
          aiRng: createSeededRng((this.seed ^ Math.imul(horse.number, 0x9e3779b9)) >>> 0),
          aiLaneTimer: this._rand(0.6, 1.6),
          aiPaceTimer:0, aiEffort:HKPhysicsCore.PACE.cruise,
          aiWhipTimer: this._rand(1.0, 2.2),
          aiWhipsUsed: 0,
          aiTargetEffort: horse.style.earlyTarget,
          // 決定這匹馬在最後衝刺區何時發力 (按途程 30% 比例縮放，確保 1000m–2400m 中置／後上充裕空間加速！)
          aiKickDist: Math.round(Math.max(270, Math.min(680, dist * 0.30)) * (
            horse.style.id === 'closer' ? this._rand(0.98, 1.12)
            : horse.style.id === 'midfield' ? this._rand(0.95, 1.07)
            : this._rand(0.88, 0.98)
          ))
        };
      });
    }

    // 設定遠端聯機玩家操控輸入
    setRemoteInput(playerId, inputObj) {
      const ctrl = this.controllers[playerId];
      if (!ctrl || !inputObj) return;
      ctrl.input.up = Boolean(inputObj.up);
      ctrl.input.down = Boolean(inputObj.down);
      ctrl.input.hold = Boolean(inputObj.hold);
      ctrl.input.urge = Boolean(inputObj.urge);
    }

    // 輸出精簡即時賽事快照 (供房主以 ~18Hz 廣播給所有聯機成員)
    exportLiveSnapshot() {
      const ctrls = {};
      Object.keys(this.controllers).forEach(pid => {
        const c = this.controllers[pid];
        ctrls[pid] = { wc: c.whipCooldown, wu: c.whipsUsed, mw: c.maxWhips };
      });
      return {
        ph: this.phase,
        cd: Math.round(this.countdownTimer * 100) / 100,
        t: Math.round(this.raceClockSec * 100) / 100,
        er: Math.round(this.elapsedReal * 100) / 100,
        rp: Math.round(this.rhythmPhase * 100) / 100,
        rv: Math.round(this.rhythmValue * 1000) / 1000,
        pf: this.isPhotoFinish ? 1 : 0,
        ctrls,
        r: this.runners.map(r => [
          r.horse.number,
          Math.round(r.x * 100) / 100,
          Math.round(r.lane * 100) / 100,
          Math.round(r.speed * 100) / 100,
          Math.round(r.stridePhase * 100) / 100,
          Math.round(r.stamina * 10) / 10,
          Math.round(r.maxStamina * 10) / 10,
          Math.round(r.whipBoostTimer * 100) / 100,
          Math.round(r.whipAnimTimer * 100) / 100,
          (r.isDrafting ? 1 : 0) | (r.isBoxed ? 2 : 0) | (r.isFatigued ? 4 : 0) | (r.finished ? 8 : 0) | (r.laneBlocked ? 16 : 0) | (r.paceLimited ? 32 : 0),
          r.finishTime
        ])
      };
    }

    // 玩家輸入：出閘 / 打鞭 (支援單人或聯機多位騎師 playerId)
    triggerAction(playerId = this.localPlayerId) {
      if (this.mode !== 'jockey') return null;
      const ctrl = this.controllers[playerId];
      if (!ctrl) return null;
      const runner = this.runners.find(r => r.humanPlayerId === playerId);
      if (!runner || runner.finished) return null;
      const isLocal = playerId === this.localPlayerId;
      // Log attempts separately from outcomes, including cooldown-rejected taps.
      this._recordInput(runner.horse.number, 'action', {phase: this.phase});

      const emitFeedback = (category, ev) => {
        this._recordInput(runner.horse.number, 'feedback', {category, type: ev.type});
        if (isLocal) {
          if (category === 'gate') this.onGateEvent(ev);
          else this.onWhipFeedback(ev);
        } else {
          this.onRemoteFeedback(playerId, category, ev);
        }
        return { category, ...ev };
      };

      // 1. 倒數搶閘 (太早按)
      if (this.phase === 'countdown') {
        if (this.countdownTimer < 0.7 && !ctrl.gatePressed) {
          ctrl.gatePressed = true;
          ctrl.gateQuality = 'early';
          ctrl.stats.gateGrade = '搶閘受阻';
          if (isLocal) HKSound.playClick();
          return emitFeedback('gate', { type: 'early', text: '⚠️ 過早搶閘！出閘微受阻' });
        }
        return null;
      }

      // 2. 開閘瞬間反應視窗
      if (this.phase === 'gate_window' && !ctrl.gatePressed) {
        ctrl.gatePressed = true;
        const reaction = this.elapsedReal - this.gateOpenTime;
        const isMoto = runner.vehicle === 'moto';
        const isF1 = runner.vehicle === 'f1';
        if(!isMoto&&!isF1)runner.gateReleaseAt=this.elapsedReal;
        if (isMoto || isF1) {
          ctrl.gateQuality = 'perfect';
          ctrl.stats.gateGrade = isF1 ? 'F1 彈射起步 (S)' : '重機彈離合 (S)';
          runner.speed = Math.max(runner.speed, isF1 ? 21.0 : 15.5);
          runner.whipBoostTimer = 1.15;
          runner.whipPower = isF1 ? 1.24 : 1.18;
          if (isLocal && typeof HKSound.playEngineRev === 'function') HKSound.playEngineRev(runner.vehicle);
          this._spawnBoostParticles(runner, true);
          return emitFeedback('gate', {
            type: 'perfect',
            text: isF1 ? '🏎️ 五燈熄滅彈射起步！轟鳴衝出！' : '🏍️ 彈離合器燒胎彈出！'
          });
        }
        if (reaction <= 0.24) {
          ctrl.gateQuality = 'perfect';
          ctrl.stats.gateGrade = '神速出閘 (S)';
          runner.speed = Math.max(runner.speed, HKPhysicsCore.gateSpeed(runner,'perfect'));
          if (isLocal) {
            HKSound.playWhip(true);
            // 多人聯機時不將個人出閘評述廣播成「你」，只於單人模式播報
            if (this.humanPlayers.length <= 1) {
              this._emitCommentary(HKData.COMMENTARY.playerPerfectGate(runner.horse), { priority: 2, excitement: 0.5 });
            }
          }
          return emitFeedback('gate', { type: 'perfect', text: '⚡ 神速出閘！完美反應！' });
        } else {
          ctrl.gateQuality = 'good';
          ctrl.stats.gateGrade = '穩健出閘 (A)';
          runner.speed = Math.max(runner.speed, HKPhysicsCore.gateSpeed(runner,'good'));
          if (isLocal) HKSound.playClick();
          return emitFeedback('gate', { type: 'good', text: '👍 穩健出閘！' });
        }
      }

      // 3. 比賽途中：節奏打鞭衝刺 (進入最後 200 米解鎖「車輪鞭」：無須管節奏條，按 Space 即 100% 完美加速，且不受 12 鞭上限限制，更利後上／中置馬爆發！)
      if (this.phase === 'running' || this.phase === 'photo_slowmo') {
        if (ctrl.whipCooldown > 0) return null;
        const remaining = this.race.distance - runner.x;
        const inWheelWhipZone = remaining <= 200 && remaining > 0;
        const whipEff = runner.stamEff || 1.0;

        // 搞怪載具專屬：電單車氮氣噴射 / F1 DRS+ERS 渦輪全開 (毋須睇節奏條，隨時加速狂飆！)
        if (runner.vehicle === 'moto' || runner.vehicle === 'f1') {
          if (runner.stamina < 4) {
            return emitFeedback('whip', {
              type: 'tired',
              text: runner.vehicle === 'f1' ? '🔋 ERS 電量耗盡，略收油回充！' : '⛽ 油箱見底，略收油滑行！'
            });
          }
          const isF1 = runner.vehicle === 'f1';
          ctrl.stats.totalWhips++;
          ctrl.stats.perfectWhips++;
          ctrl.whipCooldown = inWheelWhipZone ? (isF1 ? 0.18 : 0.20) : (isF1 ? 0.30 : 0.35);
          if (isLocal) this.whipCooldown = ctrl.whipCooldown;
          runner.whipAnimTimer = 0.28;
          runner.whipBoostTimer = 1.05;
          runner.whipPower = isF1 ? (inWheelWhipZone ? 1.38 : 1.30) : (inWheelWhipZone ? 1.28 : 1.22);
          runner.stamina = Math.max(0, runner.stamina - (isF1 ? 3.2 : 2.8));
          if (isLocal && typeof HKSound.playEngineRev === 'function') HKSound.playEngineRev(runner.vehicle);
          this._spawnBoostParticles(runner, true);
          return emitFeedback('whip', {
            type: 'perfect',
            text: isF1
              ? (inWheelWhipZone ? '🏎️🔥 最後200米 DRS+ERS 終極超頻！' : '🏎️⚡ DRS 開啟！ERS 渦輪全開！')
              : (inWheelWhipZone ? '🏍️🔥 最後200米 紅線全油門狂飆！' : '🏍️🔥 催盡油門！氮氣噴射！')
          });
        }

        // No future-energy protection. A legal tap consumes only its actual cost.
        if(!inWheelWhipZone&&runner.whipBoostTimer>.08)return null;
        if(!inWheelWhipZone&&ctrl.whipsUsed>=ctrl.maxWhips)return emitFeedback('whip',{type:'limit',text:'已達規例鞭數上限（最後200米可解鎖車輪鞭）！'});
        const rhythm=Math.abs(this.rhythmValue-.5);
        const grade=inWheelWhipZone||rhythm<=.135?'perfect':rhythm<=.25?'good':'miss';
        const spec=HKPhysicsCore.whip(runner,grade,inWheelWhipZone);
        if(!spec)return emitFeedback('whip',{type:'tired',text:'剩餘體力不足以完成這次催策！'});
        if(!inWheelWhipZone)ctrl.whipsUsed++;
        ctrl.stats.totalWhips++;if(grade==='perfect')ctrl.stats.perfectWhips++;
        ctrl.whipCooldown=spec.cooldown;
        if(isLocal){this.whipCooldown=ctrl.whipCooldown;this.whipsUsed=ctrl.whipsUsed;HKSound.playWhip(grade==='perfect');}
        this._spawnBoostParticles(runner,grade==='perfect');
        return emitFeedback('whip',{type:grade,text:inWheelWhipZone?'🔥 車輪鞭・全力衝線！':grade==='perfect'?'🔥 完美鞭策！':grade==='good'?'⚡ 有效催策！':'💦 節奏失準！體力消耗大增'});
      }
      return null;
    }

    getPlayerRunner() {
      if (!this.playerHorseNum) return null;
      return this.runners.find(r => r.horse.number === this.playerHorseNum) || null;
    }

    setPlaybackSpeed(spd) {
      if (this.mode === 'betting') {
        this.playbackSpeed = spd;
      }
    }

    setCameraTarget(horseNum) {
      this.cameraTargetNum = horseNum;
    }

    // 主更新循環 (採用 60Hz 固定物理步長累加器，令 60Hz/120Hz 手機與電腦算出的賽果 100% 精準一致！)
    update(dtReal) {
      const clampedDt = Math.min(0.08, Math.max(0, dtReal)) * this._clockSyncMult;
      const rate = this.phase === 'countdown' ? 1 : this.phase === 'photo_slowmo' ? 0.35 : this.mode === 'betting' ? clamp(this.playbackSpeed, 0.25, 8) : 1;
      this._stepAccum += clampedDt * rate;
      let steps = 0;
      while (this._stepAccum >= FIXED_DT && steps < 48) {
        this._stepFixed(FIXED_DT);
        this._stepAccum -= FIXED_DT;
        steps++;
      }
    }

    _stepFixed(clampedDt) {
      this.elapsedReal += clampedDt;

      // 更新節奏打鞭條及所有聯機騎師冷卻時間
      this.rhythmPhase += clampedDt * 4.4;
      this.rhythmValue = (Math.sin(this.rhythmPhase) + 1) * 0.5;
      Object.values(this.controllers).forEach(c => {
        if (c.whipCooldown > 0) {
          const next=c.whipCooldown-clampedDt;
          c.whipCooldown=next<=1e-9?0:next;
        }
      });
      const localC = this.controllers[this.localPlayerId];
      if (localC) {
        this.whipCooldown = localC.whipCooldown;
        this.whipsUsed = localC.whipsUsed;
      }

      // 1. 倒數開閘階段
      if (this.phase === 'countdown') {
        this.countdownTimer -= clampedDt;
        const sec = Math.ceil(this.countdownTimer);
        if (sec < this.lastCountdownSec && sec > 0) {
          this.lastCountdownSec = sec;
          HKSound.playCountdown(false);
        }
        if (this.countdownTimer <= 0) {
          this._openGates();
        }
        return;
      }

      if (this.phase === 'finished') {
        this._updateParticles(clampedDt);
        return;
      }

      // 檢查所有人類騎師是否錯過出閘反應視窗
      if (this.phase === 'gate_window') {
        if (this.elapsedReal - this.gateOpenTime > this.gateWindowDuration) {
          this.phase = 'running';
          if (this.mode === 'jockey') {
            Object.values(this.controllers).forEach(ctrl => {
              if (!ctrl.gatePressed) {
                ctrl.gateQuality = 'slow';
                ctrl.stats.gateGrade = '略為漏閘 (C)';
                if (ctrl.id === this.localPlayerId) {
                  const p = this.getPlayerRunner();
                  this.onGateEvent({ type: 'slow', text: '😬 略為漏閘！快推騎追趕' });
                  if (p && this.humanPlayers.length <= 1) {
                    this._emitCommentary(HKData.COMMENTARY.playerSlowGate(p.horse), { priority: 2, excitement: 0.4 });
                  }
                } else {
                  this.onRemoteFeedback(ctrl.id, 'gate', { type: 'slow', text: '😬 略為漏閘！快推騎追趕' });
                }
              }
            });
          }
        }
      }

      // AI reacts within the same grade windows as a human, starting from the same
      // slow fallback speed. The waiting-speed ceiling is released at the event.
      // Late/missed reactions do not receive a retroactive distance bonus.
      for(const r of this.runners){
        if(!r.pendingAIGate||this.elapsedReal+1e-9<r.pendingAIGate.at)continue;
        const event=r.pendingAIGate;r.pendingAIGate=null;
        if(event.quality==='perfect'||event.quality==='good')r.speed=Math.max(r.speed,HKPhysicsCore.gateSpeed(r,event.quality));
        r.aiGateQuality=event.quality;
        this._recordInput(r.horse.number,'ai_gate',{category:'gate',type:event.quality,reaction:event.reaction});
      }
      // Playback changes the number of fixed steps, never their physical duration.
      const simDt = clampedDt * TIME_SCALE;
      this._recordControlChanges();
      this.raceClockSec += simDt;

      // 判斷彎道與馬場圈長 (與 renderer.js 真實馬場環形小地圖 100% 同步！)
      const dist = this.race.distance;
      const venue = this.race.venue;
      const straightLen = venue.straightLength;
      const isHV = venue.id === 'hv_turf';
      const isStraightCourse = venue.id === 'st_turf' && dist === 1000;
      const lapLen = isHV ? 1450 : 1900;
      const homeBendLen = isHV ? 388 : 470;
      const backStraightLen = isHV ? 360 : 500;

      // 先取得目前領先群位置供 AI 戰術跑法控速參考 (確保後上馬真留後、放頭馬真領放！)
      const packSorted = this.getSortedRunners();
      const packInfo = {
        leadX: packSorted[0] ? packSorted[0].x : 0,
        secondX: packSorted[1] ? packSorted[1].x : 0,
        total: this.runners.length,
        hasFront: this.runners.some(x => x.horse.style.id === 'front')
      };

      // 更新每一匹馬的狀態
      const maxPostFinishX = dist + 48;
      const before = new Map(this.runners.map(r => [r, {x:r.x, lane:r.lane, speed:r.speed, finished:r.finished}]));
      const resolved = new Set();
      const updateOrder = [...this.runners].sort((a,b) => before.get(b).x - before.get(a).x || a.horse.number - b.horse.number);
      for (const r of updateOrder) {
        if (r.finished) {
          // 過終點後自然減速收韁於終點後收韁區，平順等候其餘人類騎師衝線！
          r.speed = Math.max(2.5, r.speed * (1 - clampedDt * 1.9));
          r.x = Math.min(maxPostFinishX, r.x + r.speed * simDt * 0.65);
          r.stridePhase += r.speed * clampedDt * 0.85;
          continue;
        }

        const remaining = dist - r.x;
        const progress = r.x / dist;
        const modRem = ((remaining % lapLen) + lapLen) % lapLen;
        const inBend = !isStraightCourse && remaining > 0 && (
          (modRem > straightLen && modRem < straightLen + homeBendLen) ||
          (modRem > straightLen + homeBendLen + backStraightLen)
        );

        // 偵測遮擋 (Drafting) 與 前方受阻 (Boxed-in)
        let traffic = this._checkTraffic(r, before);
        r.isDrafting = traffic.drafting;
        r.isBoxed = traffic.boxed;

        const kickZone = Math.round(Math.max(270, Math.min(680, dist * 0.30)));
        const inStraightKickZone = remaining <= kickZone + 30;

        // 玩家操控 (支援單人或聯機多位人類騎師) vs AI 操控
        let effort = 0.90;
        r.laneBlocked = false;
        r.paceLimited = false;
        const humanCtrl = r.humanPlayerId ? this.controllers[r.humanPlayerId] : null;
        if (humanCtrl) {
          const inp = humanCtrl.input;
          const isVehicle = r.vehicle === 'moto' || r.vehicle === 'f1';
          const laneSpeed = r.vehicle === 'f1' ? 3.60 : r.vehicle === 'moto' ? 3.25 : 2.65;
          if (inp.up || inp.down) {
            if (inp.up !== inp.down) r.lane = clamp(r.lane + (inp.down ? 1 : -1) * laneSpeed * clampedDt, 0.15, NUM_LANES - 0.85);
            r.targetLane = r.lane;
            r.assistLaneTimer = 0;
          } else {
            r.targetLane = r.lane;
            r.assistLaneTimer = 0;
          }

          // 玩家三段步速：搞怪載具支援慢駛(0.68)／巡航(0.92)／全油門(1.08)；正式賽馬依跑法解放直路後勁！
          if (isVehicle) {
            if (inp.hold) effort = 0.68;
            else if (inp.urge) effort = 1.08;
            else effort = 0.92;
          } else {
            effort=HKPhysicsCore.manual(inp);
          }


        } else {
          effort = this._updateAI(r, remaining, progress, inBend, clampedDt, traffic, packInfo, before);
        }

        const prior=before.get(r);
        if(r.vehicle==='horse'){
          if(!HKPhysicsCore.laneSafe(r,r.lane,before,this.runners,resolved)){r.lane=prior.lane;r.laneBlocked=true;}
          traffic=HKPhysicsCore.traffic(r,before,this.runners);
          r.isDrafting=traffic.drafting;
          r.isBoxed=traffic.boxed;
        }

        // 處理鞭策爆發
        let boostMult = 1.0;
        if (r.whipBoostTimer > 0) {
          r.whipBoostTimer = Math.max(0, r.whipBoostTimer - clampedDt);
          boostMult = r.whipPower;
        }
        if (r.whipAnimTimer > 0) {
          r.whipAnimTimer = Math.max(0, r.whipAnimTimer - clampedDt);
        }

        const isHorse=r.vehicle==='horse';
        const turnRadius=homeBendLen/Math.PI;
        const curveRatio=inBend?turnRadius/(turnRadius+r.lane*LANE_WIDTH_M):1;
        const prevX=r.x;
        let nextX,lateral;
        if(isHorse){
          r.gateWaiting=Number.isFinite(r.gateReleaseAt)&&this.elapsedReal+1e-9<r.gateReleaseAt;
          const boost=HKPhysicsCore.burstResponse(r);
          r.speed=HKPhysicsCore.stride(r,effort,boost,dist,traffic,simDt);
          ({nextX,lateral}=HKPhysicsCore.travel(r,prior,simDt,curveRatio,resolved,before));
        }else{
          // Existing entertainment vehicle behaviour is not part of the horse rewrite.
          const u=clamp(effort,.70,1.12);
          r.stamina=clamp(r.stamina-(u>.895?1.2*r.stamEff:-.6)*simDt,0,r.maxStamina);
          const pct=r.stamina/r.maxStamina;
          r.isFatigued=pct<.20;
          let target=r.maxSpeed*(u+Math.max(0,boostMult-1))*(pct>=.20?1:.86+.14*pct/.20);
          r.isBoxed=traffic.boxed&&traffic.blockerSpeed<target-.10;
          if(traffic.boxed)target=Math.min(target,traffic.blockerSpeed);
          r.speed=Math.max(0,r.speed+clamp(target-r.speed,-5.5*simDt,5*r.accelPower*simDt));
          lateral=Math.abs(r.lane-prior.lane)*LANE_WIDTH_M;
          const length=(prior.speed+r.speed)*.5*simDt;
          nextX=prevX+Math.sqrt(Math.max(0,length*length-lateral*lateral));
        }
        if (humanCtrl) {
          if (r.isDrafting) humanCtrl.stats.draftSeconds += clampedDt;
          if (r.isBoxed) humanCtrl.stats.boxedSeconds += clampedDt;
          if (r.lane < 1.65) humanCtrl.stats.innerRailSeconds += clampedDt;

          if (r.isPlayer && r.isBoxed && this.milestones.boxedWarnTimer <= 0 && remaining < 600) {
            this.milestones.boxedWarnTimer = 5.5;
            if (this.humanPlayers.length <= 1) {
              this._emitCommentary(HKData.COMMENTARY.playerBoxed(), { priority: 2, excitement: 0.65 });
            }
          }
        }
        r.x = nextX;
        r.distanceTravelled += Math.hypot((r.x - prevX) / (isHorse ? curveRatio : 1), lateral);
        r.stridePhase += r.speed * clampedDt * 1.45;
        resolved.add(r);

        // 揚起草皮/泥塵粒子
        if (Math.random() < 0.35 * (r.speed / 16)) {
          this.particles.push({
            x: r.x - 1.2,
            lane: r.lane + HKData.rand(-0.12, 0.12),
            vx: -r.speed * 0.25 + HKData.rand(-1, 1),
            vy: HKData.rand(-18, -5),
            life: HKData.rand(0.25, 0.5),
            maxLife: 0.5,
            size: HKData.rand(2, 4.5),
            color: this.race.venue.surface === 'dirt' ? '#b4834b' : '#2d6a3e'
          });
        }

        // 檢查是否衝過終點
        if (r.x >= dist && !r.finished) {
          r.finished = true;
          // 精確插值過終點時間
          const overshoot = r.x - dist;
          const frac = overshoot / Math.max(0.01, r.x - prevX);
          r.finishTime = this.raceClockSec - frac * simDt;
          r.finishSpeed = r.speed;
          this.finishOrder.push(r);
        }
      }

      if (this.milestones.boxedWarnTimer > 0) {
        this.milestones.boxedWarnTimer -= clampedDt;
      }

      // 更新即時排名
      this._updateRankings();
      this._updateCommentaryAndEvents();
      this._updateParticles(clampedDt);

      // 錄製重播影格
      this._replaySampleAccum += simDt;
      this._recordReplayFrame(false);

      // 觀眾歡呼聲隨進度增強
      const leadProgress = Math.min(1, this.getLeader().x / dist);
      HKSound.setCrowdIntensity(leadProgress);

      // 檢查終點影相慢動作觸發
      const sorted = this.getSortedRunners();
      if (this.phase === 'running' && sorted.length >= 2) {
        const l1 = sorted[0];
        const l2 = sorted[1];
        const distLeft = dist - l1.x;
        if (distLeft < 34 && distLeft > 0 && (l1.x - l2.x) < 2.6 && !l1.finished) {
          this.phase = 'photo_slowmo';
          this.isPhotoFinish = true;
          if (!this.milestones.photo) {
            this.milestones.photo = true;
            const photoMsg = typeof HKCommentary !== 'undefined'
              ? HKCommentary.SCRIPTS.photoFinish(l1.horse, l2.horse)
              : HKData.COMMENTARY.photoFinish(l1.horse, l2.horse);
            this._emitCommentary(`📸 ${photoMsg}`, { priority: 3, excitement: 1.0 });
          }
        }
      }

      // Never fabricate finish times. Continue actual physics until every runner crosses.
      if (this.finishOrder.length === this.runners.length) {
        this._finalizeRace();
      } else if (this.finishOrder.length && this.phase === 'photo_slowmo') {
        this.phase = 'running';
      }
    }

    _openGates() {
      this.phase = this.mode === 'jockey' ? 'gate_window' : 'running';
      this.gateOpenTime = this.elapsedReal;
      HKSound.playGateBell();
      HKSound.startRaceAmbience(this.race.venue.surface === 'dirt');

      // 所有 AI 馬匹依出閘能力與跑法意圖彈出（放頭搶先彈出、後上從容留後）；人類騎師等待反應視窗
      for (const r of this.runners) {
        const hCtrl = r.humanPlayerId ? this.controllers[r.humanPlayerId] : null;
        // Consume the same gate draw for every entrant, even a human-controlled one.
        const gateNoise=this._rand(-0.6,0.8);
        if (hCtrl) {
          r.speed = r.vehicle !== 'horse' ? (hCtrl.gateQuality === 'early' ? 6.2 : 7.6) : HKPhysicsCore.gateSpeed(r,hCtrl.gateQuality==='early'?'early':'slow');
          if(r.vehicle==='horse'){r.gateWaitingSpeed=r.speed;r.gateReleaseAt=this.gateOpenTime+this.gateWindowDuration;}
        } else {
          const event=HKPhysicsCore.aiGateEvent(r,(gateNoise+.6)/1.4);
          r.speed=HKPhysicsCore.gateSpeed(r,event.quality==='early'?'early':'slow');
          r.gateWaitingSpeed=r.speed;r.gateReleaseAt=this.gateOpenTime+(event.quality==='early'?this.gateWindowDuration:event.reaction);
          if(event.quality==='early'){
            r.aiGateQuality='early';
            this._recordInput(r.horse.number,'ai_gate',{category:'gate',type:'early',reaction:0});
          }else r.pendingAIGate={...event,at:this.gateOpenTime+event.reaction};
        }
      }

      const localC = this.controllers[this.localPlayerId];
      if (this.mode === 'jockey' && localC && !localC.gatePressed) {
        this.onGateEvent({ type: 'open', text: '🔔 閘門打開！立即按 [打鞭 / 空白鍵] 出閘！' });
      }

      // At the gate instant no runner has actually taken the lead yet.
      this._emitCommentary('🔔 閘門打開，賽事開始！', { priority: 3, excitement: 0.55 });
      this._recordReplayFrame(true);
    }

    _checkTraffic(runner, snapshot = null) {
      if(runner.vehicle==='horse')return HKPhysicsCore.traffic(runner,snapshot||new Map(this.runners.map(r=>[r,{x:r.x,lane:r.lane,speed:r.speed,finished:r.finished}])),this.runners);
      let drafting = false;
      let boxed = false;
      let blockerSpeed = 999;
      let aheadGap = 999, aheadSpeed = 999;

      for (const other of this.runners) {
        if (other === runner || (snapshot ? snapshot.get(other).finished : other.finished)) continue;
        const old = snapshot && snapshot.get(other);
        const own = snapshot && snapshot.get(runner);
        const dx = (old ? old.x : other.x) - (own ? own.x : runner.x);
        const dl = Math.abs((old ? old.lane : other.lane) - runner.lane);

        if (dx > 0 && dl < LANE_CLEARANCE + 0.08 && dx < aheadGap) {
          aheadGap = dx;
          aheadSpeed = old ? old.speed : other.speed;
        }
        if (dx > BODY_LENGTH_M && dx < 10.5 && dl < 0.65) drafting = true;
        if (dx >= 0 && dx < BODY_LENGTH_M + 0.55 && dl < LANE_CLEARANCE) {
          boxed = true;
          blockerSpeed = Math.min(blockerSpeed, old ? old.speed : other.speed);
        }
      }
      return { drafting, boxed, blockerSpeed, aheadGap, aheadSpeed };
    }

    // The rider policy never alters physical abilities. Both difficulty selections use the same AI.
    _updateAI(r,remaining,progress,inBend,dt,traffic,packInfo,before){
      const C=HKPhysicsCore,t=C.tactic(r),dist=this.race.distance;
      const pack=C.packContext(r,before,this.runners);
      const attack=C.aiAttack(r,dist,pack);
      const detached=pack.groupGap>t.settleGap*.55+7;
      const seekCover=t.cover&&!attack&&!detached&&progress>=t.opening;
      r.aiPaceTimer-=dt;
      if(r.aiPaceTimer<=0){
        r.aiEffort=C.aiPace(r,dist,traffic,pack);
        r.aiPaceTimer=.24+r.aiRng()*.12;
      }
      const effort=r.aiEffort;
      r.aiWhipTimer-=dt;
      const wheel=remaining<=200;
      // Only buy a boost if it produces real acceleration and the energy budget can support it.
      const reserve=C.aiReserve(r,remaining,dist);
      const projected=C.aiCost(r,C.PACE.cruise,dist,remaining,1);
      const gradeCost=C.whipSpec('miss',wheel).cost/(C.STYLES[r.horse.style.id]||C.STYLES.midfield).burstEff;
      const useful=C.target(r,effort,.06,r.lane,wheel)>C.target(r,effort)+.12;
      if(attack&&effort!==C.PACE.hold&&useful&&!traffic.boxed&&r.aiWhipTimer<=0&&r.whipBoostTimer<=(wheel?.16:.08)&&(wheel||r.aiWhipsUsed<12)&&r.stamina>reserve+projected+gradeCost){
        const roll=r.aiRng(),skill=clamp((r.horse.jockey.whipSkill-70)/50,.2,.65);
        const grade=wheel||roll<skill?'perfect':roll<.86?'good':'miss';
        const spec=C.whip(r,grade,wheel);
        if(spec){if(!wheel)r.aiWhipsUsed++;r.aiWhipTimer=spec.cooldown+(wheel?.02:.12)+r.aiRng()*(wheel?.08:.20);}
      }
      r.aiLaneTimer-=dt;
      if(r.aiLaneTimer<=0){
        const desired=C.target(r,effort);
        r.aiLaneTimer=attack?.30+r.aiRng()*.32:.80+r.aiRng()*.35;
        const anticipate=traffic.aheadGap<22&&traffic.aheadSpeed<desired-.12;
        if(traffic.boxed||anticipate&&(!seekCover||effort===C.PACE.push)||Math.abs(r.targetLane-r.lane)<.12&&(seekCover||inBend||Math.abs(r.environment?.bias||0)>.35)){
          const candidate=C.planLane(r,before,this.runners,desired,inBend,seekCover,attack);
          // Keep following a useful pacemaker unless genuinely trying to pass or boxed.
          if(attack||!seekCover||!traffic.drafting||traffic.boxed||effort===C.PACE.push)r.targetLane=candidate;
        }
      }
      r.lane+=clamp(r.targetLane-r.lane,-2.65*dt,2.65*dt);
      return effort;
    }

    _spawnBoostParticles(runner, isPerfect) {
      const count = isPerfect ? 10 : 5;
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: runner.x - 1.0,
          lane: runner.lane + HKData.rand(-0.22, 0.22),
          vx: -runner.speed * 0.45 + HKData.rand(-3, 0),
          vy: HKData.rand(-25, 5),
          life: HKData.rand(0.3, 0.65),
          maxLife: 0.65,
          size: isPerfect ? HKData.rand(3, 6) : HKData.rand(2, 4),
          color: isPerfect ? '#fbbf24' : '#38bdf8'
        });
      }
    }

    _updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        p.x += p.vx * dt;
        p.vy += 45 * dt;
        if (p.life <= 0) this.particles.splice(i, 1);
      }
    }

    _updateRankings() {
      HKPhysicsCore.rankRunners(this.getSortedRunners());
    }

    getSortedRunners() {
      return [...this.runners].sort((a, b) => {
        if (a.finished && b.finished) return a.finishTime - b.finishTime;
        if (a.finished) return -1;
        if (b.finished) return 1;
        return b.x - a.x;
      });
    }

    getLeader() {
      return this.getSortedRunners()[0];
    }

    _getHighlightRunner(sorted) {
      if (this.mode === 'jockey') {
        return this.humanPlayers.length > 1 ? null : this.getPlayerRunner();
      }
      // 單人或本機個人公眾下注模式：優先點名本機玩家排名最高的投注馬
      return sorted.find(r => r.isBacked) || null;
    }

    // 取得聯機房內所有玩家的重點馬匹清單 (附帶 playerId，讓每位玩家各自聽到「你嘅座騎」及隊友名字！)
    _getMultiplayerCommentaryRunners(sorted) {
      if (this.mode === 'jockey' && this.humanPlayers.length > 1) {
        return sorted
          .filter(r => r.humanPlayerId)
          .map(r => ({ id: r.humanPlayerId, label: r.humanPlayerName, runner: r }));
      }
      if (this.mode === 'betting' && this.roomBettors.length > 0) {
        const list = [];
        for (const bettor of this.roomBettors) {
          if (!bettor.horseNums || bettor.horseNums.length === 0) continue;
          const set = new Set(bettor.horseNums);
          const best = sorted.find(r => set.has(r.horse.number));
          if (best) list.push({ id: bettor.id || null, label: bettor.name, runner: best });
        }
        return list.length > 0 ? list.sort((a, b) => a.runner.rank - b.runner.rank) : null;
      }
      return null;
    }

    _updateCommentaryAndEvents() {
      const sorted = this.getSortedRunners();
      const l1 = sorted[0];
      const l2 = sorted[1];
      const l3 = sorted[2];
      const dist = this.race.distance;
      const remaining = dist - l1.x;
      const straightLen = this.race.venue.straightLength;
      const highlight = this._getHighlightRunner(sorted);
      const mpRunners = this._getMultiplayerCommentaryRunners(sorted);
      const hasScripts = typeof HKCommentary !== 'undefined';

      const isStraightCourse = this.race.venue.id === 'st_turf' && dist === 1000;
      const homeBendLen = this.race.venue.id === 'hv_turf' ? 388 : 470;

      if (!this.milestones.early && l1.x > dist * 0.22) {
        this.milestones.early = true;
        const msg = hasScripts
          ? HKCommentary.SCRIPTS.midCall(sorted, remaining, highlight, mpRunners)
          : HKData.COMMENTARY.earlyPack(l1.horse, l2.horse);
        this._emitCommentary(msg, { priority: 1, excitement: 0.42 });
      } else if (!this.milestones.halfway && l1.x > dist * 0.48 && (isStraightCourse || remaining > straightLen + homeBendLen * 0.85)) {
        this.milestones.halfway = true;
        const msg = hasScripts
          ? HKCommentary.SCRIPTS.midCall(sorted, remaining, highlight, mpRunners)
          : HKData.COMMENTARY.halfway(l1.horse, Math.round(remaining / 50) * 50);
        this._emitCommentary(msg, { priority: 2, excitement: 0.56 });
      } else if (!this.milestones.bend && !isStraightCourse && remaining < straightLen + homeBendLen * 0.85 && remaining > straightLen + 40) {
        this.milestones.bend = true;
        const msg = hasScripts
          ? HKCommentary.SCRIPTS.bendCall(l1.horse, l2.horse)
          : HKData.COMMENTARY.turnBend(l1.horse, l2.horse);
        this._emitCommentary(`🌀 ${msg}`, { priority: 2, excitement: 0.74 });
      } else if (!this.milestones.straight && remaining < straightLen) {
        this.milestones.straight = true;
        const msg = isStraightCourse ? (hasScripts ? HKCommentary.SCRIPTS.midCall(sorted, remaining, highlight, mpRunners) : HKData.COMMENTARY.halfway(l1.horse, Math.round(remaining / 50) * 50)) : hasScripts
          ? HKCommentary.SCRIPTS.homeStraight(l1.horse, l2.horse, l3 ? l3.horse : null, highlight, mpRunners)
          : HKData.COMMENTARY.homeStraight(l1.horse);
        this._emitCommentary(`🔥 ${msg}`, { priority: 3, excitement: 0.88 });
      } else if (!this.milestones.final200 && remaining < 210) {
        this.milestones.final200 = true;
        const msg = hasScripts
          ? HKCommentary.SCRIPTS.final200(sorted, highlight, mpRunners)
          : HKData.COMMENTARY.final200(l1.horse, l2.horse);
        this._emitCommentary(`💥 ${msg}`, { priority: 3, excitement: 1.00 });
      }
    }

    _finalizeRace() {
      if (this.phase === 'finished') return;
      this.phase = 'finished';
      HKSound.stopRaceAmbience();

      this.finishOrder.sort((a, b) => a.finishTime - b.finishTime);
      const winner = this.finishOrder[0];
      const second = this.finishOrder[1];

      // One positive reference speed for the entire field; trailing runners can overtake after the winner crosses.
      const marginReferenceSpeed=Number.isFinite(winner.finishSpeed)&&winner.finishSpeed>0?winner.finishSpeed:16;
      const results = this.finishOrder.map((r, idx) => {
        const dt = r.finishTime - winner.finishTime;
        const lengthsBehind = idx === 0 ? 0 : Math.max(0,dt) * marginReferenceSpeed / HORSE_LENGTH_M;
        return {
          rank: idx + 1,
          horse: r.horse,
          isPlayer: r.isPlayer,
          vehicle: r.vehicle || 'horse',
          humanPlayerId: r.humanPlayerId,
          humanPlayerName: r.humanPlayerName,
          isBacked: r.isBacked,
          finishTime: r.finishTime,
          timeStr: formatRaceTime(r.finishTime),
          lengthsBehind,
          marginStr: idx === 0 ? '-' : HKData.formatMargin(lengthsBehind)
        };
      });

      const marginWin = results[1] ? results[1].marginStr : '大勝';
      this.isPhotoFinish = Boolean(results[1] && results[1].lengthsBehind <= 0.35);

      const isMultiJockey = this.mode === 'jockey' && this.humanPlayers.length > 1;
      const winnerBackers = (this.mode === 'betting' && this.roomBettors.length > 0)
        ? this.roomBettors
            .filter(b => Array.isArray(b.horseNums) && b.horseNums.includes(winner.horse.number))
            .map(b => ({ id: b.id || null, name: b.name }))
        : null;
      const winnerHuman = isMultiJockey && winner.humanPlayerId
        ? { id: winner.humanPlayerId, name: winner.humanPlayerName }
        : null;
      const winMsg = typeof HKCommentary !== 'undefined'
        ? HKCommentary.SCRIPTS.winnerCall(
            winner.horse,
            marginWin,
            !isMultiJockey && winner.isPlayer,
            winnerHuman,
            winnerBackers,
            winner.vehicle || 'horse'
          )
        : HKData.COMMENTARY.winner(winner.horse, marginWin);
      this._emitCommentary(`🏆 ${winMsg}`, { priority: 3, excitement: 0.98 });
      this._recordReplayFrame(true);

      // 計算所有人類騎師的賽後評分及獎金分成 (搞怪電單車／F1 跑車屬純娛樂賽，嚴格不設策騎費及任何獎金！)
      const jockeyReports = {};
      if (this.mode === 'jockey') {
        Object.values(this.controllers).forEach(ctrl => {
          const pRes = results.find(r => r.humanPlayerId === ctrl.id);
          const rank = pRes ? pRes.rank : results.length;
          const isExhibition = ctrl.vehicle === 'moto' || ctrl.vehicle === 'f1';
          let sharePct = 0;
          if (rank === 1) sharePct = 0.05;
          else if (rank === 2) sharePct = 0.022;
          else if (rank === 3) sharePct = 0.011;
          else if (rank === 4) sharePct = 0.005;

          const ridingFee = isExhibition ? 0 : 2200;
          const prizeShare = isExhibition ? 0 : Math.round(this.race.prize * sharePct * 0.12);
          // 熟練騎師受外隊練馬師誠邀策騎且成功奪冠（必須為正式賽馬），獲發豐厚國際一級賽主戰奪冠加碼獎金 (+60% 分成 + $50,000 特別獎金)！
          const isInvitedOverseasWin = !isExhibition
            && rank === 1
            && ctrl.overseasMode === 'invited'
            && Boolean(pRes && pRes.horse && pRes.horse.isOverseas);
          const overseasBonus = isInvitedOverseasWin ? (Math.round(prizeShare * 0.60) + 50000) : 0;
          const totalEarn = ridingFee + prizeShare + overseasBonus;

          let score = 60;
          if (rank === 1) score += 26;
          else if (rank <= 3) score += 15;
          else if (rank <= 5) score += 6;
          if (ctrl.gateQuality === 'perfect') score += 8;
          score += Math.min(10, ctrl.stats.perfectWhips * 2.5);
          score += Math.min(6, ctrl.stats.draftSeconds * 0.8);
          score -= Math.min(12, ctrl.stats.boxedSeconds * 3);
          score = Math.max(35, Math.min(100, Math.round(score)));

          const grade = isExhibition ? '🤡' : (score >= 90 ? 'S' : score >= 78 ? 'A' : score >= 65 ? 'B' : 'C');
          jockeyReports[ctrl.id] = {
            playerId: ctrl.id,
            playerName: ctrl.name,
            horseNum: ctrl.horseNum,
            vehicle: ctrl.vehicle || 'horse',
            overseasMode: ctrl.overseasMode || null,
            isExhibition,
            rank,
            grade,
            score,
            ridingFee,
            prizeShare,
            overseasBonus,
            totalEarn,
            stats: { ...ctrl.stats }
          };
        });
      }
      const jockeyReport = jockeyReports[this.localPlayerId] || null;

      const vehicleMap = {};
      this.runners.forEach(r => {
        if (r.vehicle === 'moto' || r.vehicle === 'f1') vehicleMap[r.horse.number] = r.vehicle;
      });

      this.onFinish({
        results,
        isPhotoFinish: this.isPhotoFinish,
        jockeyReport,
        jockeyReports,
        replayData: {
          race: this.race,
          mode: this.mode,
          playerHorseNum: this.playerHorseNum,
          vehicleMap,
          betHorseNums: Array.from(this.betHorseNums),
          frames: this.replayFrames,
          events: this.replayEvents,
          winnerTime: winner.finishTime,
          engineVersion: 2,
          physicsRevision: '3.1.2-front-gate',
          difficulty: this.difficulty,
          seed: this.seed,
          inputEvents: this.replayInputs,
          inputEventsDropped: this.replayInputsDropped,
          marginBasis: 'finish-time-winner-speed-v1',
          marginReferenceSpeed
        }
      });
    }
  }

  function formatRaceTime(sec) {
    const cs = Math.max(0, Math.round(sec * 100));
    const mins = Math.floor(cs / 6000);
    const rem = Math.floor(cs % 6000 / 100);
    return `${mins}:${String(rem).padStart(2, '0')}.${String(cs % 100).padStart(2, '0')}`;
  }

  return {
    RaceEngine,
    NUM_LANES,
    formatRaceTime
  };
})();
