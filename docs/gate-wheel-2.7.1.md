# V2.7.1 Gate & Wheel Whip — candidate
User clarified: preserve natural inside/outside draw tradeoffs and position skill; eliminate only initial ordinal derived from draw. AI gate grades based on horse gate rating and seeded randomness, same grade windows as human. All horses x=0 and unranked until actual travel. Equal longitudinal positions share rank; remote HUD same. AI consumes one existing gate random draw and begins with same slow fallback as human, then reacts within sampled grade window; early/slow possible, no teleport/retroactive position. No human reaction window, horse style traits, steering, geometry, lane costs, collision, drafting, going, fatigue, ordinary whip, or .40s wheel cooldown changes. AI gate events recorded in authoritative replay inputEvents (kind ai_gate), no player inputs fabricated. Initial commentary neutral. Wheel target only: old 19.7 m/s cap preserved without active wheel boost; headroom = clamp(.20+.025*(speed-65)+.020*(accel-65),.15,1.45), exponential soft saturation, max 21.15 m/s. Existing target style burst/ability and actual stamina/acceleration remain. No additive stacking, no speed snap when boost expires. AI checks wheel benefit with same target function. Separate MQTT revision. Values are provisional gameplay calibration, not a claim of real equine physiological maximum.

Validation: four short 1000m gate starts with same horse/seed, draw 1/4/7/10. Same perfect starting speed and same AI gate events by horse, rank calculated from actual x. Draw-related lane differences remain. 3 deterministic 1000-point grade samples, not simulated races. Isolated ability checks plus 12 full races (3 equal all-AI and 3 previous reconstructed scripted jockey fields per version), batches <=3, no tuning round. Fixed player script has no manual steering or pre-200 whip and is not live player evaluation. No real browser, remote-client, or deployment verification. No V3 or Firebase changes. Candidate branch only, main untouched until explicit trial deployment. 

```json
{
  "core": {
    "table": [
      {
        "ability": 65,
        "cap": 19.9,
        "regular": 19.7,
        "wheel": 19.868819666904823,
        "peak": 19.868741075059653
      },
      {
        "ability": 80,
        "cap": 20.575,
        "regular": 19.7,
        "wheel": 20.308850237133008,
        "peak": 20.30866953924871
      },
      {
        "ability": 95,
        "cap": 21.15,
        "regular": 19.7,
        "wheel": 20.707465506268424,
        "peak": 20.707256060910723
      },
      {
        "ability": 100,
        "cap": 21.15,
        "regular": 19.7,
        "wheel": 20.765435037512404,
        "peak": 20.765246283563997
      }
    ],
    "dist": [
      {
        "gate": 60,
        "counts": {
          "early": 56,
          "perfect": 298,
          "good": 452,
          "slow": 194
        }
      },
      {
        "gate": 80,
        "counts": {
          "early": 42,
          "perfect": 466,
          "good": 354,
          "slow": 138
        }
      },
      {
        "gate": 100,
        "counts": {
          "early": 28,
          "perfect": 634,
          "good": 256,
          "slow": 82
        }
      }
    ],
    "starts": [
      {
        "draw": 1,
        "initialSpeed": 5.5874657999999995,
        "firstRank": 1,
        "afterGateRank": 1,
        "afterGateX": 14.568461135374994,
        "ai": [
          {
            "n": 4,
            "type": "perfect",
            "reaction": 0.049889633264412606
          },
          {
            "n": 9,
            "type": "perfect",
            "reaction": 0.09258890604624295
          },
          {
            "n": 7,
            "type": "perfect",
            "reaction": 0.13386059437940387
          },
          {
            "n": 10,
            "type": "good",
            "reaction": 0.2618292665527871
          },
          {
            "n": 2,
            "type": "good",
            "reaction": 0.3498121087989733
          },
          {
            "n": 8,
            "type": "good",
            "reaction": 0.44073173500744806
          },
          {
            "n": 5,
            "type": "good",
            "reaction": 0.4532297319898877
          },
          {
            "n": 3,
            "type": "slow",
            "reaction": 0.6
          },
          {
            "n": 6,
            "type": "slow",
            "reaction": 0.6
          }
        ]
      },
      {
        "draw": 4,
        "initialSpeed": 5.5874657999999995,
        "firstRank": 1,
        "afterGateRank": 1,
        "afterGateX": 14.568461135374994,
        "ai": [
          {
            "n": 4,
            "type": "perfect",
            "reaction": 0.049889633264412606
          },
          {
            "n": 9,
            "type": "perfect",
            "reaction": 0.09258890604624295
          },
          {
            "n": 7,
            "type": "perfect",
            "reaction": 0.13386059437940387
          },
          {
            "n": 10,
            "type": "good",
            "reaction": 0.2618292665527871
          },
          {
            "n": 2,
            "type": "good",
            "reaction": 0.3498121087989733
          },
          {
            "n": 8,
            "type": "good",
            "reaction": 0.44073173500744806
          },
          {
            "n": 5,
            "type": "good",
            "reaction": 0.4532297319898877
          },
          {
            "n": 3,
            "type": "slow",
            "reaction": 0.6
          },
          {
            "n": 6,
            "type": "slow",
            "reaction": 0.6
          }
        ]
      },
      {
        "draw": 7,
        "initialSpeed": 5.5874657999999995,
        "firstRank": 1,
        "afterGateRank": 1,
        "afterGateX": 14.568461135374994,
        "ai": [
          {
            "n": 4,
            "type": "perfect",
            "reaction": 0.049889633264412606
          },
          {
            "n": 9,
            "type": "perfect",
            "reaction": 0.09258890604624295
          },
          {
            "n": 7,
            "type": "perfect",
            "reaction": 0.13386059437940387
          },
          {
            "n": 10,
            "type": "good",
            "reaction": 0.2618292665527871
          },
          {
            "n": 2,
            "type": "good",
            "reaction": 0.3498121087989733
          },
          {
            "n": 8,
            "type": "good",
            "reaction": 0.44073173500744806
          },
          {
            "n": 5,
            "type": "good",
            "reaction": 0.4532297319898877
          },
          {
            "n": 3,
            "type": "slow",
            "reaction": 0.6
          },
          {
            "n": 6,
            "type": "slow",
            "reaction": 0.6
          }
        ]
      },
      {
        "draw": 10,
        "initialSpeed": 5.5874657999999995,
        "firstRank": 1,
        "afterGateRank": 1,
        "afterGateX": 14.568461135374994,
        "ai": [
          {
            "n": 4,
            "type": "perfect",
            "reaction": 0.049889633264412606
          },
          {
            "n": 9,
            "type": "perfect",
            "reaction": 0.09258890604624295
          },
          {
            "n": 7,
            "type": "perfect",
            "reaction": 0.13386059437940387
          },
          {
            "n": 10,
            "type": "good",
            "reaction": 0.2618292665527871
          },
          {
            "n": 2,
            "type": "good",
            "reaction": 0.3498121087989733
          },
          {
            "n": 8,
            "type": "good",
            "reaction": 0.44073173500744806
          },
          {
            "n": 5,
            "type": "good",
            "reaction": 0.4532297319898877
          },
          {
            "n": 3,
            "type": "slow",
            "reaction": 0.6
          },
          {
            "n": 6,
            "type": "slow",
            "reaction": 0.6
          }
        ]
      }
    ]
  },
  "batches": [
    {
      "player": false,
      "before": {
        "half": 17.382666666666665,
        "tail": 21.68766666666666,
        "peak": 19.7,
        "over": 0,
        "slow": 5,
        "rank": null,
        "whips": null,
        "rows": [
          {
            "n": 101,
            "peak": 19.7,
            "over": 0,
            "half": 18.088,
            "tail": 18.552,
            "winner": "closer",
            "pstat": null,
            "gateEvents": 0
          },
          {
            "n": 102,
            "peak": 19.7,
            "over": 0,
            "half": 18.513,
            "tail": 20.051,
            "winner": "midfield",
            "pstat": null,
            "gateEvents": 0
          },
          {
            "n": 103,
            "peak": 19.7,
            "over": 0,
            "half": 15.547,
            "tail": 26.46,
            "winner": "midfield",
            "pstat": null,
            "gateEvents": 0
          }
        ]
      },
      "after": {
        "half": 16.973333333333333,
        "tail": 25.425,
        "peak": 20.385945218118575,
        "over": 2,
        "slow": 5,
        "rank": null,
        "whips": null,
        "rows": [
          {
            "n": 101,
            "peak": 20.385945218118575,
            "over": 2,
            "half": 20.428,
            "tail": 28.028,
            "winner": "closer",
            "pstat": null,
            "gateEvents": 8
          },
          {
            "n": 102,
            "peak": 19.7,
            "over": 0,
            "half": 16.392,
            "tail": 20.207,
            "winner": "midfield",
            "pstat": null,
            "gateEvents": 8
          },
          {
            "n": 103,
            "peak": 19.696489124768448,
            "over": 0,
            "half": 14.1,
            "tail": 28.04,
            "winner": "closer",
            "pstat": null,
            "gateEvents": 8
          }
        ]
      }
    },
    {
      "player": true,
      "before": {
        "half": 34.70066666666667,
        "tail": 27.254,
        "peak": 19.7,
        "over": 0,
        "slow": 3,
        "rank": 10,
        "whips": 33,
        "rows": [
          {
            "n": 3,
            "peak": 19.7,
            "over": 0,
            "half": 33.357,
            "tail": 25.151,
            "winner": "midfield",
            "pstat": {
              "rank": 11,
              "at25": {
                "gap": 24.257,
                "energy": 92.824
              },
              "at50": {
                "gap": 34.488,
                "energy": 80.35
              },
              "at75": {
                "gap": 53.845,
                "energy": 65.159
              },
              "at200": {
                "gap": 64.033,
                "energy": 46.261
              },
              "draft": 0,
              "longestDraftFrames": 0,
              "attempts": 21,
              "success": 11,
              "minimumTapInterval": 0.4
            },
            "gateEvents": 0
          },
          {
            "n": 5,
            "peak": 19.7,
            "over": 0,
            "half": 18.136,
            "tail": 23.378,
            "winner": "stalker",
            "pstat": {
              "rank": 9,
              "at25": {
                "gap": 10.393,
                "energy": 93.32
              },
              "at50": {
                "gap": 18.814,
                "energy": 83.283
              },
              "at75": {
                "gap": 24.23,
                "energy": 73.905
              },
              "at200": {
                "gap": 26.908,
                "energy": 63.896
              },
              "draft": 44.654,
              "longestDraftFrames": 142,
              "attempts": 21,
              "success": 11,
              "minimumTapInterval": 0.4
            },
            "gateEvents": 0
          },
          {
            "n": 8,
            "peak": 19.7,
            "over": 0,
            "half": 52.609,
            "tail": 33.233,
            "winner": "closer",
            "pstat": {
              "rank": 10,
              "at25": {
                "gap": 39.323,
                "energy": 92.867
              },
              "at50": {
                "gap": 53.903,
                "energy": 79.842
              },
              "at75": {
                "gap": 70.8,
                "energy": 63.749
              },
              "at200": {
                "gap": 79.53,
                "energy": 35.993
              },
              "draft": 5.39,
              "longestDraftFrames": 18,
              "attempts": 21,
              "success": 11,
              "minimumTapInterval": 0.4
            },
            "gateEvents": 0
          }
        ]
      },
      "after": {
        "half": 31.713666666666665,
        "tail": 31.269333333333336,
        "peak": 20.74932000897923,
        "over": 11,
        "slow": 6,
        "rank": 9,
        "whips": 30,
        "rows": [
          {
            "n": 3,
            "peak": 20.388383385515855,
            "over": 4,
            "half": 30.343,
            "tail": 17.686,
            "winner": "stalker",
            "pstat": {
              "rank": 11,
              "at25": {
                "gap": 21.063,
                "energy": 92.805
              },
              "at50": {
                "gap": 31.403,
                "energy": 80.331
              },
              "at75": {
                "gap": 45.858,
                "energy": 65.14
              },
              "at200": {
                "gap": 49.095,
                "energy": 46.242
              },
              "draft": 2.133,
              "longestDraftFrames": 8,
              "attempts": 18,
              "success": 10,
              "minimumTapInterval": 0.4
            },
            "gateEvents": 10
          },
          {
            "n": 5,
            "peak": 20.74932000897923,
            "over": 4,
            "half": 16.57,
            "tail": 23.541,
            "winner": "stalker",
            "pstat": {
              "rank": 6,
              "at25": {
                "gap": 7.954,
                "energy": 93.32
              },
              "at50": {
                "gap": 17.173,
                "energy": 81.996
              },
              "at75": {
                "gap": 22.586,
                "energy": 68.63
              },
              "at200": {
                "gap": 23.401,
                "energy": 55.415
              },
              "draft": 0,
              "longestDraftFrames": 0,
              "attempts": 20,
              "success": 10,
              "minimumTapInterval": 0.4
            },
            "gateEvents": 10
          },
          {
            "n": 8,
            "peak": 20.61855377999217,
            "over": 3,
            "half": 48.228,
            "tail": 52.581,
            "winner": "closer",
            "pstat": {
              "rank": 10,
              "at25": {
                "gap": 34.86,
                "energy": 93.353
              },
              "at50": {
                "gap": 49.418,
                "energy": 80.328
              },
              "at75": {
                "gap": 66.327,
                "energy": 64.234
              },
              "at200": {
                "gap": 78.791,
                "energy": 36.478
              },
              "draft": 20.632,
              "longestDraftFrames": 111,
              "attempts": 20,
              "success": 10,
              "minimumTapInterval": 0.4
            },
            "gateEvents": 10
          }
        ]
      }
    }
  ]
}
```
