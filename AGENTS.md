# 香江駿馬 V2 — 開發規範

- 僅更新獨立 V2 repository；不得改動 V1 main 或其部署。
- 保留完整 AI 模式，不加隱藏玩家勝率、強制馬群靠攏或結果操縱。若改 AI、碰撞或操控須明確記錄。
- 每批最多20場、每情境最多3個固定種子、每次對話最多2輪調參及60場總計；每場最多24000更新步，測試程式每次15秒執行預算。超限或錯誤即停止並報告，不自動重試。
- 預設只執行最相關的一個測試。不要將全部測試串接無限循環。
- 小樣本僅用於回歸及方向性檢查；不得宣稱統計校準完成。真人遊玩體驗優先。
- 每次更新 README 版本、變更記錄、實際測試結果與未驗證事項；重播保持向後相容。不得上傳原始私人重播及操作紀錄作 fixtures。
- `node tests/adaptation-regression.cjs [1|2]`（最多16場）
- `node tests/playability-regression.cjs [mid|spam|late|idle|manual|ai] [1|2] [standard|assisted]`（最多14場）
- `node tests/racing-regression.cjs [1|2|3]`（最多19場）

- 聯機更新優先執行 `node tests/multiplayer-regression.cjs`（假 MQTT，最多1000次封包傳遞，0場物理模擬）。跨版本協議須隔離；房主官方賽果唯一有效。

- 聯機畫面修正須保持房主物理不變，使用有限快照測試檢查縱向單調、每幀位移上限及賽後重連。

- 全網官方設定只從 `config/public.json` 讀取；本機後台草稿不可改變一般玩家啟動資料。公開修改經 GitHub 帳戶權限及 commit，不儲存前端憑證。禁止發布個人餘額、結果、重播、識別資料及操作。

- 最終累計馬位必須與精確完成時間排序一致；統一參考速度換算，不可使用頭馬衝線瞬間的其他馬匹位置作最終賽果。聯機保留房主實際 marginBasis 與參考速度。歷史重播不追溯改寫。

- 2.5.0-ai2: preserve shared V2/V3 engine; predictive lane planning, common energy accounting, calibrated ability/weight slopes. No rubber band or forced margins. Incompatible deterministic physics must use separate MQTT revision/channel. Follow existing bounded test budgets.

- V2.6 trial uses identical Preview 2c engine; do not alter V3 or import Firebase. Preserve V2 save/config compatibility; missing environment and aptitude are neutral. Weather presentation only. Do not claim live user testing from simulation. Follow existing bounded test budgets.

- V2.6.1 trial: AI policy only; preserve physical core and human input. Use discrete hold/cruise/push, seek cover until attack, plan energy using physical cost. Judge pack spread, drafting, whole-field time gaps and fatigue rather than only winner margin. V3 untouched; retain existing test budgets and separate MQTT revision.

- V2.6.2 candidate 2 authorized for trial despite failed fatigue gate. Preserve explicit trial status; do not claim production balance. Compare whole pack, closer burst, front viability and fatigue; no artificial catch-up or forced player reserve. Retain bounded test budget. V3 untouched.

- V2.6.3: hold is 99% of cruise target, same energy cost. Wheel whip .40s real cooldown and nonstacking refresh; normal whip unchanged. AI preserves stable lines and does not evade trailing horses simply for following. No changes to horse traits, collision or player energy protection. Follow bounded tests; V3 unchanged.

- V2.7: shared core with style-specific pace, energy, acceleration work, burst envelope and fatigue; no race-stage/rank speed buff or controller-specific physics. Validate tactical matrix and player regression; respect test budgets. V3 unchanged.

- V2.7 revised acceptance (2026-12-07): running style is a physical tendency, not a prescribed tactic. Do not require a particular strategy to win even for its namesake style; do not target equal win rates. Verify viable alternatives across pace, traffic, surface and distance, and preserve player freedom. Single-horse matrix is diagnostic only. Assess comparative trade-offs and field-wide margins/fatigue; no rank or stage-based physical bonus. Scripted scenarios are diagnostics, not live AI behavior or proof of balance. V3 untouched.

- V2.7.1 candidate: preserve natural draw/track tradeoffs; no draw-based initial rank. Seeded gate outcomes depend primarily on horse gate stat; actual movement determines rank. Wheel-only individual soft speed ceiling; keep ordinary whip and cooldown unchanged. No V3 changes. Candidate only until trial approval.

- V2.7.2: V2.7.1 closer trait object is reference and frozen; modify one style per phase, no equal-win or forced tactics gate. Front-only changes tested separately from common gate repair. Preserve natural draw tradeoffs. Candidate until approval; V3 untouched.
