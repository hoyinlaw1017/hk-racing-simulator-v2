# Physics Preview 2 — 跑法及環境實裝
使用者確認四維能力、場地／距離／跑法適性都必須影響實際物理；正確跑法有優勢，錯誤策略有自然代價；AI 不分級。新增天氣與跑道偏差。所有數值是第一輪遊戲設計假設，不宣稱真實賽馬校準。
- 放頭出閘、巡航及高速耗力效率較好，催策增速較低；前置平衡；中置和後上具較高催策反應，後上早段高速耗力較高。速度、耐力、加速和出閘仍由原能力決定；不因名次給速度加成。玩家及AI用相同 gateSpeed、stride、whip。
- 場地掛牌影響共同速度及容量；個別 surfaceFit/goingFit、海外適應影響實際速度、加速度及耗力；本地 goingFit 以永久ID及掛牌生成穩定模擬值（非真實馬匹數據），不改永久能力。距離不符每跨一類增加5.5%耗力，沒有複雜跨途程模型。
- 模擬晴朗／多雲／下雨、氣溫、沿終點直路方向風：逆風增加耗力減速、背直路反向、彎道近似無風；遮擋減少風影響。雨透過原有濕地掛牌及跑線磨損反映，不再額外乘雨勢速度懲罰。跑道偏差 -1內欄快/+1外疊快，最大約±1.8%速度、±7.5%耗力；濕草磨損隨同一場地賽次向外移，並非必然外疊有利。現階段天氣全日固定，偏差按場次預先生成，不做動態降雨、壓地或實測風向地圖。沒有調用氣象API。
- 每場環境隨排位快照、固定排位清理及重播保存；舊固定卡缺值中性、舊重播不改。賽前顯示環境及距離相性。取消難度選單與自動望空；AI嘗試搶位、保持位置、避塞、利用跑線及保存自己的體力。聯機使用新版本通道，未驗收真正多人。未改正式V2/V3分支、Firebase Rules、官方馬匹庫或派彩。
- 本次測試：16次核心孤馬策略×跑法對照（固定1200m，不含真實玩家、交通、彎道，非完整RaceEngine），2次完整四馬同種子全AI模式對照，環境單元斷言及賽日資料生成。不等同四種跑法全部戰術最佳或真人手感驗收。未實際測試瀏覽器、聯機、全排位真實賽日。所有係數仍需後續驗證，禁止合併正式版。
```json
{
  "count": 18,
  "matrix": {
    "front": {
      "front": {
        "time": 70.417,
        "reserve": 1.97,
        "early": 72.63,
        "at200": 30.78,
        "emptyAt": null,
        "whips": 2
      },
      "stalker": {
        "time": 70.217,
        "reserve": 4,
        "early": 82.75,
        "at200": 34.25,
        "emptyAt": null,
        "whips": 3
      },
      "midfield": {
        "time": 70.2,
        "reserve": 4.82,
        "early": 89.91,
        "at200": 34.82,
        "emptyAt": null,
        "whips": 4
      },
      "closer": {
        "time": 70.233,
        "reserve": 11.3,
        "early": 91.98,
        "at200": 40.54,
        "emptyAt": null,
        "whips": 5
      }
    },
    "stalker": {
      "front": {
        "time": 71.683,
        "reserve": 0,
        "early": 70.72,
        "at200": 28.58,
        "emptyAt": 1185.8,
        "whips": 2
      },
      "stalker": {
        "time": 71.183,
        "reserve": 1.04,
        "early": 82.29,
        "at200": 32.8,
        "emptyAt": null,
        "whips": 3
      },
      "midfield": {
        "time": 71.1,
        "reserve": 1.94,
        "early": 89.9,
        "at200": 33.35,
        "emptyAt": null,
        "whips": 4
      },
      "closer": {
        "time": 71,
        "reserve": 9.73,
        "early": 91.97,
        "at200": 39.93,
        "emptyAt": null,
        "whips": 5
      }
    },
    "midfield": {
      "front": {
        "time": 73.35,
        "reserve": 0,
        "early": 68.47,
        "at200": 26.07,
        "emptyAt": 1157.3,
        "whips": 2
      },
      "stalker": {
        "time": 72.683,
        "reserve": 0,
        "early": 81.76,
        "at200": 31.06,
        "emptyAt": 1183.9,
        "whips": 3
      },
      "midfield": {
        "time": 72.5,
        "reserve": 0,
        "early": 89.88,
        "at200": 31.56,
        "emptyAt": 1189.2,
        "whips": 4
      },
      "closer": {
        "time": 72.1,
        "reserve": 7.51,
        "early": 91.96,
        "at200": 39.05,
        "emptyAt": null,
        "whips": 5
      }
    },
    "closer": {
      "front": {
        "time": 75.167,
        "reserve": 0,
        "early": 64.98,
        "at200": 22.12,
        "emptyAt": 1117.4,
        "whips": 2
      },
      "stalker": {
        "time": 74.317,
        "reserve": 0,
        "early": 80.96,
        "at200": 28.31,
        "emptyAt": 1150.6,
        "whips": 3
      },
      "midfield": {
        "time": 74.117,
        "reserve": 0,
        "early": 89.88,
        "at200": 28.56,
        "emptyAt": 1154.3,
        "whips": 4
      },
      "closer": {
        "time": 73.183,
        "reserve": 2.88,
        "early": 91.96,
        "at200": 37.37,
        "emptyAt": null,
        "whips": 5
      }
    }
  },
  "field": [
    [
      1,
      70.92315929919295,
      0
    ],
    [
      2,
      72.45968873849546,
      8.457477437534857
    ],
    [
      4,
      73.05256789422447,
      11.720846140082438
    ],
    [
      3,
      74.29796374600596,
      18.575844845491414
    ]
  ],
  "environment": {
    "wetSpeed": 15.385684999999999,
    "drySpeed": 16.36775,
    "badCost": 1.0348650000000001,
    "goodCost": 0.9693719999999999,
    "distanceCost": 1.165,
    "outerSpeed": 1.0171,
    "innerSpeed": 0.9823
  },
  "tacticalBest": {
    "front": "midfield",
    "stalker": "closer",
    "midfield": "closer",
    "closer": "closer"
  }
}
```
重跑：node tests/physics-style-weather-preview.cjs

## 第二輪（Preview 2b）：馬場適性、跑線決策及跑法校準
新增 courseFit：按永久ID及沙田草地／跑馬地草地／沙田泥地生成固定±2%模擬適性，與場地及掛牌適性共同作用；固定卡可保存明確值（驗證0.96–1.04），歷史無ID時中性。未新增後台永久可編輯欄位。AI 選線增加對跑線品質的考量，仍受彎道外疊及碰撞制約。校準減少跑法巡航差距，加強領放高速效率及後上短時催策；無排名／賽程位置加成。20場第二輪（16核心孤馬、4完整四馬），兩輪共38場；新環境對照的完賽數據不同，不是統計校準。孤馬戰術矩陣仍須在真實交通及合理步速下驗證，未達正式發布門檻。
```json
{
  "count": 20,
  "matrix": {
    "front": {
      "front": {
        "time": 70.4,
        "reserve": 12.6,
        "early": 77.34,
        "at200": 36.07,
        "emptyAt": null,
        "whips": 2
      },
      "stalker": {
        "time": 70.367,
        "reserve": 12.72,
        "early": 83.84,
        "at200": 38.04,
        "emptyAt": null,
        "whips": 3
      },
      "midfield": {
        "time": 70.367,
        "reserve": 14.13,
        "early": 89.95,
        "at200": 39.3,
        "emptyAt": null,
        "whips": 4
      },
      "closer": {
        "time": 70.717,
        "reserve": 18.43,
        "early": 92,
        "at200": 43.42,
        "emptyAt": null,
        "whips": 5
      }
    },
    "stalker": {
      "front": {
        "time": 71.317,
        "reserve": 4.03,
        "early": 73.22,
        "at200": 31.4,
        "emptyAt": null,
        "whips": 2
      },
      "stalker": {
        "time": 71.117,
        "reserve": 6.09,
        "early": 82.89,
        "at200": 34.77,
        "emptyAt": null,
        "whips": 3
      },
      "midfield": {
        "time": 71.033,
        "reserve": 7.32,
        "early": 89.92,
        "at200": 35.75,
        "emptyAt": null,
        "whips": 4
      },
      "closer": {
        "time": 71.15,
        "reserve": 13.73,
        "early": 91.99,
        "at200": 41.43,
        "emptyAt": null,
        "whips": 5
      }
    },
    "midfield": {
      "front": {
        "time": 72.5,
        "reserve": 0,
        "early": 69.61,
        "at200": 27.35,
        "emptyAt": 1174.1,
        "whips": 2
      },
      "stalker": {
        "time": 71.85,
        "reserve": 0,
        "early": 82,
        "at200": 31.99,
        "emptyAt": 1199.3,
        "whips": 3
      },
      "midfield": {
        "time": 71.617,
        "reserve": 1.16,
        "early": 89.87,
        "at200": 32.77,
        "emptyAt": null,
        "whips": 4
      },
      "closer": {
        "time": 71.533,
        "reserve": 9.94,
        "early": 91.95,
        "at200": 41.89,
        "emptyAt": null,
        "whips": 5
      }
    },
    "closer": {
      "front": {
        "time": 74.183,
        "reserve": 0,
        "early": 65.06,
        "at200": 22.24,
        "emptyAt": 1119.5,
        "whips": 2
      },
      "stalker": {
        "time": 73.283,
        "reserve": 0,
        "early": 80.95,
        "at200": 28.47,
        "emptyAt": 1154,
        "whips": 3
      },
      "midfield": {
        "time": 73.033,
        "reserve": 0,
        "early": 89.85,
        "at200": 28.84,
        "emptyAt": 1158.6,
        "whips": 4
      },
      "closer": {
        "time": 72.233,
        "reserve": 3.89,
        "early": 91.94,
        "at200": 39.48,
        "emptyAt": null,
        "whips": 5
      }
    }
  },
  "field": [
    [
      1,
      71.35152822393343,
      0
    ],
    [
      4,
      72.11930420039502,
      4.136729122291165
    ],
    [
      2,
      72.64511105433832,
      6.96974368915985
    ],
    [
      3,
      73.49640089266454,
      11.55644029556349
    ]
  ],
  "wetField": [
    [
      4,
      75.65674651381009,
      0
    ],
    [
      2,
      77.73373185273195,
      10.89066927101476
    ],
    [
      1,
      78.01379049420893,
      12.359156305400262
    ],
    [
      3,
      79.05464459274567,
      17.81687309045376
    ]
  ],
  "innerField": [
    [
      1,
      69.81489836583879,
      0
    ],
    [
      4,
      71.2570563283924,
      7.99615867350457
    ],
    [
      2,
      71.31672559320371,
      8.326999622798246
    ],
    [
      3,
      72.38904216605113,
      14.272543514213544
    ]
  ],
  "environment": {
    "wetSpeed": 15.463,
    "drySpeed": 16.45,
    "badCost": 1.0348650000000001,
    "goodCost": 0.9693719999999999,
    "distanceCost": 1.165,
    "outerSpeed": 1.0171,
    "innerSpeed": 0.9823
  },
  "tacticalBest": {
    "front": "stalker",
    "stalker": "midfield",
    "midfield": "closer",
    "closer": "closer"
  }
}
```

## Preview 2c — 環境運算精簡（按使用者修訂）
天氣、氣溫、風速、風向僅為展示／賽事快照資料，不進入馬匹速度、耗力、AI或跑道磨損計算。移除逐步風向與高溫運算及雨天覆寫泥地掛牌；掛牌獨立生成，跑道磨損只依掛牌、場地及同跑道賽次。保留跑線偏差、彎道外疊路程、交通、遮擋省力、所有馬匹適性及跑法參數。未改舊重播、正式分支、Firebase及派彩。新物理及MQTT版本隔離。舊章節為歷史紀錄，2c取代其中天氣物理設定。

5場四馬全AI定向回歸及環境單元斷言通過；首次測試將跨模式重播階段標記也納入比較而失敗（2場），改回跨模式精確賽果對照。總計7場，無係數調整。相同模式、種子、掛牌、偏差，只改天氣（晴22度無風→雨38度逆風8m/s），所有記錄影格及結果完全一致；只改掛牌或偏差分別產生不同賽果。保留16組戰術測試程式但本輪不重跑。未進行真人、實際聯機或效能基準測試。重跑 `node tests/physics-style-weather-preview.cjs --environment-only`。
```json
{
  "count": 5,
  "matrix": {},
  "field": [
    [
      1,
      71.35152822393343,
      0
    ],
    [
      4,
      72.11930420039502,
      4.136729122291165
    ],
    [
      2,
      72.64511105433832,
      6.96974368915985
    ],
    [
      3,
      73.49640089266454,
      11.55644029556349
    ]
  ],
  "wetField": [
    [
      1,
      76.79411613183115,
      0
    ],
    [
      4,
      77.0782404320364,
      1.3844053582111266
    ],
    [
      2,
      77.24199651249484,
      2.182312454022883
    ],
    [
      3,
      79.21687588007276,
      11.804979632861288
    ]
  ],
  "innerField": [
    [
      1,
      69.27070016974729,
      0
    ],
    [
      2,
      70.68962806955311,
      9.571075759742639
    ],
    [
      4,
      70.7443856705337,
      9.940431487738923
    ],
    [
      3,
      71.66834400158338,
      16.17279550463647
    ]
  ],
  "weatherField": [
    [
      1,
      71.35152822393343,
      0
    ],
    [
      4,
      72.11930420039502,
      4.136729122291165
    ],
    [
      2,
      72.64511105433832,
      6.96974368915985
    ],
    [
      3,
      73.49640089266454,
      11.55644029556349
    ]
  ],
  "weatherIdentical": true,
  "environment": {
    "wetSpeed": 15.463,
    "drySpeed": 16.45,
    "badCost": 1.0348650000000001,
    "goodCost": 0.9693719999999999,
    "distanceCost": 1.165,
    "outerSpeed": 1.0171,
    "innerSpeed": 0.9823
  },
  "tacticalBest": null
}
```
