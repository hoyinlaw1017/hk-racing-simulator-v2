# V2.6.3 Riding Experience (V2 trial)
User feedback from eight 2026-12-07 14:27–14:34 replays: cover unstable, closer loses contact when holding, wheel-whip cooldown too long. Keep V2.6.2 horse ability conversion/style coefficients, going/bias, collision, draft 30%, fatigue formula and 19.7m/s cap. No V3 or Firebase changes. Hold target now 99% of cruise (previously 97.315%), cost unchanged. Wheel cooldown .40 real s, .80 base energy vs 1.8, .55 base duration times style duration coefficient; each successful tap replaces single boost, no additive stacking, normal whip and pre-200 count unchanged. AI uses same actions, may refresh wheel, reserve policy only (not a player reserve or physics clamp). Lane policy penalizes unnecessary changes, removes rear-horse penalty for staying in same line, keeps crossing safety, lengthens early decision interval and tries to preserve useful cover. No player-specific AI behavior. New replay/MQTT revision. Weather remains display-only.

12 races (3 fields each batch), 1 candidate rounds. Reconstructed R3/R5/R8 from original files, precise numeric fit rounded 8 decimals, original seed, going, bias and draw, names omitted. Scripted jockey holds first25%, cruises to73%, pushes thereafter, taps every .20 real s in last 200m, no steering or pre-200 whip. This is a controlled comparison, NOT reproduction of user input or actual human/browser test. Isolated checks for hold ratio/cost, follower lane, refresh no stacking, normal-whip lock and zero-energy rejection. No actual deployment/performance/multiplayer verification. Gate: pack span/tail bounded, AI lateral movement lower, boxed under15%, slowdown not worse, scripted early gap lower and more successful whips. Shortened boost duration is intentional to reward continued rhythmic taps rather than one long boost. AI reserve tuned only in decision layer. Selected candidate 1.

```json
{
  "old": {
    "core": {
      "holdRatio": 0.9731490621915102,
      "holdCost": 0.6474996769608475,
      "lane": 3.15,
      "refreshAccepted": false,
      "wheelCooldown": 0.95,
      "wheelCost": 1.8,
      "boost": 1.06,
      "duration": 1.14
    },
    "report": [
      {
        "n": 3,
        "half": 18.75,
        "late": 17.893,
        "tail": 14.602,
        "timeGap": 1.944,
        "draft": 68.82,
        "boxed": 0.175,
        "lateral": 1.928,
        "reserve": 9.58,
        "slow": 7,
        "low": 0,
        "aiCount": 11,
        "pstat": null,
        "winner": "stalker"
      },
      {
        "n": 5,
        "half": 16.088,
        "late": 19.802,
        "tail": 21.972,
        "timeGap": 3.156,
        "draft": 55.281,
        "boxed": 0.177,
        "lateral": 2.196,
        "reserve": 10.952,
        "slow": 6,
        "low": 0,
        "aiCount": 11,
        "pstat": null,
        "winner": "stalker"
      },
      {
        "n": 8,
        "half": 23.321,
        "late": 25.908,
        "tail": 21.771,
        "timeGap": 3.17,
        "draft": 63.549,
        "boxed": 0,
        "lateral": 3.286,
        "reserve": 7.909,
        "slow": 4,
        "low": 0,
        "aiCount": 11,
        "pstat": null,
        "winner": "stalker"
      }
    ]
  },
  "op": {
    "core": {
      "holdRatio": 0.9731490621915102,
      "holdCost": 0.6474996769608475,
      "lane": 3.15,
      "refreshAccepted": false,
      "wheelCooldown": 0.95,
      "wheelCost": 1.8,
      "boost": 1.06,
      "duration": 1.14
    },
    "report": [
      {
        "n": 3,
        "half": 44.703,
        "late": 63.097,
        "tail": 27.474,
        "timeGap": 3.442,
        "draft": 65.868,
        "boxed": 0.193,
        "lateral": 1.865,
        "reserve": 10.641,
        "slow": 7,
        "low": 0,
        "aiCount": 10,
        "pstat": {
          "rank": 11,
          "at25": {
            "gap": 32.805,
            "energy": 90.684
          },
          "at50": {
            "gap": 46.837,
            "energy": 76.289
          },
          "at75": {
            "gap": 63.484,
            "energy": 59.645
          },
          "at200": {
            "gap": 69.817,
            "energy": 43.022
          },
          "draft": 0,
          "longestDraftFrames": 0,
          "attempts": 18,
          "success": 4,
          "minimumTapInterval": 1.2
        },
        "winner": "midfield"
      },
      {
        "n": 5,
        "half": 28.707,
        "late": 39.849,
        "tail": 25.123,
        "timeGap": 3.609,
        "draft": 51.359,
        "boxed": 0,
        "lateral": 1.465,
        "reserve": 10.276,
        "slow": 7,
        "low": 0,
        "aiCount": 10,
        "pstat": {
          "rank": 9,
          "at25": {
            "gap": 17.878,
            "energy": 91.176
          },
          "at50": {
            "gap": 30.078,
            "energy": 78.252
          },
          "at75": {
            "gap": 41.35,
            "energy": 63.691
          },
          "at200": {
            "gap": 45.763,
            "energy": 50.94
          },
          "draft": 0,
          "longestDraftFrames": 0,
          "attempts": 20,
          "success": 4,
          "minimumTapInterval": 1.167
        },
        "winner": "stalker"
      },
      {
        "n": 8,
        "half": 70.237,
        "late": 93.068,
        "tail": 32.07,
        "timeGap": 4.705,
        "draft": 60.039,
        "boxed": 0,
        "lateral": 3.967,
        "reserve": 7.897,
        "slow": 7,
        "low": 0,
        "aiCount": 10,
        "pstat": {
          "rank": 11,
          "at25": {
            "gap": 52.401,
            "energy": 90.442
          },
          "at50": {
            "gap": 72.767,
            "energy": 75.49
          },
          "at75": {
            "gap": 95.254,
            "energy": 58.148
          },
          "at200": {
            "gap": 109.888,
            "energy": 31.849
          },
          "draft": 4.562,
          "longestDraftFrames": 25,
          "attempts": 21,
          "success": 4,
          "minimumTapInterval": 1.2
        },
        "winner": "stalker"
      }
    ]
  },
  "om": {
    "half": 19.386,
    "late": 21.201,
    "tail": 19.448,
    "timeGap": 2.757,
    "draft": 62.55,
    "boxed": 0.117,
    "lateral": 2.47,
    "reserve": 9.48,
    "slow": 17,
    "low": 0,
    "aiCount": 33
  },
  "opm": {
    "half": 47.882,
    "late": 65.338,
    "tail": 28.222,
    "timeGap": 3.919,
    "draft": 59.089,
    "boxed": 0.064,
    "lateral": 2.432,
    "reserve": 9.605,
    "slow": 21,
    "low": 0,
    "aiCount": 30,
    "gap25": 34.361,
    "gap50": 49.894,
    "whips": 12,
    "attempts": 59,
    "playerDraft": 1.521,
    "rank": 10.333
  },
  "rounds": [
    {
      "v": 1,
      "ai": {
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
            "winner": "stalker"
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
            "winner": "stalker"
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
            "winner": "closer"
          }
        ]
      },
      "pl": {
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
            "half": 39.539,
            "late": 57.959,
            "tail": 24.474,
            "timeGap": 3.23,
            "draft": 57.348,
            "boxed": 0,
            "lateral": 0.868,
            "reserve": 12.478,
            "slow": 9,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 11,
              "at25": {
                "gap": 27.303,
                "energy": 90.821
              },
              "at50": {
                "gap": 41.395,
                "energy": 76.509
              },
              "at75": {
                "gap": 58.161,
                "energy": 59.921
              },
              "at200": {
                "gap": 63.682,
                "energy": 42.548
              },
              "draft": 0,
              "longestDraftFrames": 0,
              "attempts": 19,
              "success": 7,
              "minimumTapInterval": 0.6
            },
            "winner": "stalker"
          },
          {
            "n": 5,
            "half": 24.033,
            "late": 35.025,
            "tail": 22.78,
            "timeGap": 3.327,
            "draft": 41.974,
            "boxed": 0,
            "lateral": 0.519,
            "reserve": 13.011,
            "slow": 5,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 10,
              "at25": {
                "gap": 13.278,
                "energy": 91.28
              },
              "at50": {
                "gap": 25.208,
                "energy": 81.24
              },
              "at75": {
                "gap": 36.056,
                "energy": 71.005
              },
              "at200": {
                "gap": 44.709,
                "energy": 62.16
              },
              "draft": 61.371,
              "longestDraftFrames": 116,
              "attempts": 24,
              "success": 8,
              "minimumTapInterval": 0.6
            },
            "winner": "stalker"
          },
          {
            "n": 8,
            "half": 61.879,
            "late": 83.916,
            "tail": 35.984,
            "timeGap": 4.582,
            "draft": 56.782,
            "boxed": 0.019,
            "lateral": 0.63,
            "reserve": 12.38,
            "slow": 4,
            "low": 0,
            "aiCount": 10,
            "pstat": {
              "rank": 11,
              "at25": {
                "gap": 43.799,
                "energy": 90.438
              },
              "at50": {
                "gap": 64.111,
                "energy": 75.486
              },
              "at75": {
                "gap": 84.592,
                "energy": 58.103
              },
              "at200": {
                "gap": 90.32,
                "energy": 32.457
              },
              "draft": 0,
              "longestDraftFrames": 0,
              "attempts": 21,
              "success": 7,
              "minimumTapInterval": 0.6
            },
            "winner": "closer"
          }
        ]
      },
      "am": {
        "half": 21.074,
        "late": 25.317,
        "tail": 23.962,
        "timeGap": 3.186,
        "draft": 55.908,
        "boxed": 0.143,
        "lateral": 0.779,
        "reserve": 12.698,
        "slow": 17,
        "low": 0,
        "aiCount": 33
      },
      "pm": {
        "half": 41.817,
        "late": 58.967,
        "tail": 27.746,
        "timeGap": 3.713,
        "draft": 52.035,
        "boxed": 0.006,
        "lateral": 0.672,
        "reserve": 12.623,
        "slow": 18,
        "low": 0,
        "aiCount": 30,
        "gap25": 28.127,
        "gap50": 43.571,
        "whips": 22,
        "attempts": 64,
        "playerDraft": 20.457,
        "rank": 10.667
      }
    }
  ],
  "chosen": 1,
  "count": 12
}
```

Run node tests/riding-2.6.3.cjs [--player] (3 races).

## Fixed-step cooldown precision follow-up
Three additional scripted-jockey races, no balancing changes. A floating-point residual at 24 × 1/60 real seconds could defer a legal tap to the next input. Clamp near-zero residual to zero; verify 0.400-second accepted interval. Total 15 simulated races in this update. All-AI results above unchanged by this controller-only fix; no new all-AI rerun. Actual browser and human play not verified.
```json
{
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
      "half": 39.539,
      "late": 57.959,
      "tail": 24.222,
      "timeGap": 3.197,
      "draft": 57.348,
      "boxed": 0,
      "lateral": 0.868,
      "reserve": 12.478,
      "slow": 9,
      "low": 0,
      "aiCount": 10,
      "pstat": {
        "rank": 11,
        "at25": {
          "gap": 27.303,
          "energy": 90.821
        },
        "at50": {
          "gap": 41.395,
          "energy": 76.509
        },
        "at75": {
          "gap": 58.161,
          "energy": 59.921
        },
        "at200": {
          "gap": 63.682,
          "energy": 42.548
        },
        "draft": 0,
        "longestDraftFrames": 0,
        "attempts": 19,
        "success": 10,
        "minimumTapInterval": 0.4
      },
      "winner": "stalker"
    },
    {
      "n": 5,
      "half": 24.033,
      "late": 35.025,
      "tail": 22.78,
      "timeGap": 3.327,
      "draft": 41.974,
      "boxed": 0,
      "lateral": 0.519,
      "reserve": 13.011,
      "slow": 5,
      "low": 0,
      "aiCount": 10,
      "pstat": {
        "rank": 10,
        "at25": {
          "gap": 13.278,
          "energy": 91.28
        },
        "at50": {
          "gap": 25.208,
          "energy": 81.24
        },
        "at75": {
          "gap": 36.056,
          "energy": 71.005
        },
        "at200": {
          "gap": 44.709,
          "energy": 62.16
        },
        "draft": 61.371,
        "longestDraftFrames": 116,
        "attempts": 24,
        "success": 12,
        "minimumTapInterval": 0.4
      },
      "winner": "stalker"
    },
    {
      "n": 8,
      "half": 61.879,
      "late": 83.916,
      "tail": 36.164,
      "timeGap": 4.605,
      "draft": 56.782,
      "boxed": 0.019,
      "lateral": 0.63,
      "reserve": 12.38,
      "slow": 4,
      "low": 0,
      "aiCount": 10,
      "pstat": {
        "rank": 11,
        "at25": {
          "gap": 43.799,
          "energy": 90.438
        },
        "at50": {
          "gap": 64.111,
          "energy": 75.486
        },
        "at75": {
          "gap": 84.592,
          "energy": 58.103
        },
        "at200": {
          "gap": 90.32,
          "energy": 32.457
        },
        "draft": 0,
        "longestDraftFrames": 0,
        "attempts": 21,
        "success": 11,
        "minimumTapInterval": 0.4
      },
      "winner": "closer"
    }
  ]
}
```
