# V3.1.3 手機頂欄精簡
使用者手機截圖顯示 V3.1.2 的雲端按鈕、長版本文字及衝突提示令 sticky header 佔大量畫面，賽日下拉與結餘重疊。
- 常駐區保留品牌、模式切換、賽日選擇及新賽日按鈕、結餘、聯機、功能選單。手機賽日獨佔一行，select 可縮、按鈕不可折成直排；功能選單採原生 details，預設關閉，展開浮層而非推高 sticky header，內容限高可捲動。
- 雲端存檔、完整版本/錯誤文字、官方更新、玩法、匯入回放、存檔/紀錄、旁述、音效、管理後台均保留原控制 ID；選單外點擊、Escape、部分開啟其他視窗操作及進入比賽時收合。保留原本賽中橫屏隱藏頂欄行為。
- 收合時短狀態優先顯示存檔衝突/異常，其次官方載入狀態；詳細訊息可展開。原始 cloudStatus 訊息及官方 revision 保留。存檔衝突本身未修復；仍需匯出本機備份後明確選擇載入雲端，避免覆蓋。
- 不修改資料、雲端同步、讀寫策略、物理、聯機、Rules 或 V2。只改 HTML/CSS、狀態摘要與收合行為。
- 檢查：PASS: collapsed menu, all existing control IDs retained, main controls outside, six status cases, bounded scrollable panel. No cloud requests or physical races. JS 語法通過。未實際以手機瀏覽器測量頂欄高度、觸控及浮層定位；未測真實登入、Firebase 或部署。0 場物理模擬。
