# AI Balance 2.5.0-ai1

六份 2026-12-07 回放的排位物理參數及 seed（適性小數保留7位），匿名測試名，不含玩家帳戶；三場標準策騎以70%進度起按推騎、無額外打鞭／手動換線的固定腳本比較，並非重播真人操作。AI 提早預判前方慢馬、避讓與選線；共同體力預算含已承諾鞭策能量及末段儲備釋放。各馬獨立決策 RNG；所有馬消耗同一出閘隨機抽樣次數。保留馬匹能力、速度上限、碰撞、馬位、派彩及資料庫結構。改動會影響實際賽果；新舊版本聯機隔離。未測真人手感、真實MQTT、長期統計及所有場地。每個批次不超20場、每輪15秒、24000步，合計18場。

## 全AI 12場對照
```json
{
  "old": [
    {
      "n": 2,
      "mode": "all",
      "margin": 0.692,
      "winner": 3,
      "time": 83.645,
      "boxed": 2.28,
      "aiReserve": 17.7,
      "last": 46.98,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 4,
      "mode": "all",
      "margin": 10.923,
      "winner": 2,
      "time": 143.097,
      "boxed": 0.63,
      "aiReserve": 15.93,
      "last": 104.99,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 5,
      "mode": "all",
      "margin": 9.42,
      "winner": 10,
      "time": 70.505,
      "boxed": 1.13,
      "aiReserve": 17.15,
      "last": 23.09,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 6,
      "mode": "all",
      "margin": 11.471,
      "winner": 8,
      "time": 83.282,
      "boxed": 3.55,
      "aiReserve": 17.55,
      "last": 49.86,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 7,
      "mode": "all",
      "margin": 0.865,
      "winner": 10,
      "time": 94.236,
      "boxed": 2.14,
      "aiReserve": 21.47,
      "last": 60.75,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 8,
      "mode": "all",
      "margin": 15.857,
      "winner": 9,
      "time": 118.671,
      "boxed": 4.41,
      "aiReserve": 17.81,
      "last": 57.92,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    }
  ],
  "next": [
    {
      "n": 2,
      "mode": "all",
      "margin": 0.117,
      "winner": 3,
      "time": 83.595,
      "boxed": 0,
      "aiReserve": 13.57,
      "last": 47.1,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 4,
      "mode": "all",
      "margin": 7.368,
      "winner": 2,
      "time": 143.013,
      "boxed": 0,
      "aiReserve": 11.28,
      "last": 113.7,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 5,
      "mode": "all",
      "margin": 9.886,
      "winner": 10,
      "time": 70.551,
      "boxed": 0,
      "aiReserve": 13.6,
      "last": 23.32,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 6,
      "mode": "all",
      "margin": 8.683,
      "winner": 8,
      "time": 83.213,
      "boxed": 0,
      "aiReserve": 13,
      "last": 51.19,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 7,
      "mode": "all",
      "margin": 0.487,
      "winner": 10,
      "time": 93.912,
      "boxed": 0,
      "aiReserve": 16.29,
      "last": 64.03,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 8,
      "mode": "all",
      "margin": 13.559,
      "winner": 9,
      "time": 119.308,
      "boxed": 0,
      "aiReserve": 14.5,
      "last": 57.07,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    }
  ]
}
```

## 標準策騎腳本 6場對照
```json
{
  "old": [
    {
      "n": 5,
      "mode": "jockey",
      "margin": 10.065,
      "winner": 10,
      "time": 70.443,
      "boxed": 0,
      "aiReserve": 17.68,
      "last": 26.54,
      "playerRank": 9,
      "playerMargin": 24.14,
      "playerReserve": 46.48
    },
    {
      "n": 6,
      "mode": "jockey",
      "margin": 13.977,
      "winner": 8,
      "time": 83.255,
      "boxed": 6.01,
      "aiReserve": 17.01,
      "last": 52.21,
      "playerRank": 8,
      "playerMargin": 21.91,
      "playerReserve": 43.9
    },
    {
      "n": 8,
      "mode": "jockey",
      "margin": 17.857,
      "winner": 9,
      "time": 118.624,
      "boxed": 0.81,
      "aiReserve": 17.45,
      "last": 55.31,
      "playerRank": 7,
      "playerMargin": 30.36,
      "playerReserve": 33.88
    }
  ],
  "next": [
    {
      "n": 5,
      "mode": "jockey",
      "margin": 9.886,
      "winner": 10,
      "time": 70.551,
      "boxed": 0,
      "aiReserve": 13.68,
      "last": 23.54,
      "playerRank": 10,
      "playerMargin": 23.54,
      "playerReserve": 49.9
    },
    {
      "n": 6,
      "mode": "jockey",
      "margin": 8.683,
      "winner": 8,
      "time": 83.213,
      "boxed": 0,
      "aiReserve": 12.87,
      "last": 50.76,
      "playerRank": 8,
      "playerMargin": 22.57,
      "playerReserve": 43.21
    },
    {
      "n": 8,
      "mode": "jockey",
      "margin": 12.97,
      "winner": 9,
      "time": 119.308,
      "boxed": 0,
      "aiReserve": 14.48,
      "last": 57.13,
      "playerRank": 6,
      "playerMargin": 24.82,
      "playerReserve": 32.89
    }
  ]
}
```

重跑 `node tests/ai-balance-replays.cjs` 或 `node tests/ai-balance-replays.cjs jockey`，單次只跑新版。未進行 Firebase 存取。

## 第二輪：馬匹差異轉換校準（ai2）
保留基準75速度／90騎師／122磅、75耐力的物理值；速度斜率0.026→0.021、騎師0.011→0.009、負磅0.025→0.020，耐力容量斜率1.15→0.98、消耗效率差異0.34→0.29。非依名次調整，不改馬匹資料、場地適性、19.7m/s上限或碰撞。第二輪9場，以第一輪相同種子與腳本已記錄結果作對照，合計27場物理模擬。仍未完成真人及跨場地驗收。
```json
{
  "next": [
    {
      "n": 2,
      "mode": "all",
      "margin": 0.818,
      "winner": 3,
      "time": 83.612,
      "boxed": 0,
      "aiReserve": 13.13,
      "last": 41.15,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 4,
      "mode": "all",
      "margin": 6.208,
      "winner": 2,
      "time": 143.909,
      "boxed": 0,
      "aiReserve": 11.42,
      "last": 105.03,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 5,
      "mode": "all",
      "margin": 7.997,
      "winner": 10,
      "time": 70.865,
      "boxed": 0,
      "aiReserve": 13.29,
      "last": 19,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 6,
      "mode": "all",
      "margin": 7.628,
      "winner": 8,
      "time": 83.455,
      "boxed": 0,
      "aiReserve": 13.43,
      "last": 44.99,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 7,
      "mode": "all",
      "margin": 1.071,
      "winner": 8,
      "time": 94.28,
      "boxed": 0,
      "aiReserve": 15.48,
      "last": 57.7,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 8,
      "mode": "all",
      "margin": 8.566,
      "winner": 9,
      "time": 120.013,
      "boxed": 0,
      "aiReserve": 13.76,
      "last": 46.77,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    }
  ],
  "jn": [
    {
      "n": 5,
      "mode": "jockey",
      "margin": 7.997,
      "winner": 10,
      "time": 70.865,
      "boxed": 0,
      "aiReserve": 13.33,
      "last": 20.47,
      "playerRank": 10,
      "playerMargin": 20.47,
      "playerReserve": 50.6
    },
    {
      "n": 6,
      "mode": "jockey",
      "margin": 7.628,
      "winner": 8,
      "time": 83.455,
      "boxed": 0,
      "aiReserve": 13.35,
      "last": 44.46,
      "playerRank": 8,
      "playerMargin": 19.95,
      "playerReserve": 43.07
    },
    {
      "n": 8,
      "mode": "jockey",
      "margin": 8.526,
      "winner": 9,
      "time": 120.013,
      "boxed": 0,
      "aiReserve": 13.5,
      "last": 46.81,
      "playerRank": 6,
      "playerMargin": 21.78,
      "playerReserve": 39.76
    }
  ],
  "metrics": {
    "allMargin": [
      8.204666666666666,
      6.683333333333333,
      5.381333333333334
    ],
    "jockeyMargin": [
      13.966333333333333,
      10.513,
      8.050333333333333
    ],
    "jockeyRank": 8,
    "allLast": 52.44,
    "allReserve": 13.418333333333335
  }
}
```

## V2 同步驗證
V2 舊引擎與V3修改前完全相同；V2採用完全相同新版引擎。額外9場驗證與V3相同結果。
```json
{
  "all": [
    {
      "n": 2,
      "mode": "all",
      "margin": 0.818,
      "winner": 3,
      "time": 83.612,
      "boxed": 0,
      "aiReserve": 13.13,
      "last": 41.15,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 4,
      "mode": "all",
      "margin": 6.208,
      "winner": 2,
      "time": 143.909,
      "boxed": 0,
      "aiReserve": 11.42,
      "last": 105.03,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 5,
      "mode": "all",
      "margin": 7.997,
      "winner": 10,
      "time": 70.865,
      "boxed": 0,
      "aiReserve": 13.29,
      "last": 19,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 6,
      "mode": "all",
      "margin": 7.628,
      "winner": 8,
      "time": 83.455,
      "boxed": 0,
      "aiReserve": 13.43,
      "last": 44.99,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 7,
      "mode": "all",
      "margin": 1.071,
      "winner": 8,
      "time": 94.28,
      "boxed": 0,
      "aiReserve": 15.48,
      "last": 57.7,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    },
    {
      "n": 8,
      "mode": "all",
      "margin": 8.566,
      "winner": 9,
      "time": 120.013,
      "boxed": 0,
      "aiReserve": 13.76,
      "last": 46.77,
      "playerRank": null,
      "playerMargin": null,
      "playerReserve": null
    }
  ],
  "jockey": [
    {
      "n": 5,
      "mode": "jockey",
      "margin": 7.997,
      "winner": 10,
      "time": 70.865,
      "boxed": 0,
      "aiReserve": 13.33,
      "last": 20.47,
      "playerRank": 10,
      "playerMargin": 20.47,
      "playerReserve": 50.6
    },
    {
      "n": 6,
      "mode": "jockey",
      "margin": 7.628,
      "winner": 8,
      "time": 83.455,
      "boxed": 0,
      "aiReserve": 13.35,
      "last": 44.46,
      "playerRank": 8,
      "playerMargin": 19.95,
      "playerReserve": 43.07
    },
    {
      "n": 8,
      "mode": "jockey",
      "margin": 8.526,
      "winner": 9,
      "time": 120.013,
      "boxed": 0,
      "aiReserve": 13.5,
      "last": 46.81,
      "playerRank": 6,
      "playerMargin": 21.78,
      "playerReserve": 39.76
    }
  ]
}
```
