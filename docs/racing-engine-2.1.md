# Racing Engine 2.1 Alpha

## Changes
- Shared effort-to-speed response, narrower speed-stat effect, increased weight penalty for speed and stamina; adjusted condition/adaptation and fatigue scaling.
- AI budgets remaining energy, differentiates sprint and staying pace, avoids overlapping whip boosts, and shares the pre-final-200m limit of 12 whips. No forced winning-margin cap or player handicap.
- Sha Tin 1000m no longer seeks the inner rail by default; straight-course commentary avoids saying horses have turned into the straight.
- JSON physicsRevision identifies this release without changing replay schema version 2.

## Test
Run `node tests/racing-regression.cjs` (no dependencies). Fixture contains generated race and horse parameters only, not the user's replay frames or inputs. Scripted player inputs are synthetic.
Paired comparison on the same race with 30 seeds per policy: mid-race player mean winning margin 24.651 -> 2.013 lengths; player wins 30/30 -> 10/30; AI stamina 62.6% -> 15.7%. Full-throttle policy mean margin 23.466 -> 2.137 lengths. Across 117 generated race/seed cases: mean field spread 9.060 -> 6.426 s; mean winner margin 5.035 -> 4.794 lengths. Some route groups worsened in winning margins. These are provisional development checks, not empirical HKJC calibration.

Browser and multiplayer acceptance testing is outstanding. No claim of final calibration. Further work: match course/class sectional-time and margin distributions against HKJC data, expand generated scenarios and human strategies, test odds, lane behavior and save/network isolation.

## Current regression run
```json
{
  "result": {
    "ai": {
      "n": 30,
      "avgMargin": 4.017,
      "maxMargin": 10.696,
      "over10": 3,
      "playerWins": 24,
      "aiStamina": 0.158,
      "avgTime": 58.2,
      "avgSpread": 3.381
    },
    "mid": {
      "n": 30,
      "avgMargin": 2.013,
      "maxMargin": 6.705,
      "over10": 0,
      "playerWins": 10,
      "aiStamina": 0.157,
      "avgTime": 58.721,
      "avgSpread": 2.882
    },
    "spam": {
      "n": 30,
      "avgMargin": 2.137,
      "maxMargin": 6.735,
      "over10": 0,
      "playerWins": 4,
      "aiStamina": 0.157,
      "avgTime": 58.784,
      "avgSpread": 2.819
    },
    "late": {
      "n": 30,
      "avgMargin": 2.546,
      "maxMargin": 7.823,
      "over10": 0,
      "playerWins": 0,
      "aiStamina": 0.157,
      "avgTime": 58.843,
      "avgSpread": 2.786
    },
    "idle": {
      "n": 30,
      "avgMargin": 2.535,
      "maxMargin": 7.799,
      "over10": 0,
      "playerWins": 0,
      "aiStamina": 0.157,
      "avgTime": 58.843,
      "avgSpread": 3.082
    }
  },
  "matrix": {
    "st_turf1000": {
      "n": 9,
      "avgMargin": 6.993,
      "maxMargin": 13.177,
      "over10": 3,
      "playerWins": 8,
      "aiStamina": 0.158,
      "avgTime": 58.282,
      "avgSpread": 4.846
    },
    "st_turf1200": {
      "n": 9,
      "avgMargin": 4.797,
      "maxMargin": 13.957,
      "over10": 1,
      "playerWins": 5,
      "aiStamina": 0.16,
      "avgTime": 69.597,
      "avgSpread": 4.185
    },
    "st_turf1400": {
      "n": 9,
      "avgMargin": 5.692,
      "maxMargin": 16.089,
      "over10": 1,
      "playerWins": 6,
      "aiStamina": 0.16,
      "avgTime": 83.653,
      "avgSpread": 7.193
    },
    "st_turf1600": {
      "n": 9,
      "avgMargin": 5.19,
      "maxMargin": 15.327,
      "over10": 1,
      "playerWins": 4,
      "aiStamina": 0.177,
      "avgTime": 96.046,
      "avgSpread": 6.873
    },
    "st_turf2000": {
      "n": 9,
      "avgMargin": 5.9,
      "maxMargin": 11.473,
      "over10": 1,
      "playerWins": 3,
      "aiStamina": 0.157,
      "avgTime": 120.327,
      "avgSpread": 8.376
    },
    "st_turf2400": {
      "n": 9,
      "avgMargin": 3.904,
      "maxMargin": 12.381,
      "over10": 1,
      "playerWins": 5,
      "aiStamina": 0.147,
      "avgTime": 148.252,
      "avgSpread": 11.714
    },
    "hv_turf1000": {
      "n": 9,
      "avgMargin": 3.71,
      "maxMargin": 11.405,
      "over10": 1,
      "playerWins": 3,
      "aiStamina": 0.158,
      "avgTime": 60.341,
      "avgSpread": 4.39
    },
    "hv_turf1200": {
      "n": 9,
      "avgMargin": 4.205,
      "maxMargin": 9.619,
      "over10": 0,
      "playerWins": 3,
      "aiStamina": 0.154,
      "avgTime": 72.222,
      "avgSpread": 4.139
    },
    "hv_turf1650": {
      "n": 9,
      "avgMargin": 4.667,
      "maxMargin": 13.379,
      "over10": 1,
      "playerWins": 3,
      "aiStamina": 0.166,
      "avgTime": 99.68,
      "avgSpread": 4.63
    },
    "hv_turf2200": {
      "n": 9,
      "avgMargin": 5.315,
      "maxMargin": 13.485,
      "over10": 2,
      "playerWins": 4,
      "aiStamina": 0.149,
      "avgTime": 138.496,
      "avgSpread": 8.956
    },
    "st_dirt1200": {
      "n": 9,
      "avgMargin": 4.233,
      "maxMargin": 10.8,
      "over10": 1,
      "playerWins": 3,
      "aiStamina": 0.154,
      "avgTime": 70.874,
      "avgSpread": 4.551
    },
    "st_dirt1650": {
      "n": 9,
      "avgMargin": 2.705,
      "maxMargin": 6.065,
      "over10": 0,
      "playerWins": 1,
      "aiStamina": 0.166,
      "avgTime": 102.706,
      "avgSpread": 6.467
    },
    "st_dirt1800": {
      "n": 9,
      "avgMargin": 5.01,
      "maxMargin": 12.541,
      "over10": 1,
      "playerWins": 4,
      "aiStamina": 0.162,
      "avgTime": 109.852,
      "avgSpread": 7.224
    }
  },
  "overall": {
    "n": 117,
    "avgMargin": 4.794,
    "maxMargin": 16.089,
    "over10": 14,
    "playerWins": 52,
    "aiStamina": 0.159,
    "avgTime": 94.641,
    "avgSpread": 6.426
  }
}
```
