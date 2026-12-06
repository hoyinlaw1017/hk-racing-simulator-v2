# V2.4.1 終點累計馬位修正

精確完成時間差 × 頭馬衝線速度 / 2.45；無效速度回落16 m/s。為模擬換算，不宣稱等同HKJC正式判定。終點影相沿用0.35馬位門檻，慢鏡觸發不變。相同精確時間顯示0馬位，不新增同着名次及派彩；補1-3/4格式。物理、AI、名次、派彩、MQTT通道、Firebase不變。新重播記錄公式、參考速度、精確完成時間及馬位；客端採用房主標記，舊房主回落舊公式。舊重播不改；建議全房更新。

測試取自2026-12-06 R8香港盃重播12匹完成時間（四位小數），使用最後未過線樣本19.26m/s估算，非精確原始衝線速度。

## 測試
PASS: replay 12 finish times, two inversions removed, near finish/zero difference, invalid speed fallback, metadata.
{"starts":1,"finishes":1,"inputs":2,"actions":1,"delivered":33,"simulatedRaces":0,"visualFrames":222,"backward":0,"maxStep":1.307,"stale":1,"graceTestSeconds":30}
JS語法通過。完整物理回歸斷言已更新，未執行全套物理模擬、實際瀏覽器、公共MQTT及部署。0場物理模擬、0次Firebase讀寫。
