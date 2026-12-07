# V2.6.2 Burst & Pack Balance — explicit user-authorized experimental trial
The preceding two-round calibration did NOT pass the fatigue acceptance gate. User explicitly requested to try candidate 2 anyway. This commit reconstructs candidate 2 without further parameter changes. Do not describe it as balanced or production-ready. V2 main only; V3 and preview branch untouched. No Firebase changes, no rubber band, same 19.7 m/s ceiling, manual input, going, lane bias, collision, and underlying horse data. Reduced cruise conversion slopes, moved some speed ability to push, moderated capacity modifiers, increased closer/midfield whip efficiency and duration; AI tracks third leading horse and local cover, adjusts attack timing, uses dynamic 7.5–12% planning reserve, not a player constraint. 
## Previous test evidence (recorded results, not rerun here)
Four reconstructed R2/R4/R5/R7 fields, all AI: baseline → candidate 2: half span 65.69→19.80 m; 75% span 97.61→26.19 m; mean largest adjacent gap at 75% 28.19→8.49 m; early/middle drafting 45.74→62.62%; tail margin 60.59→31.24 lengths; tail time gap 7.83→4.08 s; reserve 16.90→9.81%; >2m/s final-200m to finish slowdown 2→18 of 42 AI; ≤3% reserve 0→0. Equal abilities 4 fields: front podium 8→1, stalker 3→2, midfield 0→3, closer 1→6; closer wins 2/4, front 0/4. Prior candidate tests 24 races; scripted-player tests NOT executed because fatigue gate failed. These are comparative simulations, not exact human replay or actual browser validation.
## Current reproduction
4 equal-ability full races + isolated whip core checks, no calibration. Reproduce prior candidate 2 fingerprints (half/75%/tail and burst efficiency). No fresh four replay-field or scripted-player tests. No claim that real player feel or multiplayer is validated. Known risks: late deceleration, possible closer advantage, pack too compact, incomplete player regression. User trial override only; release gate remains failed. Rollback reference d9df7db68aab2c09245882df3fe511c113d4b3e0. New isolated V2 MQTT revision. 
```json
{
  "report": [
    {
      "n": 100,
      "half": 21.34,
      "late": 25.949,
      "split": 8.648,
      "tail": 8.19,
      "timeGap": 1.061,
      "winner": "stalker",
      "podium": [
        "stalker",
        "closer",
        "midfield"
      ]
    },
    {
      "n": 101,
      "half": 18.168,
      "late": 18.089,
      "split": 7.66,
      "tail": 11.47,
      "timeGap": 1.588,
      "winner": "midfield",
      "podium": [
        "midfield",
        "closer",
        "closer"
      ]
    },
    {
      "n": 102,
      "half": 22.963,
      "late": 27.799,
      "split": 9.886,
      "tail": 12,
      "timeGap": 1.492,
      "winner": "closer",
      "podium": [
        "closer",
        "closer",
        "front"
      ]
    },
    {
      "n": 103,
      "half": 18.046,
      "late": 17.775,
      "split": 6.602,
      "tail": 17.501,
      "timeGap": 2.339,
      "winner": "closer",
      "podium": [
        "closer",
        "midfield",
        "stalker"
      ]
    }
  ],
  "burst": {
    "f": {
      "extraMetres": 1.416,
      "cost": 1.915,
      "metresPerEnergy": 0.74,
      "duration": 0.874,
      "cruise": 16.987,
      "push": 18.111
    },
    "s": {
      "extraMetres": 2.44,
      "cost": 1.731,
      "metresPerEnergy": 1.41,
      "duration": 0.95,
      "cruise": 16.853,
      "push": 18.095
    },
    "m": {
      "extraMetres": 3.901,
      "cost": 1.475,
      "metresPerEnergy": 2.644,
      "duration": 1.045,
      "cruise": 16.752,
      "push": 18.099
    },
    "c": {
      "extraMetres": 4.307,
      "cost": 1.268,
      "metresPerEnergy": 3.398,
      "duration": 1.14,
      "cruise": 16.701,
      "push": 18.157
    }
  }
}
```
Run node tests/burst-pack-2.6.2-trial.cjs.
