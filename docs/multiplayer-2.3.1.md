# V2.3.1 MP Alpha — 聯機修復

- V1/舊版與新版 MQTT topic 隔離；所有裝置需更新並重開房間。
- 開賽封包、最後快照可補發；賽日＋場次識別防舊封包及重複開賽。操作 QoS1 + 序號去重 + 心跳補送目前按鍵狀態；房主只結算一次。
- 下注客端以房主官方賽果結算，不自行先派彩。策騎客端保存房主最後快照、體力、走位旗標、衝線時間、版本及難度；網絡重播可能有漏幀，不包含完整房主操作日誌。
- AI、配速及碰撞物理不變。測試使用記憶體假 MQTT，不連公共 broker，無瀏覽器、真實跨網絡或手機測試。測試：`node tests/multiplayer-regression.cjs`。

實際測試結果：
```json
{"starts":1,"finishes":1,"inputs":2,"actions":1,"delivered":24,"simulatedRaces":0}
```
