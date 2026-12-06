# V3.1.1 App Check — Spark 免費優先

## Console 設定（需要管理員手動完成）
專案 hk-racing-simulator-v3。Fraud Defense / reCAPTCHA Enterprise 建立 Web score-based production site key，網域 hk-racing-simulator-v3.web.app、hk-racing-simulator-v3.firebaseapp.com，開啟網域驗證，不啟用 challenge、test key、WAF 或計費。Site Key 是公開前端值，不是 Secret Key。Firebase Console > App Check > Apps > HK Racing Simulator V3 > Fraud Defense（reCAPTCHA Enterprise）填入同一 Site Key，TTL 建議1日，風險門檻0.5。儲存註冊但保持 API enforcement 關閉。不要將任何私人 token 或金鑰提交 GitHub。

## 部署
在 V3 checkout 執行 git pull --ff-only origin feature/v3-cloud，firebase deploy --only hosting --project hk-racing-simulator-v3。僅 Hosting；不修改 Rules、計費、資料、V2 或 V1。新版主頁及 admin.html 都載入相同 cloud SDK、App Check provider 先於 Auth/Firestore 初始化。SDK 自動管理 token 快取與更新；不手動取得 token、不強制刷新、不新增評估請求流程。TTL 由 Console 管理；1日約12小時自動刷新一次，新的裝置/瀏覽器、快取不可用及重試可能額外增加評估。長 TTL 增加 token 被重用的時間窗口。無新增 Firestore 讀寫或輪詢。

## 驗收與 enforcement
先確認登入、官方資料讀取、管理員發布（只在實際需要時發布）、私人雲端存檔、不同裝置以及 VPN/手機瀏覽器正常。App Check > API > Cloud Firestore 查看有效/無效/未驗證請求比例；在正常流量充分覆蓋且已更新舊分頁後才考慮先啟用 Firestore enforcement。若 App Check 誤拒正常用戶或額度超限，優先停止 enforcement、檢查設定與用量，而非放寬 Rules 或自動升級。Firebase App Check 並非完整的反機械人或限流機制。Authentication enforcement 不在本次更新範圍。
無計費的 Fraud Defense 免費額度為每月10,000評估（組織合計）；超額新評估可能被拒絕，並非保證不中斷。監測實際用量，不開通付費功能。

參考：
- https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider
- https://docs.cloud.google.com/recaptcha/docs/billing-information

## 驗證
PASS single App Check initialization before Auth/Firestore; one requested mock document read; no extra cloud operations or physics races.
JS 語法檢查通過。測試以模擬 SDK 確認初始化順序、單次初始化、無額外文件讀取；沒有實際 Firebase、瀏覽器、App Check token 或部署驗收，0場物理模擬。
