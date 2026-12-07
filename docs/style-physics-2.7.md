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

## Revised acceptance: tactical freedom, unchanged candidate 2
User clarified every strategy should have its uses; mandatory matching-style/fastest-tactic gate is retired. No runtime code or parameters changed. Keep historical results for audit. New diagnostic: three 1600m good-ground equal-stat fields (three fixed seeds, rotating draws), each under slow/normal/fast command intervention, for V2.6.3 and V2.7 candidate 2. Slow: first 40% front cruise, other styles hold; fast: first 40% front/stalker push, others default; normal: normal policy. These are test-only command scripts, not exact enforced race pace; verify actual leader sectional times. 24 additional single-probe trials, one seed, two alternative pace scripts for each style across three conditions. Probe overrides ONLY pace commands (existing AI lane/whip/attack decisions remain); probe action may change the actual field pace. No artificial speed or position. All outcomes are descriptive, not pass/fail by named style. No player/browser test; no wet/distance coverage in this batch; previous wet 2000m large margins still unresolved. 42 full races, batches <=9, 0 calibration rounds. Main and V3 unchanged. No Firebase.

```json
{
  "oldSummary": [
    {
      "pace": "slow",
      "lead400": 25.031,
      "lead800": 48.632,
      "half": 23.765,
      "tail": 10.188,
      "wins": [
        "closer",
        "midfield",
        "closer"
      ],
      "slow": 8,
      "styles": [
        {
          "style": "front",
          "rank": 5.833,
          "margin": 6.355,
          "top3": 1,
          "energy800": 68.242,
          "last400": 22.273,
          "energyFinish": 12.468
        },
        {
          "style": "stalker",
          "rank": 5.833,
          "margin": 6.145,
          "top3": 0,
          "energy800": 77.051,
          "last400": 21.588,
          "energyFinish": 14.188
        },
        {
          "style": "midfield",
          "rank": 3.833,
          "margin": 2.869,
          "top3": 3,
          "energy800": 79.772,
          "last400": 21.133,
          "energyFinish": 13.025
        },
        {
          "style": "closer",
          "rank": 2.5,
          "margin": 2.448,
          "top3": 5,
          "energy800": 80.052,
          "last400": 20.552,
          "energyFinish": 18.804
        }
      ]
    },
    {
      "pace": "normal",
      "lead400": 24.459,
      "lead800": 48.061,
      "half": 24.015,
      "tail": 17.369,
      "wins": [
        "closer",
        "midfield",
        "midfield"
      ],
      "slow": 6,
      "styles": [
        {
          "style": "front",
          "rank": 4.333,
          "margin": 8.749,
          "top3": 2,
          "energy800": 58.849,
          "last400": 22.838,
          "energyFinish": 12.423
        },
        {
          "style": "stalker",
          "rank": 5.667,
          "margin": 12.156,
          "top3": 1,
          "energy800": 63.254,
          "last400": 22.616,
          "energyFinish": 12.417
        },
        {
          "style": "midfield",
          "rank": 4.667,
          "margin": 8.789,
          "top3": 2,
          "energy800": 66.14,
          "last400": 22.007,
          "energyFinish": 12.736
        },
        {
          "style": "closer",
          "rank": 3.333,
          "margin": 5.492,
          "top3": 4,
          "energy800": 70.102,
          "last400": 21.142,
          "energyFinish": 14.172
        }
      ]
    },
    {
      "pace": "fast",
      "lead400": 23.561,
      "lead800": 46.346,
      "half": 31.617,
      "tail": 20.368,
      "wins": [
        "closer",
        "closer",
        "front"
      ],
      "slow": 1,
      "styles": [
        {
          "style": "front",
          "rank": 3.333,
          "margin": 5.769,
          "top3": 3,
          "energy800": 41.067,
          "last400": 23.5,
          "energyFinish": 12.358
        },
        {
          "style": "stalker",
          "rank": 3.667,
          "margin": 6.871,
          "top3": 3,
          "energy800": 41.584,
          "last400": 23.498,
          "energyFinish": 12.338
        },
        {
          "style": "midfield",
          "rank": 6.167,
          "margin": 13.911,
          "top3": 1,
          "energy800": 45.271,
          "last400": 23.512,
          "energyFinish": 12.372
        },
        {
          "style": "closer",
          "rank": 4.833,
          "margin": 11.22,
          "top3": 2,
          "energy800": 48.097,
          "last400": 22.953,
          "energyFinish": 12.213
        }
      ]
    }
  ],
  "newSummary": [
    {
      "pace": "slow",
      "lead400": 24.949,
      "lead800": 48.632,
      "half": 19.48,
      "tail": 16.808,
      "wins": [
        "midfield",
        "midfield",
        "midfield"
      ],
      "slow": 3,
      "styles": [
        {
          "style": "front",
          "rank": 5.833,
          "margin": 10.65,
          "top3": 0,
          "energy800": 67.529,
          "last400": 21.719,
          "energyFinish": 12.224
        },
        {
          "style": "stalker",
          "rank": 6.333,
          "margin": 12.068,
          "top3": 0,
          "energy800": 74.782,
          "last400": 21.226,
          "energyFinish": 17.871
        },
        {
          "style": "midfield",
          "rank": 2.833,
          "margin": 3.786,
          "top3": 4,
          "energy800": 80.615,
          "last400": 20.797,
          "energyFinish": 16.569
        },
        {
          "style": "closer",
          "rank": 3,
          "margin": 5.628,
          "top3": 5,
          "energy800": 85.343,
          "last400": 20.475,
          "energyFinish": 24.352
        }
      ]
    },
    {
      "pace": "normal",
      "lead400": 24.296,
      "lead800": 47.979,
      "half": 21.331,
      "tail": 21.772,
      "wins": [
        "midfield",
        "midfield",
        "closer"
      ],
      "slow": 5,
      "styles": [
        {
          "style": "front",
          "rank": 4.667,
          "margin": 12.658,
          "top3": 1,
          "energy800": 59.36,
          "last400": 22.371,
          "energyFinish": 12.123
        },
        {
          "style": "stalker",
          "rank": 6.833,
          "margin": 17.53,
          "top3": 0,
          "energy800": 62.055,
          "last400": 22.474,
          "energyFinish": 13.311
        },
        {
          "style": "midfield",
          "rank": 3,
          "margin": 6.144,
          "top3": 4,
          "energy800": 70.032,
          "last400": 21.526,
          "energyFinish": 13.991
        },
        {
          "style": "closer",
          "rank": 3.5,
          "margin": 7.794,
          "top3": 4,
          "energy800": 72.385,
          "last400": 21.039,
          "energyFinish": 14.349
        }
      ]
    },
    {
      "pace": "fast",
      "lead400": 23.316,
      "lead800": 46.06,
      "half": 27.221,
      "tail": 22.308,
      "wins": [
        "closer",
        "closer",
        "front"
      ],
      "slow": 2,
      "styles": [
        {
          "style": "front",
          "rank": 4.667,
          "margin": 11.181,
          "top3": 1,
          "energy800": 45.714,
          "last400": 23.238,
          "energyFinish": 12.164
        },
        {
          "style": "stalker",
          "rank": 6,
          "margin": 14.479,
          "top3": 1,
          "energy800": 44.764,
          "last400": 23.148,
          "energyFinish": 13.078
        },
        {
          "style": "midfield",
          "rank": 4.333,
          "margin": 10.672,
          "top3": 3,
          "energy800": 48.292,
          "last400": 22.664,
          "energyFinish": 14.041
        },
        {
          "style": "closer",
          "rank": 3,
          "margin": 6.153,
          "top3": 4,
          "energy800": 47.634,
          "last400": 21.618,
          "energyFinish": 11.912
        }
      ]
    }
  ],
  "baseline": [
    {
      "pace": "slow",
      "seed": 42,
      "lead400": 24.9899999999997,
      "lead800": 48.63249999999877,
      "half": 22.52,
      "late": 26.511,
      "tail": 10.073,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 94.152,
          "margin": 0,
          "energy800": 80.517,
          "energyFinish": 20.694,
          "last400": 20.407,
          "gap400": 10.854,
          "draft": 1.777,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 94.311,
          "margin": 1.278,
          "energy800": 81.979,
          "energyFinish": 22.437,
          "last400": 20.198,
          "gap400": 14.671,
          "draft": 29.114,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 3,
          "time": 94.406,
          "margin": 2.045,
          "energy800": 81.271,
          "energyFinish": 12.181,
          "last400": 20.784,
          "gap400": 16.748,
          "draft": 96.41,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 94.568,
          "margin": 3.349,
          "energy800": 69.131,
          "energyFinish": 12.322,
          "last400": 21.926,
          "gap400": 2.423,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 94.65,
          "margin": 4.005,
          "energy800": 69.57,
          "energyFinish": 13.251,
          "last400": 21.885,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 6,
          "time": 94.734,
          "margin": 4.683,
          "energy800": 78.057,
          "energyFinish": 12.39,
          "last400": 21.479,
          "gap400": 11.615,
          "draft": 0,
          "slow": true
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.765,
          "margin": 4.931,
          "energy800": 79.861,
          "energyFinish": 21.87,
          "last400": 21.02,
          "gap400": 10.943,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 95.405,
          "margin": 10.073,
          "energy800": 73.794,
          "energyFinish": 12.505,
          "last400": 22.15,
          "gap400": 11.312,
          "draft": 9.744,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "slow",
      "seed": 43,
      "lead400": 25.23499999999969,
      "lead800": 48.87749999999876,
      "half": 17.884,
      "late": 17.971,
      "tail": 11.838,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 93.883,
          "margin": 0,
          "energy800": 81.644,
          "energyFinish": 16.38,
          "last400": 20.506,
          "gap400": 4.52,
          "draft": 95.408,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 94.233,
          "margin": 2.736,
          "energy800": 83.736,
          "energyFinish": 29.839,
          "last400": 20.366,
          "gap400": 10.215,
          "draft": 97.97,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 94.533,
          "margin": 5.08,
          "energy800": 73.896,
          "energyFinish": 13.881,
          "last400": 20.666,
          "gap400": 16.292,
          "draft": 80.307,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 4,
          "time": 94.595,
          "margin": 5.567,
          "energy800": 78.01,
          "energyFinish": 12.258,
          "last400": 21.708,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 5,
          "time": 94.689,
          "margin": 6.303,
          "energy800": 75.904,
          "energyFinish": 13.815,
          "last400": 21.189,
          "gap400": 7.08,
          "draft": 27.551,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 6,
          "time": 94.694,
          "margin": 6.339,
          "energy800": 78.12,
          "energyFinish": 12.191,
          "last400": 21.317,
          "gap400": 10.756,
          "draft": 0,
          "slow": true
        },
        {
          "n": 1,
          "style": "front",
          "rank": 7,
          "time": 95.18,
          "margin": 10.135,
          "energy800": 69.34,
          "energyFinish": 12.319,
          "last400": 22.17,
          "gap400": 1.258,
          "draft": 0,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 8,
          "time": 95.397,
          "margin": 11.838,
          "energy800": 67.77,
          "energyFinish": 12.078,
          "last400": 22.387,
          "gap400": 3.42,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "slow",
      "seed": 44,
      "lead400": 24.867499999999705,
      "lead800": 48.38749999999878,
      "half": 30.891,
      "late": 31.194,
      "tail": 8.652,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 94.1,
          "margin": 0,
          "energy800": 81.914,
          "energyFinish": 13.91,
          "last400": 20.478,
          "gap400": 15.163,
          "draft": 74.235,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 2,
          "time": 94.114,
          "margin": 0.104,
          "energy800": 78.057,
          "energyFinish": 12.491,
          "last400": 21.104,
          "gap400": 13.587,
          "draft": 43.299,
          "slow": true
        },
        {
          "n": 5,
          "style": "front",
          "rank": 3,
          "time": 94.119,
          "margin": 0.15,
          "energy800": 71.399,
          "energyFinish": 12.557,
          "last400": 22.212,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 4,
          "time": 94.558,
          "margin": 3.575,
          "energy800": 79.377,
          "energyFinish": 12.578,
          "last400": 21.303,
          "gap400": 12.884,
          "draft": 2.564,
          "slow": true
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 5,
          "time": 94.618,
          "margin": 4.045,
          "energy800": 81.482,
          "energyFinish": 12.516,
          "last400": 21.608,
          "gap400": 18.196,
          "draft": 46.632,
          "slow": true
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 6,
          "time": 94.817,
          "margin": 5.594,
          "energy800": 78.269,
          "energyFinish": 12.065,
          "last400": 21.194,
          "gap400": 20.65,
          "draft": 41.388,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.922,
          "margin": 6.419,
          "energy800": 75.36,
          "energyFinish": 12.105,
          "last400": 22.157,
          "gap400": 13.192,
          "draft": 75.648,
          "slow": true
        },
        {
          "n": 1,
          "style": "front",
          "rank": 8,
          "time": 95.208,
          "margin": 8.652,
          "energy800": 62.242,
          "energyFinish": 12.278,
          "last400": 23.056,
          "gap400": 8.754,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "normal",
      "seed": 42,
      "lead400": 24.377499999999724,
      "lead800": 48.019999999998795,
      "half": 23.569,
      "late": 26.331,
      "tail": 19.543,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 93.696,
          "margin": 0,
          "energy800": 76.356,
          "energyFinish": 18.425,
          "last400": 20.318,
          "gap400": 15.881,
          "draft": 65.903,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 93.699,
          "margin": 0.029,
          "energy800": 76.329,
          "energyFinish": 17.481,
          "last400": 20.199,
          "gap400": 19.698,
          "draft": 100,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 3,
          "time": 94.598,
          "margin": 7.258,
          "energy800": 60.337,
          "energyFinish": 12.351,
          "last400": 22.568,
          "gap400": 0.522,
          "draft": 0,
          "slow": true
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 4,
          "time": 94.618,
          "margin": 7.418,
          "energy800": 67.465,
          "energyFinish": 12.166,
          "last400": 21.976,
          "gap400": 9.873,
          "draft": 100,
          "slow": true
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 94.677,
          "margin": 7.891,
          "energy800": 61.099,
          "energyFinish": 12.339,
          "last400": 22.525,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 6,
          "time": 94.752,
          "margin": 8.497,
          "energy800": 64.749,
          "energyFinish": 12.24,
          "last400": 21.865,
          "gap400": 15.791,
          "draft": 8.74,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 95.629,
          "margin": 15.543,
          "energy800": 64.236,
          "energyFinish": 12.552,
          "last400": 22.496,
          "gap400": 10.993,
          "draft": 0,
          "slow": true
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 96.126,
          "margin": 19.543,
          "energy800": 62.596,
          "energyFinish": 12.403,
          "last400": 23.116,
          "gap400": 21.032,
          "draft": 2.32,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "normal",
      "seed": 43,
      "lead400": 24.622499999999715,
      "lead800": 48.264999999998786,
      "half": 18.139,
      "late": 20.855,
      "tail": 17.61,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 93.968,
          "margin": 0,
          "energy800": 73.617,
          "energyFinish": 12.418,
          "last400": 21.325,
          "gap400": 10.219,
          "draft": 94.072,
          "slow": true
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 94.651,
          "margin": 4.455,
          "energy800": 65.445,
          "energyFinish": 12.057,
          "last400": 21.274,
          "gap400": 16.174,
          "draft": 17.903,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 3,
          "time": 94.917,
          "margin": 6.189,
          "energy800": 62.057,
          "energyFinish": 12.608,
          "last400": 22.642,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 4,
          "time": 95.462,
          "margin": 9.741,
          "energy800": 59.595,
          "energyFinish": 12.188,
          "last400": 22.452,
          "gap400": 13.397,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 95.497,
          "margin": 9.964,
          "energy800": 58.58,
          "energyFinish": 12.515,
          "last400": 23.099,
          "gap400": 0.505,
          "draft": 0,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 6,
          "time": 95.83,
          "margin": 12.138,
          "energy800": 56.913,
          "energyFinish": 12.62,
          "last400": 23.188,
          "gap400": 2.265,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 96.208,
          "margin": 14.602,
          "energy800": 59.882,
          "energyFinish": 12.557,
          "last400": 23.321,
          "gap400": 7.145,
          "draft": 0,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 8,
          "time": 96.67,
          "margin": 17.61,
          "energy800": 54.838,
          "energyFinish": 12.454,
          "last400": 23.292,
          "gap400": 17.342,
          "draft": 26.41,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "normal",
      "seed": 44,
      "lead400": 24.377499999999724,
      "lead800": 47.8974999999988,
      "half": 30.338,
      "late": 34.272,
      "tail": 14.953,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 93.674,
          "margin": 0,
          "energy800": 73.096,
          "energyFinish": 14.897,
          "last400": 20.664,
          "gap400": 17.023,
          "draft": 98.205,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 2,
          "time": 93.834,
          "margin": 1.231,
          "energy800": 61.589,
          "energyFinish": 12.467,
          "last400": 22.294,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 94.35,
          "margin": 5.172,
          "energy800": 77.399,
          "energyFinish": 12.236,
          "last400": 20.85,
          "gap400": 20.946,
          "draft": 95.918,
          "slow": true
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 4,
          "time": 94.417,
          "margin": 5.685,
          "energy800": 70.247,
          "energyFinish": 12.381,
          "last400": 20.917,
          "gap400": 25.361,
          "draft": 76.154,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 95.505,
          "margin": 14.011,
          "energy800": 54.577,
          "energyFinish": 12.245,
          "last400": 23.352,
          "gap400": 2.847,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 95.546,
          "margin": 14.325,
          "energy800": 60.815,
          "energyFinish": 12.162,
          "last400": 22.781,
          "gap400": 12.458,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 95.615,
          "margin": 14.857,
          "energy800": 65.07,
          "energyFinish": 12.458,
          "last400": 22.483,
          "gap400": 12.84,
          "draft": 4.326,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 95.628,
          "margin": 14.953,
          "energy800": 63.185,
          "energyFinish": 12.273,
          "last400": 22.618,
          "gap400": 21.809,
          "draft": 35.825,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "fast",
      "seed": 42,
      "lead400": 23.642499999999753,
      "lead800": 46.54999999999885,
      "half": 29.197,
      "late": 31.563,
      "tail": 19.93,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 93.689,
          "margin": 0,
          "energy800": 52.956,
          "energyFinish": 12.002,
          "last400": 22.272,
          "gap400": 20.245,
          "draft": 85.602,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 2,
          "time": 93.746,
          "margin": 0.385,
          "energy800": 50.14,
          "energyFinish": 12.234,
          "last400": 22.818,
          "gap400": 5.098,
          "draft": 100,
          "slow": true
        },
        {
          "n": 5,
          "style": "front",
          "rank": 3,
          "time": 93.953,
          "margin": 1.805,
          "energy800": 41.152,
          "energyFinish": 12.523,
          "last400": 23.148,
          "gap400": 2.81,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.999,
          "margin": 2.122,
          "energy800": 41.561,
          "energyFinish": 12.182,
          "last400": 23.317,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 5,
          "time": 95.161,
          "margin": 10.076,
          "energy800": 41.844,
          "energyFinish": 12.438,
          "last400": 23.621,
          "gap400": 5.083,
          "draft": 59.744,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 6,
          "time": 95.225,
          "margin": 10.515,
          "energy800": 46.246,
          "energyFinish": 12.049,
          "last400": 23.072,
          "gap400": 20.238,
          "draft": 0,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 7,
          "time": 95.392,
          "margin": 11.66,
          "energy800": 45.068,
          "energyFinish": 12.411,
          "last400": 23.73,
          "gap400": 16.067,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 96.6,
          "margin": 19.93,
          "energy800": 44.809,
          "energyFinish": 12.481,
          "last400": 24.08,
          "gap400": 19.165,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "fast",
      "seed": 43,
      "lead400": 23.519999999999758,
      "lead800": 46.30499999999886,
      "half": 36.78,
      "late": 49.413,
      "tail": 23.702,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 93.884,
          "margin": 0,
          "energy800": 50.097,
          "energyFinish": 12.201,
          "last400": 22.099,
          "gap400": 23.341,
          "draft": 51.688,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 2,
          "time": 94.127,
          "margin": 1.713,
          "energy800": 36.447,
          "energyFinish": 12.288,
          "last400": 23.69,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 3,
          "time": 94.923,
          "margin": 7.309,
          "energy800": 39.881,
          "energyFinish": 12.219,
          "last400": 23.873,
          "gap400": 7.682,
          "draft": 0,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 4,
          "time": 94.952,
          "margin": 7.511,
          "energy800": 46.491,
          "energyFinish": 12.215,
          "last400": 23.167,
          "gap400": 19.958,
          "draft": 1.813,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 5,
          "time": 95.191,
          "margin": 9.192,
          "energy800": 40.825,
          "energyFinish": 12.546,
          "last400": 23.528,
          "gap400": 9.902,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 95.464,
          "margin": 11.115,
          "energy800": 36.418,
          "energyFinish": 12.361,
          "last400": 24.169,
          "gap400": 7.287,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 7,
          "time": 95.793,
          "margin": 13.431,
          "energy800": 45.358,
          "energyFinish": 12.321,
          "last400": 23.641,
          "gap400": 19.753,
          "draft": 0,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 8,
          "time": 97.254,
          "margin": 23.702,
          "energy800": 45.034,
          "energyFinish": 12.256,
          "last400": 23.754,
          "gap400": 24.646,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "fast",
      "seed": 44,
      "lead400": 23.519999999999758,
      "lead800": 46.18249999999887,
      "half": 28.875,
      "late": 43.756,
      "tail": 17.471,
      "winner": "front",
      "per": [
        {
          "n": 5,
          "style": "front",
          "rank": 1,
          "time": 93.242,
          "margin": 0,
          "energy800": 41.679,
          "energyFinish": 12.057,
          "last400": 23.294,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 2,
          "time": 93.694,
          "margin": 3.179,
          "energy800": 48.7,
          "energyFinish": 12.48,
          "last400": 23.134,
          "gap400": 6.586,
          "draft": 99.738,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 3,
          "time": 95.156,
          "margin": 13.464,
          "energy800": 45.526,
          "energyFinish": 12.438,
          "last400": 23.249,
          "gap400": 18.656,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 95.259,
          "margin": 14.184,
          "energy800": 41.307,
          "energyFinish": 12.624,
          "last400": 23.841,
          "gap400": 8.675,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 5,
          "time": 95.34,
          "margin": 14.758,
          "energy800": 35.955,
          "energyFinish": 12.229,
          "last400": 23.555,
          "gap400": 6.507,
          "draft": 15.816,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 6,
          "time": 95.506,
          "margin": 15.921,
          "energy800": 46.28,
          "energyFinish": 12.266,
          "last400": 23.108,
          "gap400": 22.425,
          "draft": 0,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 7,
          "time": 95.685,
          "margin": 17.185,
          "energy800": 47.97,
          "energyFinish": 12.502,
          "last400": 23.41,
          "gap400": 21.851,
          "draft": 17.738,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 95.726,
          "margin": 17.471,
          "energy800": 44.376,
          "energyFinish": 12.365,
          "last400": 23.206,
          "gap400": 18.631,
          "draft": 17.092,
          "slow": false
        }
      ],
      "probeResult": null
    }
  ],
  "candidate": [
    {
      "pace": "slow",
      "seed": 42,
      "lead400": 24.867499999999705,
      "lead800": 48.509999999998776,
      "half": 20.669,
      "late": 11.746,
      "tail": 14.298,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.93,
          "margin": 0,
          "energy800": 80.729,
          "energyFinish": 15.822,
          "last400": 20.41,
          "gap400": 13.423,
          "draft": 63.969,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.496,
          "margin": 4.517,
          "energy800": 87.503,
          "energyFinish": 32.575,
          "last400": 20.609,
          "gap400": 4.685,
          "draft": 100,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 93.593,
          "margin": 5.285,
          "energy800": 87.192,
          "energyFinish": 35.626,
          "last400": 20.46,
          "gap400": 8.648,
          "draft": 93.35,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.81,
          "margin": 7.021,
          "energy800": 68.079,
          "energyFinish": 12.086,
          "last400": 21.29,
          "gap400": 2.203,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 94.01,
          "margin": 8.613,
          "energy800": 68.593,
          "energyFinish": 12.45,
          "last400": 21.368,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 6,
          "time": 94.085,
          "margin": 9.21,
          "energy800": 71.73,
          "energyFinish": 18.772,
          "last400": 20.953,
          "gap400": 15.702,
          "draft": 14.47,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 94.18,
          "margin": 9.964,
          "energy800": 72.593,
          "energyFinish": 13.008,
          "last400": 21.047,
          "gap400": 15.926,
          "draft": 52.455,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 94.723,
          "margin": 14.298,
          "energy800": 74.768,
          "energyFinish": 13.938,
          "last400": 22.081,
          "gap400": 18.636,
          "draft": 39.267,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "slow",
      "seed": 43,
      "lead400": 25.23499999999969,
      "lead800": 48.99999999999876,
      "half": 15.18,
      "late": 19.888,
      "tail": 15.494,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.873,
          "margin": 0,
          "energy800": 82.644,
          "energyFinish": 21.828,
          "last400": 20.353,
          "gap400": 4.207,
          "draft": 67.013,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 2,
          "time": 93.288,
          "margin": 3.335,
          "energy800": 83.836,
          "energyFinish": 18.608,
          "last400": 20.523,
          "gap400": 10.453,
          "draft": 88.281,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 93.655,
          "margin": 6.287,
          "energy800": 86.799,
          "energyFinish": 29.768,
          "last400": 20.4,
          "gap400": 3.351,
          "draft": 100,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 4,
          "time": 94.093,
          "margin": 9.812,
          "energy800": 81.163,
          "energyFinish": 28.504,
          "last400": 20.838,
          "gap400": 3.649,
          "draft": 100,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 5,
          "time": 94.238,
          "margin": 10.974,
          "energy800": 84.583,
          "energyFinish": 12.622,
          "last400": 20.738,
          "gap400": 8.806,
          "draft": 23.785,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 6,
          "time": 94.244,
          "margin": 11.02,
          "energy800": 68.319,
          "energyFinish": 12.314,
          "last400": 21.356,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 94.58,
          "margin": 13.724,
          "energy800": 74.787,
          "energyFinish": 16.518,
          "last400": 21.08,
          "gap400": 11.005,
          "draft": 28.462,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 8,
          "time": 94.8,
          "margin": 15.494,
          "energy800": 68.057,
          "energyFinish": 12.505,
          "last400": 21.79,
          "gap400": 2.14,
          "draft": 0,
          "slow": true
        }
      ],
      "probeResult": null
    },
    {
      "pace": "slow",
      "seed": 44,
      "lead400": 24.74499999999971,
      "lead800": 48.38749999999878,
      "half": 22.59,
      "late": 23.26,
      "tail": 20.631,
      "winner": "midfield",
      "per": [
        {
          "n": 3,
          "style": "midfield",
          "rank": 1,
          "time": 92.844,
          "margin": 0,
          "energy800": 79.833,
          "energyFinish": 14.9,
          "last400": 20.446,
          "gap400": 19.219,
          "draft": 57.743,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.158,
          "margin": 2.474,
          "energy800": 83.137,
          "energyFinish": 20.802,
          "last400": 20.393,
          "gap400": 9.144,
          "draft": 56.186,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 93.381,
          "margin": 4.233,
          "energy800": 82.843,
          "energyFinish": 14.721,
          "last400": 20.249,
          "gap400": 14.518,
          "draft": 30.848,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 4,
          "time": 93.489,
          "margin": 5.085,
          "energy800": 81.882,
          "energyFinish": 14.318,
          "last400": 20.969,
          "gap400": 13.874,
          "draft": 56.771,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 5,
          "time": 93.725,
          "margin": 6.94,
          "energy800": 69.105,
          "energyFinish": 12,
          "last400": 21.817,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 93.995,
          "margin": 9.064,
          "energy800": 75.261,
          "energyFinish": 17.202,
          "last400": 20.985,
          "gap400": 18.073,
          "draft": 28.756,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 7,
          "time": 94.725,
          "margin": 14.814,
          "energy800": 63.018,
          "energyFinish": 11.991,
          "last400": 22.695,
          "gap400": 8.766,
          "draft": 0,
          "slow": true
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 8,
          "time": 95.463,
          "margin": 20.631,
          "energy800": 73.16,
          "energyFinish": 13.223,
          "last400": 22.453,
          "gap400": 18.178,
          "draft": 29.793,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "normal",
      "seed": 42,
      "lead400": 24.25499999999973,
      "lead800": 47.8974999999988,
      "half": 21.156,
      "late": 15.662,
      "tail": 17.512,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.693,
          "margin": 0,
          "energy800": 72.483,
          "energyFinish": 13.871,
          "last400": 20.785,
          "gap400": 17.835,
          "draft": 89.005,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 93.029,
          "margin": 2.444,
          "energy800": 76.792,
          "energyFinish": 12.036,
          "last400": 20.387,
          "gap400": 17.748,
          "draft": 18.557,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 93.192,
          "margin": 3.625,
          "energy800": 73.419,
          "energyFinish": 16.804,
          "last400": 20.55,
          "gap400": 13.626,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.911,
          "margin": 8.842,
          "energy800": 61.202,
          "energyFinish": 12.147,
          "last400": 22.004,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 5,
          "style": "front",
          "rank": 5,
          "time": 94.227,
          "margin": 11.133,
          "energy800": 59.761,
          "energyFinish": 12.019,
          "last400": 22.32,
          "gap400": 1.07,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 6,
          "time": 94.261,
          "margin": 11.379,
          "energy800": 68.915,
          "energyFinish": 13.839,
          "last400": 22.109,
          "gap400": 19.678,
          "draft": 88.251,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.916,
          "margin": 16.129,
          "energy800": 60.938,
          "energyFinish": 13.245,
          "last400": 22.396,
          "gap400": 10.364,
          "draft": 15.385,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 95.107,
          "margin": 17.512,
          "energy800": 63.587,
          "energyFinish": 13.342,
          "last400": 22.464,
          "gap400": 14.1,
          "draft": 8.205,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "normal",
      "seed": 43,
      "lead400": 24.49999999999972,
      "lead800": 48.38749999999878,
      "half": 15.982,
      "late": 17.547,
      "tail": 25.855,
      "winner": "midfield",
      "per": [
        {
          "n": 3,
          "style": "midfield",
          "rank": 1,
          "time": 92.708,
          "margin": 0,
          "energy800": 72.326,
          "energyFinish": 13.859,
          "last400": 20.433,
          "gap400": 12.867,
          "draft": 89.351,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 2,
          "time": 93.456,
          "margin": 5.869,
          "energy800": 70.142,
          "energyFinish": 14.078,
          "last400": 21.304,
          "gap400": 10.846,
          "draft": 5.99,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 93.539,
          "margin": 6.515,
          "energy800": 79.429,
          "energyFinish": 21.632,
          "last400": 20.529,
          "gap400": 12.724,
          "draft": 75.703,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 4,
          "time": 93.701,
          "margin": 7.787,
          "energy800": 71.524,
          "energyFinish": 13.84,
          "last400": 21.058,
          "gap400": 4.218,
          "draft": 100,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 94.942,
          "margin": 17.521,
          "energy800": 60.871,
          "energyFinish": 12.063,
          "last400": 22.544,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 5,
          "style": "front",
          "rank": 6,
          "time": 95.094,
          "margin": 18.717,
          "energy800": 60.198,
          "energyFinish": 11.95,
          "last400": 22.574,
          "gap400": 1.285,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 95.719,
          "margin": 23.616,
          "energy800": 61.669,
          "energyFinish": 13.35,
          "last400": 22.831,
          "gap400": 9.012,
          "draft": 3.836,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 8,
          "time": 96.004,
          "margin": 25.855,
          "energy800": 63.29,
          "energyFinish": 11.965,
          "last400": 22.872,
          "gap400": 15.964,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "normal",
      "seed": 44,
      "lead400": 24.132499999999734,
      "lead800": 47.65249999999881,
      "half": 26.854,
      "late": 16.969,
      "tail": 21.949,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 92.951,
          "margin": 0,
          "energy800": 77.658,
          "energyFinish": 11.609,
          "last400": 20.431,
          "gap400": 18.57,
          "draft": 97.933,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 2,
          "time": 93.631,
          "margin": 5.474,
          "energy800": 66.598,
          "energyFinish": 14.144,
          "last400": 21.846,
          "gap400": 20.576,
          "draft": 30.263,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 3,
          "time": 93.648,
          "margin": 5.605,
          "energy800": 60.901,
          "energyFinish": 12.47,
          "last400": 21.985,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 4,
          "time": 93.986,
          "margin": 8.325,
          "energy800": 63.72,
          "energyFinish": 12.051,
          "last400": 21.466,
          "gap400": 22.902,
          "draft": 8.052,
          "slow": true
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 94.708,
          "margin": 14.131,
          "energy800": 53.225,
          "energyFinish": 12.086,
          "last400": 22.801,
          "gap400": 2.978,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 6,
          "time": 94.709,
          "margin": 14.142,
          "energy800": 69.73,
          "energyFinish": 14.153,
          "last400": 22.679,
          "gap400": 21.529,
          "draft": 46.073,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 95.212,
          "margin": 18.186,
          "energy800": 54.101,
          "energyFinish": 13.251,
          "last400": 22.937,
          "gap400": 12.759,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 8,
          "time": 95.68,
          "margin": 21.949,
          "energy800": 60.513,
          "energyFinish": 12.84,
          "last400": 23.16,
          "gap400": 15.943,
          "draft": 1.289,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "fast",
      "seed": 42,
      "lead400": 23.274999999999768,
      "lead800": 46.05999999999887,
      "half": 25.181,
      "late": 26.204,
      "tail": 27.261,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 91.836,
          "margin": 0,
          "energy800": 53.319,
          "energyFinish": 11.848,
          "last400": 20.664,
          "gap400": 21.544,
          "draft": 79.373,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 92.261,
          "margin": 3.415,
          "energy800": 44.003,
          "energyFinish": 12.032,
          "last400": 21.211,
          "gap400": 23.072,
          "draft": 44.882,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 3,
          "time": 92.652,
          "margin": 6.558,
          "energy800": 54.045,
          "energyFinish": 14.067,
          "last400": 22.214,
          "gap400": 26.522,
          "draft": 29.947,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.257,
          "margin": 11.429,
          "energy800": 45.606,
          "energyFinish": 12.207,
          "last400": 22.82,
          "gap400": 2.663,
          "draft": 0,
          "slow": true
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 93.668,
          "margin": 14.728,
          "energy800": 46.349,
          "energyFinish": 12.136,
          "last400": 23.475,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 94.263,
          "margin": 19.513,
          "energy800": 45.405,
          "energyFinish": 12.914,
          "last400": 23.213,
          "gap400": 11.329,
          "draft": 44.56,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.459,
          "margin": 21.089,
          "energy800": 46.183,
          "energyFinish": 12.979,
          "last400": 23.409,
          "gap400": 11.381,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 95.226,
          "margin": 27.261,
          "energy800": 45.126,
          "energyFinish": 14.06,
          "last400": 23.441,
          "gap400": 24.009,
          "draft": 8.269,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "fast",
      "seed": 43,
      "lead400": 23.519999999999758,
      "lead800": 46.30499999999886,
      "half": 28.305,
      "late": 33.084,
      "tail": 29.198,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 92.219,
          "margin": 0,
          "energy800": 45.869,
          "energyFinish": 11.957,
          "last400": 21.291,
          "gap400": 18.992,
          "draft": 47.368,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 2,
          "time": 93.491,
          "margin": 9.354,
          "energy800": 44.965,
          "energyFinish": 14.062,
          "last400": 22.441,
          "gap400": 17.183,
          "draft": 44.241,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 3,
          "time": 93.64,
          "margin": 10.453,
          "energy800": 41.316,
          "energyFinish": 13.002,
          "last400": 22.958,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 4,
          "time": 93.963,
          "margin": 12.83,
          "energy800": 45.667,
          "energyFinish": 13.775,
          "last400": 23.036,
          "gap400": 16.161,
          "draft": 44.357,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 94.252,
          "margin": 14.953,
          "energy800": 45.891,
          "energyFinish": 12.102,
          "last400": 23.447,
          "gap400": 1.266,
          "draft": 0,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 6,
          "time": 94.539,
          "margin": 17.061,
          "energy800": 45.45,
          "energyFinish": 12.212,
          "last400": 23.121,
          "gap400": 3.468,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 94.887,
          "margin": 19.618,
          "energy800": 40.572,
          "energyFinish": 13.098,
          "last400": 23.592,
          "gap400": 7.3,
          "draft": 15.206,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 8,
          "time": 96.189,
          "margin": 29.198,
          "energy800": 41.288,
          "energyFinish": 11.881,
          "last400": 23.547,
          "gap400": 19.936,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": null
    },
    {
      "pace": "fast",
      "seed": 44,
      "lead400": 23.152499999999772,
      "lead800": 45.81499999999888,
      "half": 28.178,
      "late": 31.503,
      "tail": 10.466,
      "winner": "front",
      "per": [
        {
          "n": 5,
          "style": "front",
          "rank": 1,
          "time": 93.05,
          "margin": 0,
          "energy800": 46.143,
          "energyFinish": 12.339,
          "last400": 22.98,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 93.136,
          "margin": 0.629,
          "energy800": 49.641,
          "energyFinish": 12.153,
          "last400": 21.228,
          "gap400": 26.268,
          "draft": 68.475,
          "slow": true
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 3,
          "time": 93.225,
          "margin": 1.286,
          "energy800": 53.611,
          "energyFinish": 14.334,
          "last400": 22.053,
          "gap400": 22.989,
          "draft": 85.901,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 4,
          "time": 93.551,
          "margin": 3.676,
          "energy800": 51.686,
          "energyFinish": 11.599,
          "last400": 21.766,
          "gap400": 25.464,
          "draft": 100,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 5,
          "time": 93.832,
          "margin": 5.735,
          "energy800": 49.829,
          "energyFinish": 13.439,
          "last400": 22.537,
          "gap400": 12.998,
          "draft": 100,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 6,
          "time": 93.97,
          "margin": 6.746,
          "energy800": 46.34,
          "energyFinish": 13.947,
          "last400": 22.797,
          "gap400": 24.05,
          "draft": 55.759,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 7,
          "time": 94.265,
          "margin": 8.914,
          "energy800": 44.842,
          "energyFinish": 11.989,
          "last400": 23.583,
          "gap400": 8.7,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 94.477,
          "margin": 10.466,
          "energy800": 45.281,
          "energyFinish": 13.038,
          "last400": 23.182,
          "gap400": 13.067,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": null
    }
  ],
  "probes": [
    {
      "pace": "slow",
      "seed": 42,
      "probe": 1,
      "strategy": "patient",
      "lead400": 24.9899999999997,
      "lead800": 48.63249999999877,
      "half": 17.84,
      "late": 14.58,
      "tail": 12.912,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 93.036,
          "margin": 0,
          "energy800": 81.467,
          "energyFinish": 14.625,
          "last400": 20.393,
          "gap400": 10.682,
          "draft": 15.844,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.492,
          "margin": 3.603,
          "energy800": 83.61,
          "energyFinish": 29.981,
          "last400": 20.605,
          "gap400": 2.08,
          "draft": 0.767,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 93.678,
          "margin": 5.069,
          "energy800": 88.616,
          "energyFinish": 39.39,
          "last400": 20.423,
          "gap400": 6.535,
          "draft": 100,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.716,
          "margin": 5.369,
          "energy800": 68.702,
          "energyFinish": 14.106,
          "last400": 20.951,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 5,
          "time": 93.776,
          "margin": 5.845,
          "energy800": 79.344,
          "energyFinish": 14.114,
          "last400": 20.766,
          "gap400": 16.673,
          "draft": 86.494,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 94.126,
          "margin": 8.606,
          "energy800": 76.101,
          "energyFinish": 22.943,
          "last400": 20.748,
          "gap400": 13.945,
          "draft": 73.008,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.245,
          "margin": 9.548,
          "energy800": 77.252,
          "energyFinish": 24.599,
          "last400": 20.99,
          "gap400": 13.709,
          "draft": 89.948,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 8,
          "time": 94.671,
          "margin": 12.912,
          "energy800": 73.797,
          "energyFinish": 12.357,
          "last400": 21.171,
          "gap400": 9.652,
          "draft": 47.449,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 1,
        "style": "front",
        "rank": 8,
        "time": 94.671,
        "margin": 12.912,
        "energy800": 73.797,
        "energyFinish": 12.357,
        "last400": 21.171,
        "gap400": 9.652,
        "draft": 47.449,
        "slow": false
      }
    },
    {
      "pace": "slow",
      "seed": 42,
      "probe": 1,
      "strategy": "proactive",
      "lead400": 24.25499999999973,
      "lead800": 48.019999999998795,
      "half": 29.626,
      "late": 25.719,
      "tail": 22.198,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.356,
          "margin": 0,
          "energy800": 76.621,
          "energyFinish": 15.171,
          "last400": 20.449,
          "gap400": 23.223,
          "draft": 57.256,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 92.846,
          "margin": 3.883,
          "energy800": 85.748,
          "energyFinish": 18.121,
          "last400": 20.204,
          "gap400": 18.789,
          "draft": 42.894,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 92.872,
          "margin": 4.086,
          "energy800": 77.504,
          "energyFinish": 14.23,
          "last400": 20.474,
          "gap400": 14.826,
          "draft": 22.739,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.097,
          "margin": 5.872,
          "energy800": 61.706,
          "energyFinish": 7.326,
          "last400": 21.802,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 5,
          "time": 93.682,
          "margin": 10.502,
          "energy800": 65.007,
          "energyFinish": 12.012,
          "last400": 22.142,
          "gap400": 12.344,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 6,
          "time": 93.93,
          "margin": 12.474,
          "energy800": 72.331,
          "energyFinish": 13.377,
          "last400": 21.41,
          "gap400": 25.63,
          "draft": 42.408,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 94.984,
          "margin": 20.826,
          "energy800": 71.534,
          "energyFinish": 13.101,
          "last400": 22.464,
          "gap400": 26.067,
          "draft": 5.759,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 95.158,
          "margin": 22.198,
          "energy800": 74.22,
          "energyFinish": 14.161,
          "last400": 22.883,
          "gap400": 28.777,
          "draft": 15.831,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 1,
        "style": "front",
        "rank": 4,
        "time": 93.097,
        "margin": 5.872,
        "energy800": 61.706,
        "energyFinish": 7.326,
        "last400": 21.802,
        "gap400": 0,
        "draft": 0,
        "slow": false
      }
    },
    {
      "pace": "slow",
      "seed": 42,
      "probe": 2,
      "strategy": "patient",
      "lead400": 24.867499999999705,
      "lead800": 48.509999999998776,
      "half": 23.366,
      "late": 20.736,
      "tail": 15.312,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.93,
          "margin": 0,
          "energy800": 80.729,
          "energyFinish": 15.822,
          "last400": 20.41,
          "gap400": 13.423,
          "draft": 63.969,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.496,
          "margin": 4.517,
          "energy800": 87.503,
          "energyFinish": 32.575,
          "last400": 20.609,
          "gap400": 4.685,
          "draft": 100,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 93.593,
          "margin": 5.285,
          "energy800": 87.192,
          "energyFinish": 35.626,
          "last400": 20.46,
          "gap400": 8.648,
          "draft": 93.35,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.81,
          "margin": 7.021,
          "energy800": 68.079,
          "energyFinish": 12.086,
          "last400": 21.29,
          "gap400": 2.203,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 94.01,
          "margin": 8.613,
          "energy800": 68.593,
          "energyFinish": 12.45,
          "last400": 21.368,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 94.18,
          "margin": 9.964,
          "energy800": 72.593,
          "energyFinish": 13.008,
          "last400": 21.047,
          "gap400": 15.926,
          "draft": 52.455,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 7,
          "time": 94.723,
          "margin": 14.298,
          "energy800": 74.768,
          "energyFinish": 13.938,
          "last400": 22.081,
          "gap400": 18.636,
          "draft": 39.267,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 8,
          "time": 94.851,
          "margin": 15.312,
          "energy800": 77.479,
          "energyFinish": 11.277,
          "last400": 21.228,
          "gap400": 15.702,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 2,
        "style": "stalker",
        "rank": 8,
        "time": 94.851,
        "margin": 15.312,
        "energy800": 77.479,
        "energyFinish": 11.277,
        "last400": 21.228,
        "gap400": 15.702,
        "draft": 0,
        "slow": false
      }
    },
    {
      "pace": "slow",
      "seed": 42,
      "probe": 2,
      "strategy": "proactive",
      "lead400": 24.867499999999705,
      "lead800": 48.509999999998776,
      "half": 17.895,
      "late": 18.532,
      "tail": 15.22,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.588,
          "margin": 0,
          "energy800": 78.869,
          "energyFinish": 18.341,
          "last400": 20.558,
          "gap400": 14.266,
          "draft": 64.644,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 93.416,
          "margin": 6.639,
          "energy800": 87.192,
          "energyFinish": 34.002,
          "last400": 20.283,
          "gap400": 9.524,
          "draft": 93.35,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 93.543,
          "margin": 7.659,
          "energy800": 87.503,
          "energyFinish": 34.46,
          "last400": 20.655,
          "gap400": 5.584,
          "draft": 100,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 4,
          "time": 93.543,
          "margin": 7.66,
          "energy800": 77.999,
          "energyFinish": 14.075,
          "last400": 21.023,
          "gap400": 18.026,
          "draft": 87.696,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 5,
          "time": 93.661,
          "margin": 8.604,
          "energy800": 68.079,
          "energyFinish": 12.523,
          "last400": 21.263,
          "gap400": 3.113,
          "draft": 0,
          "slow": true
        },
        {
          "n": 1,
          "style": "front",
          "rank": 6,
          "time": 93.761,
          "margin": 9.405,
          "energy800": 68.593,
          "energyFinish": 12.492,
          "last400": 21.363,
          "gap400": 0.921,
          "draft": 0,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 94.187,
          "margin": 12.82,
          "energy800": 71.534,
          "energyFinish": 13.13,
          "last400": 21.299,
          "gap400": 16.758,
          "draft": 7.273,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 8,
          "time": 94.486,
          "margin": 15.22,
          "energy800": 60.23,
          "energyFinish": 6.526,
          "last400": 21.966,
          "gap400": 0,
          "draft": 28.974,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 2,
        "style": "stalker",
        "rank": 8,
        "time": 94.486,
        "margin": 15.22,
        "energy800": 60.23,
        "energyFinish": 6.526,
        "last400": 21.966,
        "gap400": 0,
        "draft": 28.974,
        "slow": false
      }
    },
    {
      "pace": "slow",
      "seed": 42,
      "probe": 3,
      "strategy": "patient",
      "lead400": 24.867499999999705,
      "lead800": 48.509999999998776,
      "half": 29.146,
      "late": 22.36,
      "tail": 13.871,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.93,
          "margin": 0,
          "energy800": 80.729,
          "energyFinish": 15.822,
          "last400": 20.41,
          "gap400": 13.423,
          "draft": 63.969,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.499,
          "margin": 4.541,
          "energy800": 87.503,
          "energyFinish": 32.708,
          "last400": 20.612,
          "gap400": 4.685,
          "draft": 100,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 93.593,
          "margin": 5.285,
          "energy800": 87.192,
          "energyFinish": 36.479,
          "last400": 20.46,
          "gap400": 8.648,
          "draft": 93.35,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.81,
          "margin": 7.021,
          "energy800": 68.079,
          "energyFinish": 12.086,
          "last400": 21.29,
          "gap400": 2.203,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 5,
          "time": 94.007,
          "margin": 8.586,
          "energy800": 72.593,
          "energyFinish": 15.744,
          "last400": 20.874,
          "gap400": 15.926,
          "draft": 52.972,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 6,
          "time": 94.01,
          "margin": 8.613,
          "energy800": 68.593,
          "energyFinish": 12.45,
          "last400": 21.368,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.085,
          "margin": 9.21,
          "energy800": 71.73,
          "energyFinish": 18.772,
          "last400": 20.953,
          "gap400": 15.702,
          "draft": 14.47,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 94.67,
          "margin": 13.871,
          "energy800": 81.295,
          "energyFinish": 11.866,
          "last400": 20.925,
          "gap400": 18.636,
          "draft": 5.115,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 3,
        "style": "midfield",
        "rank": 8,
        "time": 94.67,
        "margin": 13.871,
        "energy800": 81.295,
        "energyFinish": 11.866,
        "last400": 20.925,
        "gap400": 18.636,
        "draft": 5.115,
        "slow": false
      }
    },
    {
      "pace": "slow",
      "seed": 42,
      "probe": 3,
      "strategy": "proactive",
      "lead400": 24.867499999999705,
      "lead800": 48.509999999998776,
      "half": 16.422,
      "late": 12.632,
      "tail": 19.626,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.93,
          "margin": 0,
          "energy800": 80.729,
          "energyFinish": 15.822,
          "last400": 20.41,
          "gap400": 13.423,
          "draft": 63.969,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.499,
          "margin": 4.541,
          "energy800": 87.503,
          "energyFinish": 32.708,
          "last400": 20.612,
          "gap400": 4.685,
          "draft": 100,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 93.593,
          "margin": 5.285,
          "energy800": 87.192,
          "energyFinish": 35.626,
          "last400": 20.46,
          "gap400": 8.648,
          "draft": 93.35,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.81,
          "margin": 7.021,
          "energy800": 68.079,
          "energyFinish": 12.086,
          "last400": 21.29,
          "gap400": 2.203,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 94.01,
          "margin": 8.613,
          "energy800": 68.593,
          "energyFinish": 12.45,
          "last400": 21.368,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 94.18,
          "margin": 9.964,
          "energy800": 72.593,
          "energyFinish": 13.008,
          "last400": 21.047,
          "gap400": 15.926,
          "draft": 52.455,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.253,
          "margin": 10.545,
          "energy800": 73.529,
          "energyFinish": 12.878,
          "last400": 20.998,
          "gap400": 15.702,
          "draft": 55.67,
          "slow": true
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 95.392,
          "margin": 19.626,
          "energy800": 66.705,
          "energyFinish": 3.185,
          "last400": 22.749,
          "gap400": 4.034,
          "draft": 46.787,
          "slow": true
        }
      ],
      "probeResult": {
        "n": 3,
        "style": "midfield",
        "rank": 8,
        "time": 95.392,
        "margin": 19.626,
        "energy800": 66.705,
        "energyFinish": 3.185,
        "last400": 22.749,
        "gap400": 4.034,
        "draft": 46.787,
        "slow": true
      }
    },
    {
      "pace": "slow",
      "seed": 42,
      "probe": 4,
      "strategy": "patient",
      "lead400": 24.867499999999705,
      "lead800": 48.509999999998776,
      "half": 20.669,
      "late": 11.894,
      "tail": 13.896,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.925,
          "margin": 0,
          "energy800": 80.729,
          "energyFinish": 15.771,
          "last400": 20.405,
          "gap400": 13.423,
          "draft": 63.969,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.496,
          "margin": 4.553,
          "energy800": 87.503,
          "energyFinish": 32.553,
          "last400": 20.609,
          "gap400": 4.685,
          "draft": 100,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 93.538,
          "margin": 4.886,
          "energy800": 86.775,
          "energyFinish": 34.079,
          "last400": 20.405,
          "gap400": 8.648,
          "draft": 95.652,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.81,
          "margin": 7.058,
          "energy800": 68.079,
          "energyFinish": 12.086,
          "last400": 21.29,
          "gap400": 2.203,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 94.01,
          "margin": 8.649,
          "energy800": 68.593,
          "energyFinish": 12.45,
          "last400": 21.368,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 6,
          "time": 94.085,
          "margin": 9.242,
          "energy800": 71.73,
          "energyFinish": 17.064,
          "last400": 20.952,
          "gap400": 15.702,
          "draft": 3.101,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 94.117,
          "margin": 9.503,
          "energy800": 72.593,
          "energyFinish": 13.715,
          "last400": 20.985,
          "gap400": 15.926,
          "draft": 51.938,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 94.669,
          "margin": 13.896,
          "energy800": 74.768,
          "energyFinish": 13.994,
          "last400": 22.026,
          "gap400": 18.636,
          "draft": 39.267,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 4,
        "style": "closer",
        "rank": 3,
        "time": 93.538,
        "margin": 4.886,
        "energy800": 86.775,
        "energyFinish": 34.079,
        "last400": 20.405,
        "gap400": 8.648,
        "draft": 95.652,
        "slow": false
      }
    },
    {
      "pace": "slow",
      "seed": 42,
      "probe": 4,
      "strategy": "proactive",
      "lead400": 24.74499999999971,
      "lead800": 48.264999999998786,
      "half": 23.981,
      "late": 17.152,
      "tail": 33.75,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.247,
          "margin": 0,
          "energy800": 77.518,
          "energyFinish": 14.417,
          "last400": 20.584,
          "gap400": 16.504,
          "draft": 24.734,
          "slow": true
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.175,
          "margin": 6.911,
          "energy800": 87.503,
          "energyFinish": 29.021,
          "last400": 20.532,
          "gap400": 7.671,
          "draft": 92.802,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 3,
          "time": 93.621,
          "margin": 10.233,
          "energy800": 71.015,
          "energyFinish": 12.886,
          "last400": 21.101,
          "gap400": 18.803,
          "draft": 39.005,
          "slow": true
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.632,
          "margin": 10.321,
          "energy800": 66.957,
          "energyFinish": 11.986,
          "last400": 21.725,
          "gap400": 5.17,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 93.684,
          "margin": 10.705,
          "energy800": 66.927,
          "energyFinish": 12.257,
          "last400": 21.776,
          "gap400": 2.948,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 94.766,
          "margin": 18.762,
          "energy800": 71.534,
          "energyFinish": 13.304,
          "last400": 22.246,
          "gap400": 19.026,
          "draft": 30.628,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 7,
          "time": 95.104,
          "margin": 21.277,
          "energy800": 72.834,
          "energyFinish": 14.088,
          "last400": 23.074,
          "gap400": 21.793,
          "draft": 5.836,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 8,
          "time": 96.778,
          "margin": 33.75,
          "energy800": 56.496,
          "energyFinish": 0,
          "last400": 24.993,
          "gap400": 0,
          "draft": 0,
          "slow": true
        }
      ],
      "probeResult": {
        "n": 4,
        "style": "closer",
        "rank": 8,
        "time": 96.778,
        "margin": 33.75,
        "energy800": 56.496,
        "energyFinish": 0,
        "last400": 24.993,
        "gap400": 0,
        "draft": 0,
        "slow": true
      }
    },
    {
      "pace": "normal",
      "seed": 42,
      "probe": 1,
      "strategy": "patient",
      "lead400": 24.74499999999971,
      "lead800": 48.509999999998776,
      "half": 20.215,
      "late": 28.155,
      "tail": 20.801,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.531,
          "margin": 0,
          "energy800": 73.185,
          "energyFinish": 13.909,
          "last400": 20.623,
          "gap400": 9.374,
          "draft": 87.173,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.204,
          "margin": 5.277,
          "energy800": 73.334,
          "energyFinish": 13.844,
          "last400": 20.561,
          "gap400": 4.801,
          "draft": 2.564,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 93.461,
          "margin": 7.29,
          "energy800": 81.695,
          "energyFinish": 27.099,
          "last400": 20.451,
          "gap400": 9.328,
          "draft": 95.396,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 4,
          "time": 93.811,
          "margin": 10.032,
          "energy800": 63.486,
          "energyFinish": 15.44,
          "last400": 20.923,
          "gap400": 5.776,
          "draft": 54.476,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 5,
          "time": 94.137,
          "margin": 12.594,
          "energy800": 71.796,
          "energyFinish": 13.82,
          "last400": 21.495,
          "gap400": 14.924,
          "draft": 82.078,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 6,
          "time": 94.206,
          "margin": 13.135,
          "energy800": 62.06,
          "energyFinish": 12.558,
          "last400": 21.931,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 1,
          "style": "front",
          "rank": 7,
          "time": 94.652,
          "margin": 16.626,
          "energy800": 73.903,
          "energyFinish": 13.388,
          "last400": 21.152,
          "gap400": 14.498,
          "draft": 45.663,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 95.185,
          "margin": 20.801,
          "energy800": 69.997,
          "energyFinish": 13.297,
          "last400": 22.175,
          "gap400": 5.702,
          "draft": 74.046,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 1,
        "style": "front",
        "rank": 7,
        "time": 94.652,
        "margin": 16.626,
        "energy800": 73.903,
        "energyFinish": 13.388,
        "last400": 21.152,
        "gap400": 14.498,
        "draft": 45.663,
        "slow": false
      }
    },
    {
      "pace": "normal",
      "seed": 42,
      "probe": 1,
      "strategy": "proactive",
      "lead400": 24.25499999999973,
      "lead800": 48.019999999998795,
      "half": 20.332,
      "late": 26.425,
      "tail": 18.135,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.617,
          "margin": 0,
          "energy800": 72.609,
          "energyFinish": 13.758,
          "last400": 20.71,
          "gap400": 16.826,
          "draft": 87.173,
          "slow": true
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 92.694,
          "margin": 0.556,
          "energy800": 73.419,
          "energyFinish": 16.7,
          "last400": 20.419,
          "gap400": 12.644,
          "draft": 0,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 92.884,
          "margin": 1.945,
          "energy800": 76.792,
          "energyFinish": 12.13,
          "last400": 20.242,
          "gap400": 16.766,
          "draft": 22.938,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.095,
          "margin": 3.483,
          "energy800": 61.706,
          "energyFinish": 7.579,
          "last400": 21.8,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 5,
          "time": 93.896,
          "margin": 9.321,
          "energy800": 60.013,
          "energyFinish": 12.274,
          "last400": 22.356,
          "gap400": 1.03,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 6,
          "time": 93.928,
          "margin": 9.552,
          "energy800": 69.278,
          "energyFinish": 13.613,
          "last400": 21.53,
          "gap400": 20.444,
          "draft": 87.76,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.717,
          "margin": 15.305,
          "energy800": 61.206,
          "energyFinish": 13.129,
          "last400": 22.197,
          "gap400": 11.017,
          "draft": 26.221,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 95.105,
          "margin": 18.135,
          "energy800": 63.842,
          "energyFinish": 13.238,
          "last400": 22.462,
          "gap400": 13.119,
          "draft": 24.872,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 1,
        "style": "front",
        "rank": 4,
        "time": 93.095,
        "margin": 3.483,
        "energy800": 61.706,
        "energyFinish": 7.579,
        "last400": 21.8,
        "gap400": 0,
        "draft": 0,
        "slow": false
      }
    },
    {
      "pace": "normal",
      "seed": 42,
      "probe": 2,
      "strategy": "patient",
      "lead400": 24.25499999999973,
      "lead800": 47.8974999999988,
      "half": 32.509,
      "late": 23.611,
      "tail": 16.643,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.64,
          "margin": 0,
          "energy800": 72.093,
          "energyFinish": 13.994,
          "last400": 20.732,
          "gap400": 17.807,
          "draft": 87.173,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 93.001,
          "margin": 2.829,
          "energy800": 79.255,
          "energyFinish": 16.499,
          "last400": 20.358,
          "gap400": 17.748,
          "draft": 97.423,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 93.115,
          "margin": 3.728,
          "energy800": 73.419,
          "energyFinish": 15.578,
          "last400": 20.595,
          "gap400": 13.626,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.911,
          "margin": 9.969,
          "energy800": 61.202,
          "energyFinish": 12.147,
          "last400": 22.004,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 5,
          "style": "front",
          "rank": 5,
          "time": 94.198,
          "margin": 12.214,
          "energy800": 59.761,
          "energyFinish": 12.138,
          "last400": 22.29,
          "gap400": 1.07,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 6,
          "time": 94.464,
          "margin": 14.3,
          "energy800": 79.991,
          "energyFinish": 10.197,
          "last400": 21.209,
          "gap400": 26.612,
          "draft": 43.814,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 94.756,
          "margin": 16.593,
          "energy800": 65.822,
          "energyFinish": 13.354,
          "last400": 22.236,
          "gap400": 10.491,
          "draft": 75.897,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 94.763,
          "margin": 16.643,
          "energy800": 66.393,
          "energyFinish": 13.951,
          "last400": 22.61,
          "gap400": 19.389,
          "draft": 88.251,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 2,
        "style": "stalker",
        "rank": 6,
        "time": 94.464,
        "margin": 14.3,
        "energy800": 79.991,
        "energyFinish": 10.197,
        "last400": 21.209,
        "gap400": 26.612,
        "draft": 43.814,
        "slow": true
      }
    },
    {
      "pace": "normal",
      "seed": 42,
      "probe": 2,
      "strategy": "proactive",
      "lead400": 24.25499999999973,
      "lead800": 47.8974999999988,
      "half": 21.525,
      "late": 15.177,
      "tail": 18.504,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.673,
          "margin": 0,
          "energy800": 73.172,
          "energyFinish": 14.154,
          "last400": 20.766,
          "gap400": 18.299,
          "draft": 88.976,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 92.992,
          "margin": 2.316,
          "energy800": 76.792,
          "energyFinish": 11.951,
          "last400": 20.349,
          "gap400": 17.748,
          "draft": 18.557,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 93.122,
          "margin": 3.262,
          "energy800": 73.419,
          "energyFinish": 15.54,
          "last400": 20.602,
          "gap400": 13.626,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.907,
          "margin": 8.972,
          "energy800": 61.202,
          "energyFinish": 12.16,
          "last400": 21.999,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 5,
          "time": 93.941,
          "margin": 9.222,
          "energy800": 65.191,
          "energyFinish": 7.171,
          "last400": 21.789,
          "gap400": 9.954,
          "draft": 22.165,
          "slow": true
        },
        {
          "n": 5,
          "style": "front",
          "rank": 6,
          "time": 94.223,
          "margin": 11.27,
          "energy800": 59.761,
          "energyFinish": 12.478,
          "last400": 22.316,
          "gap400": 1.07,
          "draft": 0,
          "slow": true
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 7,
          "time": 94.283,
          "margin": 11.709,
          "energy800": 69.459,
          "energyFinish": 13.85,
          "last400": 22.008,
          "gap400": 19.467,
          "draft": 88.021,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 95.218,
          "margin": 18.504,
          "energy800": 63.587,
          "energyFinish": 13.192,
          "last400": 22.575,
          "gap400": 14.1,
          "draft": 10,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 2,
        "style": "stalker",
        "rank": 5,
        "time": 93.941,
        "margin": 9.222,
        "energy800": 65.191,
        "energyFinish": 7.171,
        "last400": 21.789,
        "gap400": 9.954,
        "draft": 22.165,
        "slow": true
      }
    },
    {
      "pace": "normal",
      "seed": 42,
      "probe": 3,
      "strategy": "patient",
      "lead400": 24.25499999999973,
      "lead800": 47.8974999999988,
      "half": 35.609,
      "late": 17.968,
      "tail": 17.512,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.693,
          "margin": 0,
          "energy800": 72.483,
          "energyFinish": 13.871,
          "last400": 20.785,
          "gap400": 17.835,
          "draft": 89.005,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 92.983,
          "margin": 2.106,
          "energy800": 76.792,
          "energyFinish": 12.491,
          "last400": 20.34,
          "gap400": 17.748,
          "draft": 18.557,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 93.324,
          "margin": 4.577,
          "energy800": 73.419,
          "energyFinish": 16.798,
          "last400": 20.681,
          "gap400": 13.626,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 4,
          "time": 93.344,
          "margin": 4.727,
          "energy800": 82.169,
          "energyFinish": 27.01,
          "last400": 20.457,
          "gap400": 28.027,
          "draft": 29.351,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 93.87,
          "margin": 8.544,
          "energy800": 61.202,
          "energyFinish": 12.07,
          "last400": 21.963,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 5,
          "style": "front",
          "rank": 6,
          "time": 94.197,
          "margin": 10.91,
          "energy800": 59.761,
          "energyFinish": 12.02,
          "last400": 22.289,
          "gap400": 1.07,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.916,
          "margin": 16.129,
          "energy800": 60.938,
          "energyFinish": 13.245,
          "last400": 22.396,
          "gap400": 10.364,
          "draft": 15.385,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 95.107,
          "margin": 17.512,
          "energy800": 63.587,
          "energyFinish": 13.342,
          "last400": 22.464,
          "gap400": 14.1,
          "draft": 8.205,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 3,
        "style": "midfield",
        "rank": 4,
        "time": 93.344,
        "margin": 4.727,
        "energy800": 82.169,
        "energyFinish": 27.01,
        "last400": 20.457,
        "gap400": 28.027,
        "draft": 29.351,
        "slow": false
      }
    },
    {
      "pace": "normal",
      "seed": 42,
      "probe": 3,
      "strategy": "proactive",
      "lead400": 24.25499999999973,
      "lead800": 47.8974999999988,
      "half": 24.056,
      "late": 15.953,
      "tail": 19.136,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.693,
          "margin": 0,
          "energy800": 72.483,
          "energyFinish": 13.871,
          "last400": 20.785,
          "gap400": 17.835,
          "draft": 89.005,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 92.925,
          "margin": 1.686,
          "energy800": 79.904,
          "energyFinish": 13.542,
          "last400": 20.283,
          "gap400": 18.682,
          "draft": 29.716,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 93.192,
          "margin": 3.625,
          "energy800": 73.419,
          "energyFinish": 16.804,
          "last400": 20.55,
          "gap400": 13.626,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.911,
          "margin": 8.842,
          "energy800": 61.202,
          "energyFinish": 12.147,
          "last400": 22.004,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 5,
          "style": "front",
          "rank": 5,
          "time": 94.101,
          "margin": 10.221,
          "energy800": 59.761,
          "energyFinish": 12.196,
          "last400": 22.194,
          "gap400": 1.07,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 6,
          "time": 94.916,
          "margin": 16.129,
          "energy800": 60.938,
          "energyFinish": 13.245,
          "last400": 22.396,
          "gap400": 10.364,
          "draft": 15.385,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 7,
          "time": 95.071,
          "margin": 17.252,
          "energy800": 66.325,
          "energyFinish": 3.217,
          "last400": 22.551,
          "gap400": 15.996,
          "draft": 36.34,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 95.33,
          "margin": 19.136,
          "energy800": 63.587,
          "energyFinish": 13.278,
          "last400": 22.688,
          "gap400": 14.1,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 3,
        "style": "midfield",
        "rank": 7,
        "time": 95.071,
        "margin": 17.252,
        "energy800": 66.325,
        "energyFinish": 3.217,
        "last400": 22.551,
        "gap400": 15.996,
        "draft": 36.34,
        "slow": true
      }
    },
    {
      "pace": "normal",
      "seed": 42,
      "probe": 4,
      "strategy": "patient",
      "lead400": 24.25499999999973,
      "lead800": 47.8974999999988,
      "half": 21.156,
      "late": 20.688,
      "tail": 19.136,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.693,
          "margin": 0,
          "energy800": 72.483,
          "energyFinish": 13.871,
          "last400": 20.785,
          "gap400": 17.835,
          "draft": 89.005,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 93.169,
          "margin": 3.457,
          "energy800": 86.531,
          "energyFinish": 18.372,
          "last400": 20.282,
          "gap400": 19.914,
          "draft": 50.9,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 3,
          "time": 93.255,
          "margin": 4.077,
          "energy800": 73.419,
          "energyFinish": 16.708,
          "last400": 20.612,
          "gap400": 13.626,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.922,
          "margin": 8.917,
          "energy800": 61.202,
          "energyFinish": 12.46,
          "last400": 22.014,
          "gap400": 0,
          "draft": 0,
          "slow": true
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 5,
          "time": 94.111,
          "margin": 10.291,
          "energy800": 68.915,
          "energyFinish": 13.786,
          "last400": 21.959,
          "gap400": 19.678,
          "draft": 88.251,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 6,
          "time": 94.227,
          "margin": 11.133,
          "energy800": 59.761,
          "energyFinish": 12.019,
          "last400": 22.32,
          "gap400": 1.07,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.916,
          "margin": 16.129,
          "energy800": 60.938,
          "energyFinish": 13.245,
          "last400": 22.396,
          "gap400": 10.364,
          "draft": 15.385,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 95.33,
          "margin": 19.136,
          "energy800": 63.587,
          "energyFinish": 13.278,
          "last400": 22.688,
          "gap400": 14.1,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 4,
        "style": "closer",
        "rank": 2,
        "time": 93.169,
        "margin": 3.457,
        "energy800": 86.531,
        "energyFinish": 18.372,
        "last400": 20.282,
        "gap400": 19.914,
        "draft": 50.9,
        "slow": false
      }
    },
    {
      "pace": "normal",
      "seed": 42,
      "probe": 4,
      "strategy": "proactive",
      "lead400": 24.25499999999973,
      "lead800": 47.8974999999988,
      "half": 15.283,
      "late": 17.823,
      "tail": 14.163,
      "winner": "midfield",
      "per": [
        {
          "n": 7,
          "style": "midfield",
          "rank": 1,
          "time": 92.942,
          "margin": 0,
          "energy800": 64.466,
          "energyFinish": 13.91,
          "last400": 21.402,
          "gap400": 16.736,
          "draft": 11.873,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.062,
          "margin": 0.879,
          "energy800": 73.419,
          "energyFinish": 14.036,
          "last400": 20.542,
          "gap400": 13.626,
          "draft": 0,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 3,
          "time": 93.839,
          "margin": 6.597,
          "energy800": 59.665,
          "energyFinish": 12.301,
          "last400": 21.931,
          "gap400": 1.07,
          "draft": 0,
          "slow": true
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.853,
          "margin": 6.702,
          "energy800": 61.202,
          "energyFinish": 12.09,
          "last400": 22.068,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 5,
          "time": 94.15,
          "margin": 8.888,
          "energy800": 65.105,
          "energyFinish": 13.78,
          "last400": 22.12,
          "gap400": 16.989,
          "draft": 100,
          "slow": true
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 6,
          "time": 94.289,
          "margin": 9.913,
          "energy800": 60.251,
          "energyFinish": 13.14,
          "last400": 22.014,
          "gap400": 13.97,
          "draft": 4.134,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 7,
          "time": 94.29,
          "margin": 9.918,
          "energy800": 66.374,
          "energyFinish": 0,
          "last400": 22.382,
          "gap400": 7.442,
          "draft": 85.271,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 94.867,
          "margin": 14.163,
          "energy800": 66.524,
          "energyFinish": 12.854,
          "last400": 22.469,
          "gap400": 14.112,
          "draft": 89.175,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 4,
        "style": "closer",
        "rank": 7,
        "time": 94.29,
        "margin": 9.918,
        "energy800": 66.374,
        "energyFinish": 0,
        "last400": 22.382,
        "gap400": 7.442,
        "draft": 85.271,
        "slow": true
      }
    },
    {
      "pace": "fast",
      "seed": 42,
      "probe": 1,
      "strategy": "patient",
      "lead400": 23.397499999999763,
      "lead800": 46.05999999999887,
      "half": 60.154,
      "late": 44.716,
      "tail": 27.305,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 92.108,
          "margin": 0,
          "energy800": 47.913,
          "energyFinish": 11.709,
          "last400": 20.813,
          "gap400": 21.066,
          "draft": 56.397,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 93.135,
          "margin": 8.254,
          "energy800": 43.728,
          "energyFinish": 11.808,
          "last400": 21.595,
          "gap400": 21.468,
          "draft": 53.247,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 3,
          "time": 93.645,
          "margin": 12.354,
          "energy800": 45.606,
          "energyFinish": 12.092,
          "last400": 22.84,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 4,
          "time": 93.875,
          "margin": 14.208,
          "energy800": 44.996,
          "energyFinish": 13.034,
          "last400": 22.703,
          "gap400": 8.795,
          "draft": 63.049,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 5,
          "time": 94.049,
          "margin": 15.602,
          "energy800": 47.006,
          "energyFinish": 13.803,
          "last400": 23.244,
          "gap400": 20.446,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 6,
          "time": 94.919,
          "margin": 22.602,
          "energy800": 41.024,
          "energyFinish": 12.958,
          "last400": 23.379,
          "gap400": 9.074,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 7,
          "time": 95.208,
          "margin": 24.923,
          "energy800": 74.56,
          "energyFinish": 5.54,
          "last400": 21.953,
          "gap400": 40.485,
          "draft": 0,
          "slow": true
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 95.504,
          "margin": 27.305,
          "energy800": 45.311,
          "energyFinish": 14.201,
          "last400": 23.474,
          "gap400": 21.91,
          "draft": 15.722,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 1,
        "style": "front",
        "rank": 7,
        "time": 95.208,
        "margin": 24.923,
        "energy800": 74.56,
        "energyFinish": 5.54,
        "last400": 21.953,
        "gap400": 40.485,
        "draft": 0,
        "slow": true
      }
    },
    {
      "pace": "fast",
      "seed": 42,
      "probe": 1,
      "strategy": "proactive",
      "lead400": 23.397499999999763,
      "lead800": 46.05999999999887,
      "half": 32.713,
      "late": 16.706,
      "tail": 15.731,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 92.358,
          "margin": 0,
          "energy800": 52.157,
          "energyFinish": 12.098,
          "last400": 21.186,
          "gap400": 21.35,
          "draft": 53.665,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 2,
          "time": 93.043,
          "margin": 4.6,
          "energy800": 64.803,
          "energyFinish": 8.587,
          "last400": 21.503,
          "gap400": 16.424,
          "draft": 39.276,
          "slow": true
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 3,
          "time": 93.145,
          "margin": 5.283,
          "energy800": 54.939,
          "energyFinish": 13.695,
          "last400": 22.585,
          "gap400": 20.092,
          "draft": 58.09,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 4,
          "time": 93.23,
          "margin": 5.854,
          "energy800": 43.748,
          "energyFinish": 11.525,
          "last400": 21.69,
          "gap400": 20.701,
          "draft": 54.286,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 5,
          "time": 93.652,
          "margin": 8.691,
          "energy800": 45.606,
          "energyFinish": 12.147,
          "last400": 22.847,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 93.875,
          "margin": 10.185,
          "energy800": 44.996,
          "energyFinish": 13.034,
          "last400": 22.702,
          "gap400": 8.795,
          "draft": 63.049,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.198,
          "margin": 12.359,
          "energy800": 44.722,
          "energyFinish": 13.327,
          "last400": 23.026,
          "gap400": 8.872,
          "draft": 11.111,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 94.7,
          "margin": 15.731,
          "energy800": 43.824,
          "energyFinish": 14.026,
          "last400": 23.405,
          "gap400": 21.637,
          "draft": 53.003,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 1,
        "style": "front",
        "rank": 2,
        "time": 93.043,
        "margin": 4.6,
        "energy800": 64.803,
        "energyFinish": 8.587,
        "last400": 21.503,
        "gap400": 16.424,
        "draft": 39.276,
        "slow": true
      }
    },
    {
      "pace": "fast",
      "seed": 42,
      "probe": 2,
      "strategy": "patient",
      "lead400": 23.274999999999768,
      "lead800": 46.05999999999887,
      "half": 63.286,
      "late": 46.364,
      "tail": 28.069,
      "winner": "closer",
      "per": [
        {
          "n": 4,
          "style": "closer",
          "rank": 1,
          "time": 92.135,
          "margin": 0,
          "energy800": 45.418,
          "energyFinish": 12.245,
          "last400": 20.84,
          "gap400": 23.237,
          "draft": 85.64,
          "slow": false
        },
        {
          "n": 8,
          "style": "closer",
          "rank": 2,
          "time": 93.012,
          "margin": 6.936,
          "energy800": 46.585,
          "energyFinish": 11.581,
          "last400": 21.839,
          "gap400": 23.72,
          "draft": 7.068,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 3,
          "time": 93.284,
          "margin": 9.086,
          "energy800": 45.606,
          "energyFinish": 12.212,
          "last400": 22.846,
          "gap400": 2.663,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.668,
          "margin": 12.124,
          "energy800": 46.349,
          "energyFinish": 12.136,
          "last400": 23.475,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 5,
          "time": 93.868,
          "margin": 13.71,
          "energy800": 45.723,
          "energyFinish": 13.872,
          "last400": 23.063,
          "gap400": 22.818,
          "draft": 9.235,
          "slow": true
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 94.444,
          "margin": 18.266,
          "energy800": 45.405,
          "energyFinish": 13.275,
          "last400": 23.272,
          "gap400": 11.329,
          "draft": 44.444,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.445,
          "margin": 18.273,
          "energy800": 78.046,
          "energyFinish": 6.743,
          "last400": 21.557,
          "gap400": 46.688,
          "draft": 0,
          "slow": true
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 95.683,
          "margin": 28.069,
          "energy800": 44.803,
          "energyFinish": 14.129,
          "last400": 23.531,
          "gap400": 24.549,
          "draft": 0,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 2,
        "style": "stalker",
        "rank": 7,
        "time": 94.445,
        "margin": 18.273,
        "energy800": 78.046,
        "energyFinish": 6.743,
        "last400": 21.557,
        "gap400": 46.688,
        "draft": 0,
        "slow": true
      }
    },
    {
      "pace": "fast",
      "seed": 42,
      "probe": 2,
      "strategy": "proactive",
      "lead400": 23.274999999999768,
      "lead800": 46.05999999999887,
      "half": 42.838,
      "late": 27.039,
      "tail": 19.736,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 92.227,
          "margin": 0,
          "energy800": 46.555,
          "energyFinish": 11.683,
          "last400": 21.177,
          "gap400": 22.701,
          "draft": 7.087,
          "slow": true
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 92.885,
          "margin": 4.594,
          "energy800": 43.803,
          "energyFinish": 12.109,
          "last400": 21.59,
          "gap400": 23.237,
          "draft": 54.047,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 3,
          "time": 93.193,
          "margin": 6.747,
          "energy800": 54.091,
          "energyFinish": 14.13,
          "last400": 22.633,
          "gap400": 27.457,
          "draft": 33.867,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.397,
          "margin": 8.173,
          "energy800": 45.606,
          "energyFinish": 11.882,
          "last400": 22.96,
          "gap400": 2.663,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 93.668,
          "margin": 10.061,
          "energy800": 46.349,
          "energyFinish": 12.136,
          "last400": 23.475,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 94.325,
          "margin": 14.649,
          "energy800": 45.405,
          "energyFinish": 13.433,
          "last400": 23.152,
          "gap400": 11.329,
          "draft": 44.444,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 7,
          "time": 94.796,
          "margin": 17.939,
          "energy800": 46.471,
          "energyFinish": 13.614,
          "last400": 23.133,
          "gap400": 27.439,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 8,
          "time": 95.053,
          "margin": 19.736,
          "energy800": 61.958,
          "energyFinish": 0,
          "last400": 23.391,
          "gap400": 28.509,
          "draft": 7.813,
          "slow": true
        }
      ],
      "probeResult": {
        "n": 2,
        "style": "stalker",
        "rank": 8,
        "time": 95.053,
        "margin": 19.736,
        "energy800": 61.958,
        "energyFinish": 0,
        "last400": 23.391,
        "gap400": 28.509,
        "draft": 7.813,
        "slow": true
      }
    },
    {
      "pace": "fast",
      "seed": 42,
      "probe": 3,
      "strategy": "patient",
      "lead400": 23.274999999999768,
      "lead800": 46.05999999999887,
      "half": 66.435,
      "late": 52.215,
      "tail": 20.873,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 91.851,
          "margin": 0,
          "energy800": 53.319,
          "energyFinish": 11.403,
          "last400": 20.679,
          "gap400": 21.544,
          "draft": 69.191,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 2,
          "time": 92.472,
          "margin": 4.994,
          "energy800": 56.817,
          "energyFinish": 14.124,
          "last400": 22.035,
          "gap400": 26.522,
          "draft": 86.898,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 3,
          "time": 93.397,
          "margin": 12.433,
          "energy800": 45.606,
          "energyFinish": 11.882,
          "last400": 22.96,
          "gap400": 2.663,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 4,
          "time": 93.615,
          "margin": 14.184,
          "energy800": 46.349,
          "energyFinish": 11.967,
          "last400": 23.423,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 5,
          "time": 93.632,
          "margin": 14.316,
          "energy800": 80.847,
          "energyFinish": 16.065,
          "last400": 20.499,
          "gap400": 48.224,
          "draft": 0,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 6,
          "time": 93.921,
          "margin": 16.64,
          "energy800": 44.003,
          "energyFinish": 11.813,
          "last400": 22.748,
          "gap400": 23.072,
          "draft": 50,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.301,
          "margin": 19.695,
          "energy800": 46.183,
          "energyFinish": 13.304,
          "last400": 23.251,
          "gap400": 11.381,
          "draft": 7.772,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 8,
          "time": 94.447,
          "margin": 20.873,
          "energy800": 45.405,
          "energyFinish": 13.308,
          "last400": 23.275,
          "gap400": 11.329,
          "draft": 44.444,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 3,
        "style": "midfield",
        "rank": 5,
        "time": 93.632,
        "margin": 14.316,
        "energy800": 80.847,
        "energyFinish": 16.065,
        "last400": 20.499,
        "gap400": 48.224,
        "draft": 0,
        "slow": false
      }
    },
    {
      "pace": "fast",
      "seed": 42,
      "probe": 3,
      "strategy": "proactive",
      "lead400": 23.274999999999768,
      "lead800": 46.05999999999887,
      "half": 52.496,
      "late": 35.521,
      "tail": 36.829,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 91.851,
          "margin": 0,
          "energy800": 53.319,
          "energyFinish": 11.403,
          "last400": 20.679,
          "gap400": 21.544,
          "draft": 69.191,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 2,
          "time": 92.472,
          "margin": 4.994,
          "energy800": 56.817,
          "energyFinish": 14.124,
          "last400": 22.035,
          "gap400": 26.522,
          "draft": 86.898,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 3,
          "time": 93.181,
          "margin": 10.691,
          "energy800": 45.338,
          "energyFinish": 12.006,
          "last400": 22.008,
          "gap400": 23.097,
          "draft": 59.162,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.397,
          "margin": 12.433,
          "energy800": 45.606,
          "energyFinish": 11.882,
          "last400": 22.96,
          "gap400": 2.663,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 93.615,
          "margin": 14.184,
          "energy800": 46.349,
          "energyFinish": 11.967,
          "last400": 23.423,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 6,
          "time": 94.411,
          "margin": 20.585,
          "energy800": 46.183,
          "energyFinish": 13.179,
          "last400": 23.361,
          "gap400": 11.381,
          "draft": 7.772,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 7,
          "time": 94.447,
          "margin": 20.873,
          "energy800": 45.405,
          "energyFinish": 13.308,
          "last400": 23.275,
          "gap400": 11.329,
          "draft": 44.444,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 96.431,
          "margin": 36.829,
          "energy800": 63.229,
          "energyFinish": 0,
          "last400": 24.401,
          "gap400": 35.058,
          "draft": 0,
          "slow": true
        }
      ],
      "probeResult": {
        "n": 3,
        "style": "midfield",
        "rank": 8,
        "time": 96.431,
        "margin": 36.829,
        "energy800": 63.229,
        "energyFinish": 0,
        "last400": 24.401,
        "gap400": 35.058,
        "draft": 0,
        "slow": true
      }
    },
    {
      "pace": "fast",
      "seed": 42,
      "probe": 4,
      "strategy": "patient",
      "lead400": 23.274999999999768,
      "lead800": 46.05999999999887,
      "half": 49.475,
      "late": 30.701,
      "tail": 27.261,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 91.836,
          "margin": 0,
          "energy800": 53.319,
          "energyFinish": 11.848,
          "last400": 20.664,
          "gap400": 21.544,
          "draft": 79.373,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 2,
          "time": 92.012,
          "margin": 1.411,
          "energy800": 82.412,
          "energyFinish": 11.134,
          "last400": 20.227,
          "gap400": 39.17,
          "draft": 0,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 3,
          "time": 92.652,
          "margin": 6.558,
          "energy800": 54.045,
          "energyFinish": 14.067,
          "last400": 22.214,
          "gap400": 26.522,
          "draft": 29.947,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 4,
          "time": 93.397,
          "margin": 12.555,
          "energy800": 45.606,
          "energyFinish": 11.882,
          "last400": 22.96,
          "gap400": 2.663,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 5,
          "time": 93.668,
          "margin": 14.728,
          "energy800": 46.349,
          "energyFinish": 12.136,
          "last400": 23.475,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 94.263,
          "margin": 19.513,
          "energy800": 45.405,
          "energyFinish": 12.914,
          "last400": 23.213,
          "gap400": 11.329,
          "draft": 44.56,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 7,
          "time": 94.459,
          "margin": 21.089,
          "energy800": 46.183,
          "energyFinish": 12.979,
          "last400": 23.409,
          "gap400": 11.381,
          "draft": 0,
          "slow": false
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 95.226,
          "margin": 27.261,
          "energy800": 45.126,
          "energyFinish": 14.06,
          "last400": 23.441,
          "gap400": 24.009,
          "draft": 8.269,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 4,
        "style": "closer",
        "rank": 2,
        "time": 92.012,
        "margin": 1.411,
        "energy800": 82.412,
        "energyFinish": 11.134,
        "last400": 20.227,
        "gap400": 39.17,
        "draft": 0,
        "slow": false
      }
    },
    {
      "pace": "fast",
      "seed": 42,
      "probe": 4,
      "strategy": "proactive",
      "lead400": 23.274999999999768,
      "lead800": 46.05999999999887,
      "half": 36.367,
      "late": 26.13,
      "tail": 17.654,
      "winner": "closer",
      "per": [
        {
          "n": 8,
          "style": "closer",
          "rank": 1,
          "time": 92.835,
          "margin": 0,
          "energy800": 47.747,
          "energyFinish": 11.613,
          "last400": 21.662,
          "gap400": 23.917,
          "draft": 41.623,
          "slow": false
        },
        {
          "n": 5,
          "style": "front",
          "rank": 2,
          "time": 93.397,
          "margin": 4.336,
          "energy800": 45.606,
          "energyFinish": 11.882,
          "last400": 22.96,
          "gap400": 2.663,
          "draft": 0,
          "slow": false
        },
        {
          "n": 1,
          "style": "front",
          "rank": 3,
          "time": 93.576,
          "margin": 5.709,
          "energy800": 46.349,
          "energyFinish": 12.47,
          "last400": 23.383,
          "gap400": 0,
          "draft": 0,
          "slow": false
        },
        {
          "n": 7,
          "style": "midfield",
          "rank": 4,
          "time": 94.187,
          "margin": 10.424,
          "energy800": 46.274,
          "energyFinish": 13.81,
          "last400": 23.26,
          "gap400": 27.453,
          "draft": 34.392,
          "slow": false
        },
        {
          "n": 2,
          "style": "stalker",
          "rank": 5,
          "time": 94.253,
          "margin": 10.928,
          "energy800": 46.183,
          "energyFinish": 12.802,
          "last400": 23.08,
          "gap400": 11.381,
          "draft": 8.01,
          "slow": false
        },
        {
          "n": 6,
          "style": "stalker",
          "rank": 6,
          "time": 94.444,
          "margin": 12.405,
          "energy800": 45.405,
          "energyFinish": 13.275,
          "last400": 23.272,
          "gap400": 11.329,
          "draft": 44.444,
          "slow": false
        },
        {
          "n": 4,
          "style": "closer",
          "rank": 7,
          "time": 94.958,
          "margin": 16.366,
          "energy800": 60.248,
          "energyFinish": 0,
          "last400": 23.418,
          "gap400": 25.84,
          "draft": 0,
          "slow": true
        },
        {
          "n": 3,
          "style": "midfield",
          "rank": 8,
          "time": 95.125,
          "margin": 17.654,
          "energy800": 45.126,
          "energyFinish": 14.15,
          "last400": 23.462,
          "gap400": 24.009,
          "draft": 23.575,
          "slow": false
        }
      ],
      "probeResult": {
        "n": 4,
        "style": "closer",
        "rank": 7,
        "time": 94.958,
        "margin": 16.366,
        "energy800": 60.248,
        "energyFinish": 0,
        "last400": 23.418,
        "gap400": 25.84,
        "draft": 0,
        "slow": true
      }
    }
  ]
}
```
