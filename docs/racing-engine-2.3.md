# V2.3 Alpha — 場地、海外適應及配速保護

## 修改
- 原始場地、海外適應資料及類別機率不變。正式賽馬實際速度使用負面海外適應權重0.45（原0.80）；正面仍0.80。負面體力倍率差異：場地保留50%、海外保留40%。複合體力倍率低於0.90部分只保留35%差異；沙圈和負磅仍有作用。例：0.92×0.87×0.94=0.7524，新的有效條件倍率約0.8844（未計負磅）。所有馬共用，不操縱勝率或直接限制勝距。
- 玩家預算計入已生效催策耗能、末段逐步釋放儲備，壓低逆境下過度透支；催策保護計入即將扣除的成本及維持奔跑的基本耗能。
- 難度、種子、控制變更（mask：內移 up=1、外移 down=2、收韁=4、推騎=8）及 action/feedback 時間加入 replayData，採用模擬時間秒及馬號，不記錄用戶 ID。最多12000事件，超出記錄 inputEventsDropped。舊重播仍支援，不保證以輸入事件精確重演整場。
- 完整 AI 配速、選線與碰撞規則不變；共享物理變動會影響 AI 實際表現。

## 測試
兩版本各16場固定種子（四個實戰場次 × 黏地原設定與好至快地反事實設定 × 2 seeds），共32場，兩批，標準難度，模擬收韁及末段催策，不是原始玩家操作重現。原始 fixture 只包含遊戲生成賽事及選騎馬號。
```json
{
  "capacity": {
    "wetTourist": 95.42,
    "goodTourist": 96.77,
    "goodNormal": 101.42
  },
  "oldWet": {
    "n": 8,
    "rank": 11.38,
    "stamina": 2.96,
    "limited": 29.59,
    "behind": 66.74,
    "empty": 0
  },
  "newWet": {
    "n": 8,
    "rank": 10.13,
    "stamina": 6.35,
    "limited": 15.86,
    "behind": 43.15,
    "empty": 0
  },
  "oldGood": {
    "n": 8,
    "rank": 11.13,
    "stamina": 7.26,
    "limited": 11.44,
    "behind": 62.68,
    "empty": 0
  },
  "newGood": {
    "n": 8,
    "rank": 10,
    "stamina": 13.06,
    "limited": 5.64,
    "behind": 42.41,
    "empty": 0
  },
  "rows": [
    {
      "race": 5,
      "going": "Y",
      "seed": 101,
      "rank": 12,
      "n": 12,
      "stamina": 6.22,
      "capacity": 95.42,
      "limited": 6.17,
      "empty": 0,
      "behind": 30.62,
      "time": 80.79
    },
    {
      "race": 5,
      "going": "Y",
      "seed": 102,
      "rank": 9,
      "n": 12,
      "stamina": 12.92,
      "capacity": 95.42,
      "limited": 0,
      "empty": 0,
      "behind": 15.75,
      "time": 78.08
    },
    {
      "race": 5,
      "going": "GF",
      "seed": 101,
      "rank": 12,
      "n": 12,
      "stamina": 13.69,
      "capacity": 98.07,
      "limited": 0,
      "empty": 0,
      "behind": 31.5,
      "time": 73.01
    },
    {
      "race": 5,
      "going": "GF",
      "seed": 102,
      "rank": 9,
      "n": 12,
      "stamina": 24.71,
      "capacity": 98.07,
      "limited": 0,
      "empty": 0,
      "behind": 15.85,
      "time": 71.37
    },
    {
      "race": 4,
      "going": "Y",
      "seed": 101,
      "rank": 11,
      "n": 12,
      "stamina": 3.11,
      "capacity": 110.7,
      "limited": 47.28,
      "empty": 0,
      "behind": 74.46,
      "time": 164.2
    },
    {
      "race": 4,
      "going": "Y",
      "seed": 102,
      "rank": 11,
      "n": 12,
      "stamina": 3.11,
      "capacity": 110.7,
      "limited": 47.57,
      "empty": 0,
      "behind": 70.37,
      "time": 164.48
    },
    {
      "race": 4,
      "going": "GF",
      "seed": 101,
      "rank": 11,
      "n": 12,
      "stamina": 4.47,
      "capacity": 117.62,
      "limited": 22.17,
      "empty": 0,
      "behind": 71.35,
      "time": 148.95
    },
    {
      "race": 4,
      "going": "GF",
      "seed": 102,
      "rank": 11,
      "n": 12,
      "stamina": 4.49,
      "capacity": 117.62,
      "limited": 22.95,
      "empty": 0,
      "behind": 67.37,
      "time": 149.24
    },
    {
      "race": 7,
      "going": "Y",
      "seed": 101,
      "rank": 11,
      "n": 12,
      "stamina": 5.15,
      "capacity": 105.27,
      "limited": 12.94,
      "empty": 0,
      "behind": 53.44,
      "time": 108.56
    },
    {
      "race": 7,
      "going": "Y",
      "seed": 102,
      "rank": 11,
      "n": 12,
      "stamina": 5.13,
      "capacity": 105.27,
      "limited": 12.9,
      "empty": 0,
      "behind": 52.25,
      "time": 108.52
    },
    {
      "race": 7,
      "going": "GF",
      "seed": 101,
      "rank": 11,
      "n": 12,
      "stamina": 11.9,
      "capacity": 111.85,
      "limited": 0,
      "empty": 0,
      "behind": 53.96,
      "time": 97.65
    },
    {
      "race": 7,
      "going": "GF",
      "seed": 102,
      "rank": 11,
      "n": 12,
      "stamina": 12.02,
      "capacity": 111.85,
      "limited": 0,
      "empty": 0,
      "behind": 52.16,
      "time": 97.51
    },
    {
      "race": 8,
      "going": "Y",
      "seed": 101,
      "rank": 7,
      "n": 10,
      "stamina": 7.54,
      "capacity": 119.42,
      "limited": 0,
      "empty": 0,
      "behind": 25.11,
      "time": 129.34
    },
    {
      "race": 8,
      "going": "Y",
      "seed": 102,
      "rank": 9,
      "n": 10,
      "stamina": 7.63,
      "capacity": 119.42,
      "limited": 0,
      "empty": 0,
      "behind": 23.19,
      "time": 129.98
    },
    {
      "race": 8,
      "going": "GF",
      "seed": 101,
      "rank": 7,
      "n": 10,
      "stamina": 16.05,
      "capacity": 126.89,
      "limited": 0,
      "empty": 0,
      "behind": 24.31,
      "time": 117.27
    },
    {
      "race": 8,
      "going": "GF",
      "seed": 102,
      "rank": 8,
      "n": 10,
      "stamina": 17.18,
      "capacity": 126.89,
      "limited": 0,
      "empty": 0,
      "behind": 22.75,
      "time": 117.88
    }
  ]
}
```
上限20場／程序、15秒、24000步／場。測試次數不代表統計顯著性。沒有實際瀏覽器、手機或聯機驗收，也未以香港馬會真實賽果完成校準。舊大樣本平衡斷言改為描述性小樣本報告，物理與操作單元斷言保留。完成時間、跑法及AI集中內欄仍待單獨研究。

## 第二輪有上限的配速保護驗證
另測16場（同一四組場次、兩種場地及兩個固定種子）。合計48場、3批，每批16場。第二輪未達預設接受條件，保留第一輪程式，沒有反覆重跑。
```json
{
  "accepted": false,
  "wet": {
    "n": 8,
    "rank": 10.13,
    "stamina": 7.63,
    "limited": 21.47,
    "behind": 44.45,
    "empty": 0
  },
  "good": {
    "n": 8,
    "rank": 10,
    "stamina": 13.26,
    "limited": 7.33,
    "behind": 42.49,
    "empty": 0
  }
}
```
