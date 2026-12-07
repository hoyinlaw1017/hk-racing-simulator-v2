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
