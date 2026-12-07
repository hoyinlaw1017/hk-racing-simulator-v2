# V2.6 Physics Preview 2c 真人試玩版
來源：a2a02bedcd96b1d803e9ba8a2cbdc59edf1b657a，js/engine.js 完全相同。V2 原本資料、下注、存檔、後台 JSON 保留；新增環境、適性資料。V2 無永久馬匹ID，新增的馬場和掛牌適性按名稱/場地穩定模擬，原有隨機能力/跑法不變；新生成本地馬距離適性預設當場類別，海外依既有途程專長。舊卡缺少欄位採中性，不追溯改歷史賽果。天氣/氣溫/風速/風向只展示。取消難度與自動望空，保留三種步速及車輪鞭真實耗力。HUD 亮燈依實際跑法催策成本。MQTT V2獨立新通道，不與V3或舊版互通。未新增Firebase依賴。建議先備份本機存檔並開新賽日。

本輪5場四馬環境回歸+4場V2相容性，無調參。原有 config/public.json 驗證、生成賽日、固定排位欄位及舊卡測試通過。未實際瀏覽器、手機、真人手感或真實MQTT驗收；此版專供玩家試玩，不宣稱四種跑法平衡完成。V3 正式及實驗分支不修改。

```json
{
  "envResults": {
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
  },
  "compatResult": {
    "publicConfigRevision": "initial-v2.4",
    "generatedRaces": 8,
    "results": [
      {
        "mode": "betting",
        "policy": "AI",
        "horses": 10,
        "playerRank": null,
        "playerReserve": null,
        "empty": false,
        "whipAttempts": 0,
        "margin": 4.150173780689682,
        "revision": "3.0.0-physics-preview2c"
      },
      {
        "mode": "jockey",
        "policy": "push",
        "horses": 10,
        "playerRank": 10,
        "playerReserve": 0,
        "empty": true,
        "whipAttempts": 0,
        "margin": 5.561733244665128,
        "revision": "3.0.0-physics-preview2c"
      },
      {
        "mode": "jockey",
        "policy": "split",
        "horses": 10,
        "playerRank": 5,
        "playerReserve": 0.028872540421254318,
        "empty": false,
        "whipAttempts": 5,
        "margin": 4.150173780689682,
        "revision": "3.0.0-physics-preview2c"
      },
      {
        "mode": "betting",
        "policy": "legacy card",
        "horses": 10,
        "playerRank": null,
        "playerReserve": null,
        "empty": false,
        "whipAttempts": 0,
        "margin": 5.115370983224265,
        "revision": "3.0.0-physics-preview2c"
      }
    ]
  }
}
```
