# V2.4 Alpha — 全網官方資料發布

1. 在 V2 admin.html 修改並儲存各分頁草稿。編輯本機賽日後，可按「加入全網固定賽日」發布完整排位表（指定能力、負磅、跑法、賠率等）；取消則恢復正常生成。固定排位表按範本 ID 使用，臨場賠率仍按原規則變動。
2. 準備發布 JSON、複製、按「在 GitHub 發布」，用有寫入權限的 GitHub 帳戶替換 config/public.json 並 commit。不要用過期草稿覆蓋其他管理員的新版。部署完成後重新載入及開新賽日。
3. 個人存檔與重播維持本機操作；現有房間、未完賽存檔不會中途改寫。V1 不修改，V2 草稿與 V1 後台設定已隔離；原本個人存檔鍵不變以保留進度。

GitHub Pages 不提供可信任的寫入伺服器。前端密碼不是網絡管理權限；不在網站保存 PAT 或 OAuth secret。官方檔案同源讀取，5秒預算，失敗回退已驗證快取或內建設定；只有成功讀取網絡設定才可準備發布。真正免 GitHub 提交的一鍵發布需另設身份驗證服務。

## 驗證
`node tests/public-config-regression.cjs`：
PASS: legacy isolation, draft isolation, official load, fixed racecard, no private result, invalid config and cache fallback. Physics races: 0.

未做真實瀏覽器、Pages 部署及跨裝置驗收。引擎、AI、聯機協議不變，物理模擬0場。
