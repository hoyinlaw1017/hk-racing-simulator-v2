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

- V3 開發限於 feature/v3-cloud，不直接合併 V2 main。Firebase Rules 預設拒絕；admins 由 Console 建立，前端不可自授權。玩家雲端存檔為本人可改的私人遊戲資料，不是官方排行榜或可信派彩。不得每幀寫入 Firestore。非同步儲存錯誤或版本衝突應停止自動同步，不覆蓋較新存檔。

- V3.1 Spark優先：官方設定採單一版本文件，無逐馬讀寫、每幀寫入或Firestore輪詢。自動存檔同頁面成功同步至少60秒間隔，手動儲存可提早同步，保留未同步標記。個人模擬賽果不得更新全網生涯。

- V3 App Check 使用 reCAPTCHA Enterprise 公開 Site Key，禁止提交 Secret Key、Service Account、debug token。只初始化一次；不得每次下注/賽事/畫面更新手動刷新 token。Spark 優先：Console TTL 建議1日、風險門檻0.5，先監察再由管理員啟用 enforcement；不得自動開通計費或放寬 Security Rules。正常使用、低評分誤判與評估用量須實際驗收。

- V3.1.2：新賽日（手動、換範本、全日完賽、建房、房主下一日）先讀取一次官方文件；同日切場、訪客聯機加入及比賽中不讀取。失敗時保留最近官方資料、標示來源並明確確認舊版本；不改已生成快照。固定排位表新賽日按永久ID（舊卡無ID才按馬名）更新永久資料，保留明確排位及賽事欄位。不得以玩家存檔版本冒充官方版本。

- V3.1.3 手機頂欄採精簡常駐項目，詳細雲端資訊與次要功能使用原生 details 選單；不要隱藏存檔衝突或官方資料載入失敗。不得因 UI 減少或增加雲端讀寫。保留全部原操作 ID 與事件。

- 最終累計馬位必須與精確完成時間排序一致；統一參考速度換算，不可使用頭馬衝線瞬間的其他馬匹位置作最終賽果。聯機保留房主實際 marginBasis 與參考速度。歷史重播不追溯改寫。

- AI balance 2.5.0-ai1: predictive traffic and common stamina budget; no rubber band, artificial gap cap or editing horse ratings. New MQTT version namespace for incompatible deterministic physics. Limit tests per prior budget, use replay-derived fixtures, compare both modes; no cloud reads.

- AI2 calibration: compress speed/weight/jockey and stamina slopes around unchanged representative baselines, no rank-dependent boosts. Engine and MQTT revision 2.5.0-ai2.

- Physics preview: do not merge to production until user riding validation. All horse forces and energy must be shared across human/AI; no hidden player effort cap, no mandatory reserve, no rank rubber band. Assisted steering is not AI difficulty. Maximum20 races, 24000 steps each,15s total per test batch; do not repeat endlessly. No Firebase usage.

- Physics Preview 2: style traits are physical (gate/cruise/high-effort cost/whip response), not rank bonuses. Weather/going/lane bias stored on race snapshots, no live API or Firebase requests. Unified AI, manual steering, no forced energy reserve. Validate correct vs wrong tactics before merge; no claim of balance based only on average margin.

- Preview 2c supersedes weather mechanics: weather/temperature/wind are presentation-only; never alter going, track wear, stride or AI because of these fields. Environment physics uses going, track bias, geometry and traffic only. Keep aptitude/style coefficients unchanged for this simplification. Prove weather-only changes produce identical replay frames.
