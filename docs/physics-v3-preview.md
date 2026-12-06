# Physics 3.0 Preview 1 — 獨立測試分支

以 2026-12-07 六份重播為診斷依據（R1/R2 assisted、R4/R6/R7/R8 standard）。R4 推騎93.4%仍有22.9%體力，R7全程推騎仍有10.2%；六場留力鍵無有效持續時間；不能僅以剩餘體力證明每刻被限速。舊源碼的 sustainable effort 上限及 whip budgetReserve 會替玩家保留體力；已移除。R4第3名落後28.42馬位，說明勝出差距不足以衡量馬群分布。

新 HKPhysicsCore 為純馬匹物理及AI騎師策略，既有 RaceEngine 保留介面、60Hz lifecycle、出閘、旁述、重播與終點結算等相容層。能力轉換採單次耐力容量，不再多重耐力乘算。速度由輸入、疲勞、能力與場地決定；推騎可耗至零，低體力連續疲勞仍能完成。順跑、收韁真實節能但不回復；遮擋減30%消耗。無名次加速、無最低強制體力、無自動截低玩家推騎。AI選擇自己步速，所有馬共用同一stride及whip；完整模式手動移欄，輔助只協助望空，兩種AI強度相同。保留鞭數/節奏/最後200米有效催策，拒絕無足夠實際體力或重複有效加速，不保留未來體力。前方交通預測和碰撞限制共用；新聯機通道隔離。保留Firebase Rules/App Check、資料、派彩及舊重播。不更改main或feature/v3-cloud。

首輪18場；核對並修正R7第8號馬適性欄位後，只重跑R7三場，合計21場；每批最多20場、24000步/場、15s。結果表以修正後R7替換首輪對應三行。基準孤馬1000/1600/2400，控制腳本非真人操作，另有R4/R7來源排位參數近似重建（適性數值四捨五入至七位小數，並非完整原始重播），測試全推、順跑後衝刺、全AI。沒有實際手機操控、多人或真實全賽日驗收。測試數據不是證明全面平衡；實驗版不部署，不建議合併直到玩家手感通過。

```json
{
  "count": 21,
  "report": [
    {
      "n": "solo",
      "dist": 1000,
      "policy": "push",
      "difficulty": "standard",
      "time": 66.541,
      "rank": 1,
      "reserve": 0,
      "emptyAt": 588.7,
      "earlySpeed": 17.99,
      "margin": null,
      "last": 0
    },
    {
      "n": "solo",
      "dist": 1000,
      "policy": "cruise",
      "difficulty": "standard",
      "time": 61.351,
      "rank": 1,
      "reserve": 37.57,
      "emptyAt": null,
      "earlySpeed": 16.65,
      "margin": null,
      "last": 0
    },
    {
      "n": "solo",
      "dist": 1000,
      "policy": "split",
      "difficulty": "standard",
      "time": 60.192,
      "rank": 1,
      "reserve": 5.13,
      "emptyAt": null,
      "earlySpeed": 16.65,
      "margin": null,
      "last": 0
    },
    {
      "n": "solo",
      "dist": 1600,
      "policy": "push",
      "difficulty": "standard",
      "time": 105.303,
      "rank": 1,
      "reserve": 0,
      "emptyAt": 957.2,
      "earlySpeed": 17.99,
      "margin": null,
      "last": 0
    },
    {
      "n": "solo",
      "dist": 1600,
      "policy": "cruise",
      "difficulty": "standard",
      "time": 97.441,
      "rank": 1,
      "reserve": 38.03,
      "emptyAt": null,
      "earlySpeed": 16.65,
      "margin": null,
      "last": 0
    },
    {
      "n": "solo",
      "dist": 1600,
      "policy": "split",
      "difficulty": "standard",
      "time": 95.541,
      "rank": 1,
      "reserve": 5.78,
      "emptyAt": null,
      "earlySpeed": 16.65,
      "margin": null,
      "last": 0
    },
    {
      "n": "solo",
      "dist": 2400,
      "policy": "push",
      "difficulty": "standard",
      "time": 156.931,
      "rank": 1,
      "reserve": 0,
      "emptyAt": 1449.5,
      "earlySpeed": 17.99,
      "margin": null,
      "last": 0
    },
    {
      "n": "solo",
      "dist": 2400,
      "policy": "cruise",
      "difficulty": "standard",
      "time": 145.519,
      "rank": 1,
      "reserve": 38.32,
      "emptyAt": null,
      "earlySpeed": 16.65,
      "margin": null,
      "last": 0
    },
    {
      "n": "solo",
      "dist": 2400,
      "policy": "split",
      "difficulty": "standard",
      "time": 142.629,
      "rank": 1,
      "reserve": 6.07,
      "emptyAt": null,
      "earlySpeed": 16.65,
      "margin": null,
      "last": 0
    },
    {
      "n": "solo",
      "dist": 1600,
      "policy": "holdkick",
      "difficulty": "standard",
      "time": 96.25,
      "rank": 1,
      "reserve": 10.81,
      "emptyAt": null,
      "earlySpeed": 16.2,
      "margin": null,
      "last": 0
    },
    {
      "n": 4,
      "dist": 1200,
      "policy": "push",
      "difficulty": "standard",
      "time": 72.299,
      "rank": 11,
      "reserve": 0,
      "emptyAt": 872.5,
      "earlySpeed": 19.19,
      "margin": 22.12,
      "last": 41.92
    },
    {
      "n": 4,
      "dist": 1200,
      "policy": "split",
      "difficulty": "standard",
      "time": 68.184,
      "rank": 2,
      "reserve": 23.69,
      "emptyAt": null,
      "earlySpeed": 17.76,
      "margin": 13.68,
      "last": 41.92
    },
    {
      "n": 4,
      "dist": 1200,
      "policy": "AI",
      "difficulty": "standard",
      "time": 65.976,
      "rank": null,
      "reserve": null,
      "emptyAt": null,
      "earlySpeed": null,
      "margin": 12.36,
      "last": 41.92
    },
    {
      "n": 7,
      "dist": 2000,
      "policy": "push",
      "difficulty": "standard",
      "time": 125.816,
      "rank": 12,
      "reserve": 0,
      "emptyAt": 1297.7,
      "earlySpeed": 18.56,
      "margin": 5.19,
      "last": 70.24
    },
    {
      "n": 7,
      "dist": 2000,
      "policy": "split",
      "difficulty": "standard",
      "time": 115.586,
      "rank": 8,
      "reserve": 21.68,
      "emptyAt": null,
      "earlySpeed": 17.18,
      "margin": 5.24,
      "last": 36.01
    },
    {
      "n": 7,
      "dist": 2000,
      "policy": "AI",
      "difficulty": "standard",
      "time": 113.467,
      "rank": null,
      "reserve": null,
      "emptyAt": null,
      "earlySpeed": null,
      "margin": 5.21,
      "last": 35.97
    },
    {
      "n": 4,
      "dist": 1200,
      "policy": "AI",
      "difficulty": "standard",
      "time": 65.976,
      "rank": null,
      "reserve": null,
      "emptyAt": null,
      "earlySpeed": null,
      "margin": 12.36,
      "last": 41.92
    },
    {
      "n": 4,
      "dist": 1200,
      "policy": "AI",
      "difficulty": "assisted",
      "time": 65.976,
      "rank": null,
      "reserve": null,
      "emptyAt": null,
      "earlySpeed": null,
      "margin": 12.36,
      "last": 41.92
    }
  ]
}
```

重跑 node tests/physics-v3-preview.cjs

## Release gate
孤馬策略測試通過，但R4/R7完整馬群仍未平衡；不可部署到正式環境。下一步使用原始完整 replayData.race 的參數及固定操作策略，驗證前置/後置跑法、同能力分布、全部名次距離與真人操作。不把勝出距離當成唯一目標。不允許直接用舊的長批次腳本判斷新版引擎。
