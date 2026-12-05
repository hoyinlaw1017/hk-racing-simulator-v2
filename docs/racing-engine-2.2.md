# V2.2 Alpha

Solo assisted difficulty reduces AI requested effort by up to 0.020, with a smooth 1000–1200m ramp. Player cruise and push assistance are also scaled over this range to prevent a short-sprint exploit. Standard and multiplayer do not use this reduction. Both modes have guided pacing, non-stacking whips and steering assist with manual input priority. Collision core 1.70m x 0.32 lane units is a deliberate gameplay abstraction; 2.45m margin unit unchanged. Visual overlap can occur. Replay b records braking/constraint; lc rejected lateral move; pc effort limiting. Fixtures contain only game-generated race parameters and selected mount numbers, not original replay frames or inputs. Run `node tests/playability-regression.cjs`. Headless testing does not prove browser or multiplayer playability.

## Paired headless evaluation

7 uploaded race fields, 5 seeds each, same selected mounts and synthetic controls, 35 races per policy per version.

| Policy | V2.1 wins / top 3 | V2.2 wins / top 3 | V2.1 avg rank | V2.2 avg rank | V2.1 exhausted | V2.2 exhausted |
|---|---:|---:|---:|---:|---:|---:|
| Mid-race urge | 0 / 0 | 3 / 17 | 10.371 | 4.771 | 35 | 0 |
| Constant urge | 0 / 0 | 3 / 14 | 11.114 | 5.514 | 35 | 0 |
| Hold early, urge late | 0 / 1 | 9 / 23 | 9.286 | 3.771 | 20 | 0 |
| Manual steering, late urge | 0 / 0 | 8 / 23 | 10.029 | 3.743 | 35 | 0 |

Recorded front-braking time (seconds, mid-race urge) 2.311 -> 0.025. Constant urge 2.673 -> 6.266; caution: b definition changed and steering rejection was not measured in 2.1. Manual steering's new rejected-lane time averages 1.488 simulated seconds. Sampled collision-core overlaps (<1.60m longitudinal and <0.30 lane difference) = 0 in these simulations, not a proof at all instants.

No-input assisted policy: 5/35 wins, 13/35 top three; standard mid-race: 3/35 wins, 16/35 top three. No guarantee of a win; earlier handling and timing matter. Pure AI front/stalker wins 16/35 -> 15/35. In 36 controlled equal-ability tests (12 seeds each at 1200, 1600, 2400m, draw rotated), front/stalker wins 27 -> 11; closer wins 6 -> 16. This is a limited synthetic sensitivity test, with possible overcorrection toward closers.

The original R1 1000m fixture, 20 seeds with imperfect synthetic control, mid-race policy average winning margin 2.742, wins 13/20, >10 lengths 0/20; constant urge 2.176, wins 3/20. The original exact timing script at 30 seeds produced:
```json
{
  "ai": {
    "n": 30,
    "avgMargin": 4.117,
    "maxMargin": 11.794,
    "over10": 3,
    "playerWins": 28,
    "aiStamina": 0.19,
    "avgTime": 57.68,
    "avgSpread": 3.175
  },
  "mid": {
    "n": 30,
    "avgMargin": 4.447,
    "maxMargin": 11.761,
    "over10": 3,
    "playerWins": 28,
    "aiStamina": 0.189,
    "avgTime": 57.677,
    "avgSpread": 3.18
  },
  "spam": {
    "n": 30,
    "avgMargin": 3.05,
    "maxMargin": 9.74,
    "over10": 0,
    "playerWins": 21,
    "aiStamina": 0.19,
    "avgTime": 57.948,
    "avgSpread": 2.912
  },
  "late": {
    "n": 30,
    "avgMargin": 2.215,
    "maxMargin": 7.347,
    "over10": 0,
    "playerWins": 4,
    "aiStamina": 0.191,
    "avgTime": 58.284,
    "avgSpread": 2.585
  },
  "idle": {
    "n": 30,
    "avgMargin": 2.14,
    "maxMargin": 7.458,
    "over10": 0,
    "playerWins": 3,
    "aiStamina": 0.191,
    "avgTime": 58.333,
    "avgSpread": 2.528
  }
}
```

Unit checks: open line beside slower horse selected at lane 2.58 from lane 3; repeated tap during boost consumes zero additional energy; low-energy reserve guard rejects the attempted whip.

## Outstanding

Constant urge can still run into traffic; front-biased and rear-biased outcomes need larger sampling. Match race-class and track-specific timing/odds to empirical data. Actual browser UI/touchscreen usability, real multiplayer sessions and Pages availability have not been validated. Do not claim final balance.
