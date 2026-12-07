# V2.7 Running Style Physics — experimental trial
User approved four independent style response models sharing one core. No rank-dependent boost, no scripted race-stage physical multiplier, no mandatory player reserve, no collision/draft/going/track-bias changes, no V3 or Firebase changes. Shared individual stats/aptitude, gate, geometry, 19.7 m/s cap. Style-specific three-knot target and running-energy curves, additional measured positive acceleration work and speed upkeep above command, individual fatigue threshold adjusted by stamina rating, distinct burst peak/fade/duration/efficiency. Paid burst at low positive energy uses separate reserve sensitivity and vanishes at zero energy. .4s wheel cooldown, .65 base cost, .70 base duration; refresh only, no stacking. AI forecasts new cost curves and fatigue threshold; midfield earlier attack, closer tighter contact. Same human/AI physical core, same discrete input. Weather display only. 

Matrix: 16 isolated straight 1600m good-ground races per version, identical four stats 80, perfect gate/whips, fixed four tactical scripts, no cover/traffic; costs counted, no actual UI. Matrix gate: front leading beats front late, closer late beats closer leading and old closer late, proper-style times spread <3.5s and no proper-style exhaustion. This is not proof all four diagonal best. Field: reuse three reconstructed R3/R5/R8 from V2.6.3 regression (previously recorded approximated fit values, not latest wet-day actual inputs), same seeds and cards; all AI GF and fixed-script jockey Y, no manual steering/pre-200 whip. Tests compare pack, fatigue, closer margins and actual scripted player outcomes. Gate=false; 44 races in batches <=16, 1 candidate rounds. If field gate failed retain experimental branch, main unchanged. No browser, performance or real multiplayer tests. Known limitations: small sample, isolated tactical scripts not actual player, fixed scripts may be suboptimal, no wet all-AI or dry player in this batch. 

```json
{
  "oldMatrix": [
    {
      "style": "front",
      "tactic": "front",
      "time": 93.996,
      "energy": 0,
      "emptyAt": 1588.8,
      "at400": 36.98,
      "last400": 23.232,
      "peak": 18.656,
      "whips": 12
    },
    {
      "style": "front",
      "tactic": "stalker",
      "time": 93.853,
      "energy": 3.24,
      "emptyAt": null,
      "at400": 51.28,
      "last400": 22.068,
      "peak": 18.708,
      "whips": 14
    },
    {
      "style": "front",
      "tactic": "midfield",
      "time": 95.022,
      "energy": 0,
      "emptyAt": 1521,
      "at400": 39.56,
      "last400": 24.054,
      "peak": 18.708,
      "whips": 16
    },
    {
      "style": "front",
      "tactic": "closer",
      "time": 93.984,
      "energy": 17.11,
      "emptyAt": null,
      "at400": 65.81,
      "last400": 21.505,
      "peak": 18.708,
      "whips": 15
    },
    {
      "style": "stalker",
      "tactic": "front",
      "time": 95.227,
      "energy": 0,
      "emptyAt": 1553.8,
      "at400": 33.61,
      "last400": 24.014,
      "peak": 19.008,
      "whips": 10
    },
    {
      "style": "stalker",
      "tactic": "stalker",
      "time": 94.237,
      "energy": 1.62,
      "emptyAt": null,
      "at400": 49.69,
      "last400": 21.881,
      "peak": 19.092,
      "whips": 14
    },
    {
      "style": "stalker",
      "tactic": "midfield",
      "time": 95.001,
      "energy": 0,
      "emptyAt": 1524.5,
      "at400": 41.33,
      "last400": 23.747,
      "peak": 19.092,
      "whips": 14
    },
    {
      "style": "stalker",
      "tactic": "closer",
      "time": 94.219,
      "energy": 17.22,
      "emptyAt": null,
      "at400": 65.8,
      "last400": 21.127,
      "peak": 19.092,
      "whips": 14
    },
    {
      "style": "midfield",
      "tactic": "front",
      "time": 96.145,
      "energy": 0,
      "emptyAt": 1532.5,
      "at400": 30.85,
      "last400": 24.565,
      "peak": 19.226,
      "whips": 8
    },
    {
      "style": "midfield",
      "tactic": "stalker",
      "time": 94.531,
      "energy": 0,
      "emptyAt": 1600,
      "at400": 48.39,
      "last400": 21.725,
      "peak": 19.582,
      "whips": 14
    },
    {
      "style": "midfield",
      "tactic": "midfield",
      "time": 94.339,
      "energy": 0,
      "emptyAt": 1539.5,
      "at400": 41.61,
      "last400": 22.921,
      "peak": 19.582,
      "whips": 15
    },
    {
      "style": "midfield",
      "tactic": "closer",
      "time": 94.264,
      "energy": 19.14,
      "emptyAt": null,
      "at400": 65.76,
      "last400": 20.641,
      "peak": 19.582,
      "whips": 14
    },
    {
      "style": "closer",
      "tactic": "front",
      "time": 97.016,
      "energy": 0,
      "emptyAt": 1499.2,
      "at400": 27.45,
      "last400": 25.272,
      "peak": 18.866,
      "whips": 6
    },
    {
      "style": "closer",
      "tactic": "stalker",
      "time": 95.065,
      "energy": 0,
      "emptyAt": 1580.8,
      "at400": 46.71,
      "last400": 22.014,
      "peak": 19.7,
      "whips": 12
    },
    {
      "style": "closer",
      "tactic": "midfield",
      "time": 94.274,
      "energy": 0,
      "emptyAt": 1539.6,
      "at400": 41,
      "last400": 22.693,
      "peak": 19.7,
      "whips": 14
    },
    {
      "style": "closer",
      "tactic": "closer",
      "time": 94.36,
      "energy": 18.28,
      "emptyAt": null,
      "at400": 65.76,
      "last400": 20.492,
      "peak": 19.7,
      "whips": 14
    }
  ],
  "rounds": [
    {
      "v": 1,
      "result": [
        {
          "style": "front",
          "tactic": "front",
          "time": 92.497,
          "energy": 7.76,
          "emptyAt": null,
          "at400": 39.93,
          "last400": 22.1,
          "peak": 18.979,
          "whips": 11
        },
        {
          "style": "front",
          "tactic": "stalker",
          "time": 93.4,
          "energy": 8.01,
          "emptyAt": null,
          "at400": 49.98,
          "last400": 21.37,
          "peak": 19.035,
          "whips": 13
        },
        {
          "style": "front",
          "tactic": "midfield",
          "time": 94.124,
          "energy": 0,
          "emptyAt": 1546.3,
          "at400": 40.2,
          "last400": 22.91,
          "peak": 19.035,
          "whips": 17
        },
        {
          "style": "front",
          "tactic": "closer",
          "time": 94.641,
          "energy": 16.11,
          "emptyAt": null,
          "at400": 60.6,
          "last400": 21.223,
          "peak": 19.035,
          "whips": 15
        },
        {
          "style": "stalker",
          "tactic": "front",
          "time": 93.599,
          "energy": 3.25,
          "emptyAt": null,
          "at400": 37.46,
          "last400": 22.426,
          "peak": 19.139,
          "whips": 12
        },
        {
          "style": "stalker",
          "tactic": "stalker",
          "time": 93.793,
          "energy": 9.28,
          "emptyAt": null,
          "at400": 51.24,
          "last400": 21.273,
          "peak": 19.23,
          "whips": 13
        },
        {
          "style": "stalker",
          "tactic": "midfield",
          "time": 93.605,
          "energy": 0,
          "emptyAt": 1577.8,
          "at400": 42.64,
          "last400": 22.187,
          "peak": 19.23,
          "whips": 18
        },
        {
          "style": "stalker",
          "tactic": "closer",
          "time": 94.622,
          "energy": 22.27,
          "emptyAt": null,
          "at400": 65.57,
          "last400": 21.04,
          "peak": 19.23,
          "whips": 14
        },
        {
          "style": "midfield",
          "tactic": "front",
          "time": 93.585,
          "energy": 6.4,
          "emptyAt": null,
          "at400": 38.65,
          "last400": 22.045,
          "peak": 19.639,
          "whips": 11
        },
        {
          "style": "midfield",
          "tactic": "stalker",
          "time": 93.495,
          "energy": 13.58,
          "emptyAt": null,
          "at400": 53.84,
          "last400": 20.771,
          "peak": 19.7,
          "whips": 13
        },
        {
          "style": "midfield",
          "tactic": "midfield",
          "time": 91.844,
          "energy": 7.26,
          "emptyAt": null,
          "at400": 48.49,
          "last400": 20.59,
          "peak": 19.7,
          "whips": 16
        },
        {
          "style": "midfield",
          "tactic": "closer",
          "time": 94.112,
          "energy": 28.59,
          "emptyAt": null,
          "at400": 69.7,
          "last400": 20.53,
          "peak": 19.7,
          "whips": 14
        },
        {
          "style": "closer",
          "tactic": "front",
          "time": 95.163,
          "energy": 0,
          "emptyAt": 1546,
          "at400": 31.23,
          "last400": 23.623,
          "peak": 19.7,
          "whips": 9
        },
        {
          "style": "closer",
          "tactic": "stalker",
          "time": 93.504,
          "energy": 5.54,
          "emptyAt": null,
          "at400": 52.01,
          "last400": 20.78,
          "peak": 19.7,
          "whips": 13
        },
        {
          "style": "closer",
          "tactic": "midfield",
          "time": 92.575,
          "energy": 0,
          "emptyAt": 1582.4,
          "at400": 45.86,
          "last400": 21.28,
          "peak": 19.7,
          "whips": 17
        },
        {
          "style": "closer",
          "tactic": "closer",
          "time": 94.002,
          "energy": 26.52,
          "emptyAt": null,
          "at400": 72.97,
          "last400": 20.502,
          "peak": 19.7,
          "whips": 14
        }
      ],
      "best": {
        "front": "front",
        "stalker": "front",
        "midfield": "midfield",
        "closer": "midfield"
      }
    }
  ],
  "selected": 1,
  "fields": [
    {
      "goingOverride": "GF",
      "player": false,
      "old": {
        "core": {
          "holdRatio": 0.9899999999999999,
          "holdCost": 0.6474996769608475,
          "lane": 3.15,
          "refreshAccepted": true,
          "wheelCooldown": 0.4,
          "wheelCost": 0.8,
          "boost": 1.06,
          "duration": 0.66
        },
        "report": [
          {
            "n": 3,
            "half": 17.789,
            "late": 18.473,
            "tail": 16.16,
            "timeGap": 2.133,
            "draft": 59.895,
            "boxed": 0,
            "lateral": 0.942,
            "reserve": 12.449,
            "slow": 9,
            "low": 0,
            "aiCount": 11,
            "pstat": null,
            "winner": "stalker",
            "closerRanks": [
              4,
              11
            ],
            "closerMargins": [
              5.894243553954076,
              16.15992976855064
            ],
            "playerMargin": null
          },
          {
            "n": 5,
            "half": 19.831,
            "late": 30.103,
            "tail": 22.78,
            "timeGap": 3.327,
            "draft": 47.485,
            "boxed": 0.412,
            "lateral": 0.725,
            "reserve": 13.053,
            "slow": 6,
            "low": 0,
            "aiCount": 11,
            "pstat": null,
            "winner": "stalker",
            "closerRanks": [
              6,
              11
            ],
            "closerMargins": [
              4.196449986417789,
              22.78033092738031
            ],
            "playerMargin": null
          },
          {
            "n": 8,
            "half": 25.603,
            "late": 27.374,
            "tail": 32.947,
            "timeGap": 4.097,
            "draft": 60.343,
            "boxed": 0.018,
            "lateral": 0.67,
            "reserve": 12.591,
            "slow": 2,
            "low": 0,
            "aiCount": 11,
            "pstat": null,
            "winner": "closer",
            "closerRanks": [
              1,
              5
            ],
            "closerMargins": [
              0,
              10.270649924218464
            ],
            "playerMargin": null
          }
        ]
      },
      "next": {
        "core": {
          "holdRatio": 0.9901283316880553,
          "holdCost": 0.5185185185185185,
          "lane": 3.15,
          "refreshAccepted": true,
          "wheelCooldown": 0.4,
          "wheelCost": 0.65,
          "boost": 1.06,
          "duration": 0.714
        },
        "report": [
          {
            "n": 3,
            "half": 14.257,
            "late": 15.189,
            "tail": 13.371,
            "timeGap": 1.663,
            "draft": 53.767,
            "boxed": 1.03,
            "lateral": 0.658,
            "reserve": 14.039,
            "slow": 1,
            "low": 0,
            "aiCount": 11,
            "pstat": null,
            "winner": "midfield",
            "closerRanks": [
              6,
              11
            ],
            "closerMargins": [
              8.848328869350677,
              13.370612873681214
            ],
            "playerMargin": null
          },
          {
            "n": 5,
            "half": 15.192,
            "late": 18.825,
            "tail": 23.628,
            "timeGap": 2.939,
            "draft": 44.481,
            "boxed": 0.413,
            "lateral": 0.929,
            "reserve": 16.109,
            "slow": 1,
            "low": 0,
            "aiCount": 11,
            "pstat": null,
            "winner": "stalker",
            "closerRanks": [
              7,
              9
            ],
            "closerMargins": [
              5.226302365926618,
              20.150603920964933
            ],
            "playerMargin": null
          },
          {
            "n": 8,
            "half": 21.936,
            "late": 24.857,
            "tail": 33.116,
            "timeGap": 4.166,
            "draft": 57.95,
            "boxed": 0.948,
            "lateral": 0.976,
            "reserve": 12.669,
            "slow": 0,
            "low": 0,
            "aiCount": 11,
            "pstat": null,
            "winner": "closer",
            "closerRanks": [
              1,
              8
            ],
            "closerMargins": [
              0,
              20.47329589594471
            ],
            "playerMargin": null
          }
        ]
      },
      "om": {
        "half": 21.074333333333335,
        "tail": 23.962333333333333,
        "closerRank": 6.333333333333333,
        "closerMargin": 9.883600693420213,
        "playerRank": null,
        "playerMargin": null,
        "slow": 17,
        "reserve": 12.697666666666668,
        "draft": 55.90766666666667,
        "boxed": 0.14333333333333334
      },
      "nm": {
        "half": 17.128333333333334,
        "tail": 23.37166666666667,
        "closerRank": 7,
        "closerMargin": 11.344857320978027,
        "playerRank": null,
        "playerMargin": null,
        "slow": 2,
        "reserve": 14.272333333333336,
        "draft": 52.066,
        "boxed": 0.797
      }
    },
    {
      "goingOverride": "Y",
      "player": true,
      "old": {
        "core": {
          "holdRatio": 0.9899999999999999,
          "holdCost": 0.6474996769608475,
          "lane": 3.15,
          "refreshAccepted": true,
          "wheelCooldown": 0.4,
          "wheelCost": 0.8,
          "boost": 1.06,
          "duration": 0.66
        },
        "report": [
          {
            "n": 3,
            "half": 39.164,
            "late": 58.131,
            "tail": 20.933,
            "timeGap": 3.377,
            "draft": 54.545,
            "boxed": 0,
            "lateral": 0.588,
            "reserve": 12.377,
            "slow": 6,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 10,
              "at25": {
                "gap": 25.239,
                "energy": 90.324
              },
              "at50": {
                "gap": 41.243,
                "energy": 74.411
              },
              "at75": {
                "gap": 58.301,
                "energy": 55.968
              },
              "at200": {
                "gap": 62.435,
                "energy": 36.813
              },
              "draft": 0,
              "longestDraftFrames": 0,
              "attempts": 23,
              "success": 12,
              "minimumTapInterval": 0.4
            },
            "winner": "stalker",
            "closerRanks": [
              10,
              11
            ],
            "closerMargins": [
              17.973460940058086,
              20.933286005946435
            ],
            "playerMargin": 17.973460940058086
          },
          {
            "n": 5,
            "half": 21.593,
            "late": 32.491,
            "tail": 24.185,
            "timeGap": 3.864,
            "draft": 48.941,
            "boxed": 2.618,
            "lateral": 0.458,
            "reserve": 12.455,
            "slow": 3,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 4,
              "at25": {
                "gap": 13.775,
                "energy": 90.418
              },
              "at50": {
                "gap": 22.576,
                "energy": 76.184
              },
              "at75": {
                "gap": 33.33,
                "energy": 60.026
              },
              "at200": {
                "gap": 39.037,
                "energy": 46.588
              },
              "draft": 0,
              "longestDraftFrames": 0,
              "attempts": 22,
              "success": 11,
              "minimumTapInterval": 0.4
            },
            "winner": "stalker",
            "closerRanks": [
              4,
              11
            ],
            "closerMargins": [
              4.073111003771544,
              24.18465980176472
            ],
            "playerMargin": 4.073111003771544
          },
          {
            "n": 8,
            "half": 54.827,
            "late": 74.287,
            "tail": 34.628,
            "timeGap": 5.351,
            "draft": 59.143,
            "boxed": 0.017,
            "lateral": 0.754,
            "reserve": 12.381,
            "slow": 0,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 11,
              "at25": {
                "gap": 40.795,
                "energy": 89.366
              },
              "at50": {
                "gap": 56.631,
                "energy": 72.817
              },
              "at75": {
                "gap": 76.212,
                "energy": 53.538
              },
              "at200": {
                "gap": 94.167,
                "energy": 25.108
              },
              "draft": 0,
              "longestDraftFrames": 0,
              "attempts": 24,
              "success": 12,
              "minimumTapInterval": 0.4
            },
            "winner": "closer",
            "closerRanks": [
              1,
              11
            ],
            "closerMargins": [
              0,
              34.62798505905579
            ],
            "playerMargin": 34.62798505905579
          }
        ]
      },
      "next": {
        "core": {
          "holdRatio": 0.9901283316880553,
          "holdCost": 0.5185185185185185,
          "lane": 3.15,
          "refreshAccepted": true,
          "wheelCooldown": 0.4,
          "wheelCost": 0.65,
          "boost": 1.06,
          "duration": 0.714
        },
        "report": [
          {
            "n": 3,
            "half": 39.106,
            "late": 56.35,
            "tail": 19.507,
            "timeGap": 2.944,
            "draft": 43.384,
            "boxed": 0.051,
            "lateral": 0.392,
            "reserve": 13.019,
            "slow": 1,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 10,
              "at25": {
                "gap": 26.898,
                "energy": 92.095
              },
              "at50": {
                "gap": 41.083,
                "energy": 78.22
              },
              "at75": {
                "gap": 58.061,
                "energy": 61.798
              },
              "at200": {
                "gap": 62.819,
                "energy": 43.54
              },
              "draft": 0,
              "longestDraftFrames": 0,
              "attempts": 19,
              "success": 10,
              "minimumTapInterval": 0.4
            },
            "winner": "stalker",
            "closerRanks": [
              10,
              11
            ],
            "closerMargins": [
              17.559142990999483,
              19.507011325454865
            ],
            "playerMargin": 17.559142990999483
          },
          {
            "n": 5,
            "half": 22.789,
            "late": 32.239,
            "tail": 27.114,
            "timeGap": 3.657,
            "draft": 58.26,
            "boxed": 0.501,
            "lateral": 0.882,
            "reserve": 14.162,
            "slow": 3,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 7,
              "at25": {
                "gap": 14.754,
                "energy": 92.663
              },
              "at50": {
                "gap": 23.75,
                "energy": 82.511
              },
              "at75": {
                "gap": 32.898,
                "energy": 70.948
              },
              "at200": {
                "gap": 36.778,
                "energy": 57.849
              },
              "draft": 42.286,
              "longestDraftFrames": 100,
              "attempts": 19,
              "success": 10,
              "minimumTapInterval": 0.4
            },
            "winner": "stalker",
            "closerRanks": [
              7,
              10
            ],
            "closerMargins": [
              8.09892830521695,
              23.121799588324937
            ],
            "playerMargin": 8.09892830521695
          },
          {
            "n": 8,
            "half": 57.938,
            "late": 72.53,
            "tail": 52.627,
            "timeGap": 6.97,
            "draft": 48.864,
            "boxed": 0,
            "lateral": 0.252,
            "reserve": 12.882,
            "slow": 0,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 10,
              "at25": {
                "gap": 44.999,
                "energy": 92.273
              },
              "at50": {
                "gap": 59.057,
                "energy": 77.754
              },
              "at75": {
                "gap": 81.287,
                "energy": 60.477
              },
              "at200": {
                "gap": 92.119,
                "energy": 32.657
              },
              "draft": 5.042,
              "longestDraftFrames": 30,
              "attempts": 19,
              "success": 10,
              "minimumTapInterval": 0.4
            },
            "winner": "closer",
            "closerRanks": [
              1,
              10
            ],
            "closerMargins": [
              0,
              34.56008692789289
            ],
            "playerMargin": 34.56008692789289
          }
        ]
      },
      "om": {
        "half": 38.528,
        "tail": 26.581999999999997,
        "closerRank": 8,
        "closerMargin": 16.96541713509943,
        "playerRank": 8.333333333333334,
        "playerMargin": 18.891519000961807,
        "slow": 9,
        "reserve": 12.404333333333334,
        "draft": 54.20966666666667,
        "boxed": 0.8783333333333333
      },
      "nm": {
        "half": 39.94433333333333,
        "tail": 33.08266666666667,
        "closerRank": 8.166666666666666,
        "closerMargin": 17.14116152298152,
        "playerRank": 9,
        "playerMargin": 20.07271940803644,
        "slow": 4,
        "reserve": 13.354333333333335,
        "draft": 50.169333333333334,
        "boxed": 0.18400000000000002
      }
    }
  ],
  "gate": false,
  "count": 44
}
```
Run node tests/style-physics-2.7.cjs (16 races); field suite node tests/style-field-2.7.cjs [--player] (3 races; programmatic goingOverride supported).

## Candidate round 2 (final budget)
Change only closer gate, cruise, low-effort speed, acceleration, sustained push cost, burst strength and fade; not a new rank or stage bonus. Rerun four selected solo cells (front/front and closer/front, midfield, closer), six reconstructed fields and six equal-ability all-AI races (three paired cards: 1200 G,1600 Y,2000 Y). First-round remaining cells not re-run: changes limited to closer physics, so do not treat as a new complete tactical matrix. Total 60 simulations this dialogue, 2 rounds. Candidate 2 promotion gate includes improved wet fixed jockey margin/rank, no regression beyond thresholds in pack and closer margin, closer late faster than tested early or long sustained strategy, and equal-field closer margin. Gate false. The fixed jockey script is the earlier no-steering script, not actual user replay; tests insufficient for full game balance and real player feel. No further tuning this dialogue. V3 unchanged.

```json
{
  "mat": [
    {
      "style": "front",
      "tactic": "front",
      "time": 92.497,
      "energy": 7.76,
      "emptyAt": null,
      "at400": 39.93,
      "last400": 22.1,
      "peak": 18.979,
      "whips": 11
    },
    {
      "style": "closer",
      "tactic": "front",
      "time": 95.829,
      "energy": 0,
      "emptyAt": 1493.9,
      "at400": 26.82,
      "last400": 24.779,
      "peak": 19.7,
      "whips": 6
    },
    {
      "style": "closer",
      "tactic": "midfield",
      "time": 93.15,
      "energy": 0,
      "emptyAt": 1533.2,
      "at400": 43.58,
      "last400": 22.385,
      "peak": 19.7,
      "whips": 15
    },
    {
      "style": "closer",
      "tactic": "closer",
      "time": 93.283,
      "energy": 22.63,
      "emptyAt": null,
      "at400": 73.04,
      "last400": 20.477,
      "peak": 19.7,
      "whips": 14
    }
  ],
  "fields": [
    {
      "goingOverride": "GF",
      "player": false,
      "next": {
        "core": {
          "holdRatio": 0.9940769990128333,
          "holdCost": 0.5185185185185185,
          "lane": 3.15,
          "refreshAccepted": true,
          "wheelCooldown": 0.4,
          "wheelCost": 0.65,
          "boost": 1.06,
          "duration": 0.714
        },
        "report": [
          {
            "n": 3,
            "half": 14.085,
            "late": 14.538,
            "tail": 22.189,
            "timeGap": 2.759,
            "draft": 43.194,
            "boxed": 0.452,
            "lateral": 0.552,
            "reserve": 14.297,
            "slow": 2,
            "low": 0,
            "aiCount": 11,
            "pstat": null,
            "winner": "midfield",
            "closerRanks": [
              6,
              11
            ],
            "closerMargins": [
              8.273498706468567,
              22.188549533162696
            ],
            "playerMargin": null
          },
          {
            "n": 5,
            "half": 15.162,
            "late": 17.759,
            "tail": 23.513,
            "timeGap": 2.924,
            "draft": 47.727,
            "boxed": 0.266,
            "lateral": 0.986,
            "reserve": 16.528,
            "slow": 1,
            "low": 0,
            "aiCount": 11,
            "pstat": null,
            "winner": "stalker",
            "closerRanks": [
              7,
              9
            ],
            "closerMargins": [
              5.005887101628055,
              10.079880643496086
            ],
            "playerMargin": null
          },
          {
            "n": 8,
            "half": 21.868,
            "late": 24.857,
            "tail": 35.04,
            "timeGap": 4.499,
            "draft": 41.085,
            "boxed": 0.193,
            "lateral": 0.273,
            "reserve": 12.816,
            "slow": 1,
            "low": 0,
            "aiCount": 11,
            "pstat": null,
            "winner": "closer",
            "closerRanks": [
              1,
              4
            ],
            "closerMargins": [
              0,
              6.74782891597346
            ],
            "playerMargin": null
          }
        ]
      },
      "nm": {
        "half": 17.03833333333333,
        "tail": 26.913999999999998,
        "closerRank": 6.333333333333333,
        "closerMargin": 8.715940816788143,
        "playerRank": null,
        "playerMargin": null,
        "slow": 4,
        "reserve": 14.546999999999999,
        "draft": 44.002,
        "boxed": 0.3036666666666667
      }
    },
    {
      "goingOverride": "Y",
      "player": true,
      "next": {
        "core": {
          "holdRatio": 0.9940769990128333,
          "holdCost": 0.5185185185185185,
          "lane": 3.15,
          "refreshAccepted": true,
          "wheelCooldown": 0.4,
          "wheelCost": 0.65,
          "boost": 1.06,
          "duration": 0.714
        },
        "report": [
          {
            "n": 3,
            "half": 32.846,
            "late": 47.785,
            "tail": 17.802,
            "timeGap": 2.687,
            "draft": 34.672,
            "boxed": 0.051,
            "lateral": 0.588,
            "reserve": 12.994,
            "slow": 2,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 10,
              "at25": {
                "gap": 22.143,
                "energy": 92.45
              },
              "at50": {
                "gap": 34.265,
                "energy": 78.56
              },
              "at75": {
                "gap": 48.381,
                "energy": 61.797
              },
              "at200": {
                "gap": 52.248,
                "energy": 41.422
              },
              "draft": 0,
              "longestDraftFrames": 0,
              "attempts": 18,
              "success": 9,
              "minimumTapInterval": 0.4
            },
            "winner": "stalker",
            "closerRanks": [
              10,
              11
            ],
            "closerMargins": [
              12.707165582119263,
              17.80160950041003
            ],
            "playerMargin": 12.707165582119263
          },
          {
            "n": 5,
            "half": 17.364,
            "late": 24.86,
            "tail": 22.228,
            "timeGap": 3.303,
            "draft": 65.693,
            "boxed": 0.472,
            "lateral": 0.63,
            "reserve": 14.107,
            "slow": 0,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 6,
              "at25": {
                "gap": 10.987,
                "energy": 92.708
              },
              "at50": {
                "gap": 17.984,
                "energy": 80.894
              },
              "at75": {
                "gap": 23.867,
                "energy": 68.824
              },
              "at200": {
                "gap": 27.579,
                "energy": 54.235
              },
              "draft": 15.274,
              "longestDraftFrames": 28,
              "attempts": 20,
              "success": 11,
              "minimumTapInterval": 0.4
            },
            "winner": "stalker",
            "closerRanks": [
              6,
              9
            ],
            "closerMargins": [
              2.1230946789793586,
              15.686103077402338
            ],
            "playerMargin": 2.1230946789793586
          },
          {
            "n": 8,
            "half": 49.346,
            "late": 61.264,
            "tail": 57.381,
            "timeGap": 8.146,
            "draft": 55.35,
            "boxed": 0.035,
            "lateral": 0.49,
            "reserve": 12.85,
            "slow": 0,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 9,
              "at25": {
                "gap": 38.969,
                "energy": 92.395
              },
              "at50": {
                "gap": 50.172,
                "energy": 77.902
              },
              "at75": {
                "gap": 63.386,
                "energy": 60.116
              },
              "at200": {
                "gap": 92.657,
                "energy": 29.328
              },
              "draft": 10.339,
              "longestDraftFrames": 61,
              "attempts": 22,
              "success": 11,
              "minimumTapInterval": 0.4
            },
            "winner": "closer",
            "closerRanks": [
              1,
              9
            ],
            "closerMargins": [
              0,
              32.842410015306825
            ],
            "playerMargin": 32.842410015306825
          }
        ]
      },
      "nm": {
        "half": 33.185333333333325,
        "tail": 32.470333333333336,
        "closerRank": 7.666666666666667,
        "closerMargin": 13.52673047570297,
        "playerRank": 8.333333333333334,
        "playerMargin": 15.89089009213515,
        "slow": 2,
        "reserve": 13.317,
        "draft": 51.905,
        "boxed": 0.18600000000000003
      }
    }
  ],
  "equalOld": {
    "core": {
      "holdRatio": 0.9899999999999999,
      "holdCost": 0.6474996769608475,
      "lane": 3.15,
      "refreshAccepted": true,
      "wheelCooldown": 0.4,
      "wheelCost": 0.8,
      "boost": 1.06,
      "duration": 0.66
    },
    "report": [
      {
        "n": 101,
        "half": 25.323,
        "late": 27.325,
        "tail": 14.303,
        "timeGap": 1.779,
        "draft": 42.744,
        "boxed": 0,
        "lateral": 0.33,
        "reserve": 14.19,
        "slow": 5,
        "low": 0,
        "aiCount": 8,
        "pstat": null,
        "podium": [
          "closer",
          "front",
          "stalker"
        ],
        "winner": "closer",
        "closerRanks": [
          1,
          5
        ],
        "closerMargins": [
          0,
          6.756443184443663
        ],
        "playerMargin": null
      },
      {
        "n": 102,
        "half": 20.961,
        "late": 25.395,
        "tail": 11.731,
        "timeGap": 1.79,
        "draft": 39.72,
        "boxed": 0,
        "lateral": 0.468,
        "reserve": 12.495,
        "slow": 4,
        "low": 0,
        "aiCount": 8,
        "pstat": null,
        "podium": [
          "closer",
          "closer",
          "midfield"
        ],
        "winner": "closer",
        "closerRanks": [
          1,
          2
        ],
        "closerMargins": [
          0,
          0.5845859292695392
        ],
        "playerMargin": null
      },
      {
        "n": 103,
        "half": 28.885,
        "late": 18.329,
        "tail": 24.577,
        "timeGap": 4.078,
        "draft": 31.535,
        "boxed": 0,
        "lateral": 0.263,
        "reserve": 12.271,
        "slow": 1,
        "low": 0,
        "aiCount": 8,
        "pstat": null,
        "podium": [
          "closer",
          "midfield",
          "front"
        ],
        "winner": "closer",
        "closerRanks": [
          1,
          6
        ],
        "closerMargins": [
          0,
          18.937668228575443
        ],
        "playerMargin": null
      }
    ]
  },
  "equalNew": {
    "core": {
      "holdRatio": 0.9940769990128333,
      "holdCost": 0.5185185185185185,
      "lane": 3.15,
      "refreshAccepted": true,
      "wheelCooldown": 0.4,
      "wheelCost": 0.65,
      "boost": 1.06,
      "duration": 0.714
    },
    "report": [
      {
        "n": 101,
        "half": 18.088,
        "late": 18.644,
        "tail": 18.552,
        "timeGap": 2.307,
        "draft": 46.462,
        "boxed": 0.59,
        "lateral": 0.456,
        "reserve": 16.317,
        "slow": 1,
        "low": 0,
        "aiCount": 8,
        "pstat": null,
        "podium": [
          "closer",
          "midfield",
          "front"
        ],
        "winner": "closer",
        "closerRanks": [
          1,
          4
        ],
        "closerMargins": [
          0,
          2.058423888223144
        ],
        "playerMargin": null
      },
      {
        "n": 102,
        "half": 18.513,
        "late": 28.214,
        "tail": 20.051,
        "timeGap": 2.977,
        "draft": 37.527,
        "boxed": 0.109,
        "lateral": 0.247,
        "reserve": 12.959,
        "slow": 2,
        "low": 0,
        "aiCount": 8,
        "pstat": null,
        "podium": [
          "midfield",
          "closer",
          "closer"
        ],
        "winner": "midfield",
        "closerRanks": [
          2,
          3
        ],
        "closerMargins": [
          1.0206810141575378,
          3.778697458454919
        ],
        "playerMargin": null
      },
      {
        "n": 103,
        "half": 15.547,
        "late": 29.577,
        "tail": 26.46,
        "timeGap": 4.15,
        "draft": 30.9,
        "boxed": 0.044,
        "lateral": 0.525,
        "reserve": 12.739,
        "slow": 2,
        "low": 0,
        "aiCount": 8,
        "pstat": null,
        "podium": [
          "midfield",
          "closer",
          "closer"
        ],
        "winner": "midfield",
        "closerRanks": [
          2,
          3
        ],
        "closerMargins": [
          2.615130276207256,
          4.727500649037823
        ],
        "playerMargin": null
      }
    ]
  },
  "gate": false
}
```
