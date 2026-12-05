# V3.0 Cloud Preview — 安裝指南

專案：hk-racing-simulator-v3。不是之前的 hk-racin。Firebase CDN SDK 13.4.0；沒有 Analytics 初始化、服務帳戶金鑰或私人憑證。

1. Firebase Console > Authentication > Sign-in method > Google，啟用並設定支援電郵。
2. Authentication > Settings > Authorized domains，加入實際部署的網域（若仍使用 GitHub Pages：hoyinlaw1017.github.io；Firebase Hosting 的專案網域一般已獲授權）。不要開放不需要的網域。
3. Firestore Database 建立 default database（Production mode），選定地區；將 repository 的 firestore.rules 全文貼到 Rules 並 Publish。不要使用 test mode。已存在的資料庫先核對規則，避免覆蓋其他應用。
4. 以管理員 Google 帳戶登入 V3 admin.html，複製畫面 UID（或 Authentication Users 查閱）。在 Firestore Console 建立 collection admins、document ID 為該 UID，新增 active: true（Boolean，不是字串）。前端不能寫入 admins。
5. 重新載入後台，編輯並儲存草稿，按發布至 Firebase。初次發布會建立 globalConfig/official 文件；新賽日載入官方設定。既有賽日及房間保留快照。離線使用 bundled config，不允許在未成功讀取官方狀態時發布。
6. 玩家 Google 登入後自動讀取 players/{uid}/saves/current。單人賽後等 saveAllProgress 檢查點安排3秒合併儲存，另有手動儲存／載入。每次讀寫使用交易版本號，另一裝置更新後停止同步，先匯出本機備份再載入。訪客及每個 UID 使用隔離 V3 本機救援備份；舊 V1/V2 不自動遷移，可透過匯出／匯入存檔移轉。不要把私人存檔當官方結果。
7. 可使用 Firebase CLI 已登入帳戶執行 firebase deploy --only firestore:rules --project hk-racing-simulator-v3（先審核規則）；如使用 Firebase Hosting，在確認 V3 分支 checkout 後獨立部署，請勿改動 V2 Pages。未經授權不要開啟計費。未部署時不代表雲端功能已可用。

## 資料結構
- admins/{uid}: active boolean，由 Console 管理
- globalConfig/official: schemaVersion, revision, payload (JSON string), updatedAt, updatedBy
- players/{uid}/saves/current: schemaVersion, revision, payload (JSON string), updatedAt

此階段官方馬匹庫／賽日範本／固定排位表採用一份版本化設定文件，以保留現有編輯器；永久馬匹獨立文件、生涯紀錄、聯機雲端房間、可信經濟、公開排行榜及 Storage 重播未實作。Rules 只能檢查包裝格式、長度、身份及版本；JSON 內容由客端驗證，不是可信賽果。管理員可以改官方資料，但不具備其他玩家存檔讀寫權。原先本機記錄編輯功能仍限本機。暫無即時推送至已開啟賽日。部署及真實登入仍需驗證。

## 驗證
JS 語法檢查；尚未執行 Firestore Rules emulator、實際登入、跨裝置存檔、瀏覽器 UI 或計費驗收。0場物理模擬。
