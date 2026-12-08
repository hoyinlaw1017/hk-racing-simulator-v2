# V2.7.2 front reference candidate
Preserve closer, stalker, midfield traits byte-for-byte; same isolated response for all three. Front-only changes: cruise cost .61→.59, push cost 1.28→1.23, excess-speed work 1→.90, burst .64→.88, efficiency .94→1.02, duration .95→1.10, burst reserve threshold .14→.12. Gate separately tested: preserve fallback speed while awaiting reaction (same human/AI, early and slow until .60s); no distance teleport; ordinary physics after release. Initial lateral draw and ranking remain unchanged. Entertainment vehicles unchanged. No AI policy change, no speed ceiling change, no cooldown or common running cost change. Compare base, front-only and combined for causal attribution. 18 full races, batches 3, 1 parameter round; 8 short gate starts plus isolated 1-second tests, no private replay fixtures. Fixed seed and equal abilities; front player script push <8% and >=78%, hold 30–48%, otherwise cruise, wheel every .40s in last 200m, no manual steering. No browser or remote-client test. No promotion, V3 untouched. Gate fix affects every style's opening, not their trait values; field results cannot be assumed unchanged. Not evidence of statistical balance.

```json
{
  "short": [
    [
      {
        "style": "front",
        "pct": 0.4,
        "extraMetres": 1.0004386319674765,
        "extraEnergy": 0.8474320616095312,
        "eff": 1.1805531998250565,
        "dv04": 0.6374333692744756,
        "peak": 18.657109511085185,
        "plainEnergy": 3.199635947199795
      },
      {
        "style": "front",
        "pct": 0.1,
        "extraMetres": 0.4092595291801828,
        "extraEnergy": 0.7447108321863016,
        "eff": 0.5495549567591087,
        "dv04": 0.3326016356017405,
        "peak": 17.622208220632853,
        "plainEnergy": 3.199635947200008
      },
      {
        "style": "stalker",
        "pct": 0.4,
        "extraMetres": 1.8572499639507214,
        "extraEnergy": 0.8301288718000421,
        "eff": 2.237303179111794,
        "dv04": 1.0830174575997091,
        "peak": 18.844278062279734,
        "plainEnergy": 3.5463356303374383
      },
      {
        "style": "stalker",
        "pct": 0.1,
        "extraMetres": 1.1958398330686535,
        "extraEnergy": 0.693205499604324,
        "eff": 1.7250870539129148,
        "dv04": 0.7436274104839562,
        "peak": 17.627995564006362,
        "plainEnergy": 3.546335630337529
      },
      {
        "style": "midfield",
        "pct": 0.4,
        "extraMetres": 3.677118709892831,
        "extraEnergy": 0.8176142986370678,
        "eff": 4.4973757381964194,
        "dv04": 1.7355518779865093,
        "peak": 19.38465401155406,
        "plainEnergy": 3.5816082968752028
      },
      {
        "style": "midfield",
        "pct": 0.1,
        "extraMetres": 2.8463495095021756,
        "extraEnergy": 0.6489691030345206,
        "eff": 4.385955350097414,
        "dv04": 1.3860120662627864,
        "peak": 18.021183933940105,
        "plainEnergy": 3.5816082968749896
      },
      {
        "style": "closer",
        "pct": 0.4,
        "extraMetres": 3.6815612488692153,
        "extraEnergy": 0.7132195915056556,
        "eff": 5.161890240700184,
        "dv04": 2.3300283875431695,
        "peak": 20.297241018357877,
        "plainEnergy": 5.044337125318918
      },
      {
        "style": "closer",
        "pct": 0.1,
        "extraMetres": 3.37590624128746,
        "extraEnergy": 0.6402073641938557,
        "eff": 5.273144968487477,
        "dv04": 2.2644446604425994,
        "peak": 19.49429757384613,
        "plainEnergy": 5.044337125318732
      }
    ],
    [
      {
        "style": "front",
        "pct": 0.4,
        "extraMetres": 1.6100829453000927,
        "extraEnergy": 0.8561995318978006,
        "eff": 1.880499679474572,
        "dv04": 0.9056359296450616,
        "peak": 18.92604934842879,
        "plainEnergy": 3.074650168012596
      },
      {
        "style": "front",
        "pct": 0.1,
        "extraMetres": 0.9853566162765972,
        "extraEnergy": 0.7264877729114385,
        "eff": 1.3563292501506639,
        "dv04": 0.598628783773357,
        "peak": 17.89921899345195,
        "plainEnergy": 3.0746501680124894
      },
      {
        "style": "stalker",
        "pct": 0.4,
        "extraMetres": 1.8572499639507214,
        "extraEnergy": 0.8301288718000421,
        "eff": 2.237303179111794,
        "dv04": 1.0830174575997091,
        "peak": 18.844278062279734,
        "plainEnergy": 3.5463356303374383
      },
      {
        "style": "stalker",
        "pct": 0.1,
        "extraMetres": 1.1958398330686535,
        "extraEnergy": 0.693205499604324,
        "eff": 1.7250870539129148,
        "dv04": 0.7436274104839562,
        "peak": 17.627995564006362,
        "plainEnergy": 3.546335630337529
      },
      {
        "style": "midfield",
        "pct": 0.4,
        "extraMetres": 3.677118709892831,
        "extraEnergy": 0.8176142986370678,
        "eff": 4.4973757381964194,
        "dv04": 1.7355518779865093,
        "peak": 19.38465401155406,
        "plainEnergy": 3.5816082968752028
      },
      {
        "style": "midfield",
        "pct": 0.1,
        "extraMetres": 2.8463495095021756,
        "extraEnergy": 0.6489691030345206,
        "eff": 4.385955350097414,
        "dv04": 1.3860120662627864,
        "peak": 18.021183933940105,
        "plainEnergy": 3.5816082968749896
      },
      {
        "style": "closer",
        "pct": 0.4,
        "extraMetres": 3.6815612488692153,
        "extraEnergy": 0.7132195915056556,
        "eff": 5.161890240700184,
        "dv04": 2.3300283875431695,
        "peak": 20.297241018357877,
        "plainEnergy": 5.044337125318918
      },
      {
        "style": "closer",
        "pct": 0.1,
        "extraMetres": 3.37590624128746,
        "extraEnergy": 0.6402073641938557,
        "eff": 5.273144968487477,
        "dv04": 2.2644446604425994,
        "peak": 19.49429757384613,
        "plainEnergy": 5.044337125318732
      }
    ],
    [
      {
        "style": "front",
        "pct": 0.4,
        "extraMetres": 1.6100829453000927,
        "extraEnergy": 0.8561995318978006,
        "eff": 1.880499679474572,
        "dv04": 0.9056359296450616,
        "peak": 18.92604934842879,
        "plainEnergy": 3.074650168012596
      },
      {
        "style": "front",
        "pct": 0.1,
        "extraMetres": 0.9853566162765972,
        "extraEnergy": 0.7264877729114385,
        "eff": 1.3563292501506639,
        "dv04": 0.598628783773357,
        "peak": 17.89921899345195,
        "plainEnergy": 3.0746501680124894
      },
      {
        "style": "stalker",
        "pct": 0.4,
        "extraMetres": 1.8572499639507214,
        "extraEnergy": 0.8301288718000421,
        "eff": 2.237303179111794,
        "dv04": 1.0830174575997091,
        "peak": 18.844278062279734,
        "plainEnergy": 3.5463356303374383
      },
      {
        "style": "stalker",
        "pct": 0.1,
        "extraMetres": 1.1958398330686535,
        "extraEnergy": 0.693205499604324,
        "eff": 1.7250870539129148,
        "dv04": 0.7436274104839562,
        "peak": 17.627995564006362,
        "plainEnergy": 3.546335630337529
      },
      {
        "style": "midfield",
        "pct": 0.4,
        "extraMetres": 3.677118709892831,
        "extraEnergy": 0.8176142986370678,
        "eff": 4.4973757381964194,
        "dv04": 1.7355518779865093,
        "peak": 19.38465401155406,
        "plainEnergy": 3.5816082968752028
      },
      {
        "style": "midfield",
        "pct": 0.1,
        "extraMetres": 2.8463495095021756,
        "extraEnergy": 0.6489691030345206,
        "eff": 4.385955350097414,
        "dv04": 1.3860120662627864,
        "peak": 18.021183933940105,
        "plainEnergy": 3.5816082968749896
      },
      {
        "style": "closer",
        "pct": 0.4,
        "extraMetres": 3.6815612488692153,
        "extraEnergy": 0.7132195915056556,
        "eff": 5.161890240700184,
        "dv04": 2.3300283875431695,
        "peak": 20.297241018357877,
        "plainEnergy": 5.044337125318918
      },
      {
        "style": "closer",
        "pct": 0.1,
        "extraMetres": 3.37590624128746,
        "extraEnergy": 0.6402073641938557,
        "eff": 5.273144968487477,
        "dv04": 2.2644446604425994,
        "peak": 19.49429757384613,
        "plainEnergy": 5.044337125318732
      }
    ]
  ],
  "gate": [
    [
      {
        "grade": "perfect",
        "v0": 3.2949217999999996,
        "pre": 4.3311247999999996,
        "post": 6.4835557999999995,
        "gain": 2.152431,
        "x1": 25.512155514999982,
        "v1": 15.809382799999979,
        "first": 1,
        "rank": 2,
        "events": 7
      },
      {
        "grade": "good",
        "v0": 3.2949217999999996,
        "pre": 6.921632300000005,
        "post": 6.921632300000005,
        "gain": 0,
        "x1": 20.766045160000004,
        "v1": 13.656951799999991,
        "first": 1,
        "rank": 3,
        "events": 7
      },
      {
        "grade": "slow",
        "v0": 3.2949217999999996,
        "pre": null,
        "post": null,
        "gain": null,
        "x1": 20.766045160000004,
        "v1": 13.656951799999991,
        "first": 1,
        "rank": 3,
        "events": 7
      },
      {
        "grade": "early",
        "v0": 2.5509071999999997,
        "pre": null,
        "post": null,
        "gain": null,
        "x1": 18.94320939,
        "v1": 12.912937199999993,
        "first": 8,
        "rank": 8,
        "events": 7
      }
    ],
    [
      {
        "grade": "perfect",
        "v0": 3.2949217999999996,
        "pre": 3.2949217999999996,
        "post": 6.4835557999999995,
        "gain": 3.188634,
        "x1": 25.385220647499978,
        "v1": 15.809382799999979,
        "first": 1,
        "rank": 2,
        "events": 7
      },
      {
        "grade": "good",
        "v0": 3.2949217999999996,
        "pre": 3.2949217999999996,
        "post": 5.3143899999999995,
        "gain": 2.0194682,
        "x1": 16.651559670375,
        "v1": 12.049709499999993,
        "first": 1,
        "rank": 4,
        "events": 7
      },
      {
        "grade": "slow",
        "v0": 3.2949217999999996,
        "pre": null,
        "post": null,
        "gain": null,
        "x1": 10.276288748541669,
        "v1": 7.6124343000000065,
        "first": 1,
        "rank": 6,
        "events": 7
      },
      {
        "grade": "early",
        "v0": 2.5509071999999997,
        "pre": null,
        "post": null,
        "gain": null,
        "x1": 8.453452978541671,
        "v1": 6.868419700000005,
        "first": 8,
        "rank": 8,
        "events": 7
      }
    ]
  ],
  "fields": [
    {
      "label": "base",
      "player": false,
      "rows": [
        {
          "distance": 1200,
          "going": "G",
          "seed": 42,
          "half": 21.347623590639273,
          "tail": 10.77422509995888,
          "winner": "closer",
          "per": [
            {
              "n": 8,
              "style": "closer",
              "rank": 1,
              "margin": 0,
              "time": 70.25887675266392,
              "energyHalf": 72.22492990289386,
              "energyFinish": 12.55620042321456,
              "slow": false
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 2,
              "margin": 0.023875056349021442,
              "time": 70.26176794400021,
              "energyHalf": 69.6598128130288,
              "energyFinish": 14.274257564801417,
              "slow": true
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 3,
              "margin": 1.8781227886923237,
              "time": 70.48631128750961,
              "energyHalf": 76.79961937873263,
              "energyFinish": 21.272767351289396,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 4,
              "margin": 1.998010175339325,
              "time": 70.50082925842189,
              "energyHalf": 60.697895961527294,
              "energyFinish": 13.785409813117658,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 5,
              "margin": 6.423484788065749,
              "time": 71.03673977826475,
              "energyHalf": 56.082867983569706,
              "energyFinish": 12.192398471018008,
              "slow": true
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 6,
              "margin": 6.996447080931959,
              "time": 71.10612364035657,
              "energyHalf": 66.12118140276742,
              "energyFinish": 12.582305566119024,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 7,
              "margin": 8.714147673622618,
              "time": 71.31413157128358,
              "energyHalf": 59.784133010827475,
              "energyFinish": 13.383754193398337,
              "slow": true
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 8,
              "margin": 10.77422509995888,
              "time": 71.56360021839537,
              "energyHalf": 63.71741813415244,
              "energyFinish": 14.096310009692832,
              "slow": false
            }
          ],
          "taps": 0
        },
        {
          "distance": 1600,
          "going": "Y",
          "seed": 43,
          "half": 15.843798563348287,
          "tail": 25.34698599138863,
          "winner": "midfield",
          "per": [
            {
              "n": 3,
              "style": "midfield",
              "rank": 1,
              "margin": 0,
              "time": 98.74557951460399,
              "energyHalf": 71.29313647412096,
              "energyFinish": 14.127355105874448,
              "slow": true
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 2,
              "margin": 0.6775692854726793,
              "time": 98.84449618062597,
              "energyHalf": 73.41202393433323,
              "energyFinish": 13.755906199034236,
              "slow": false
            },
            {
              "n": 8,
              "style": "closer",
              "rank": 3,
              "margin": 3.180852869690559,
              "time": 99.20994436661574,
              "energyHalf": 77.90585982651285,
              "energyFinish": 13.037339315909813,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 4,
              "margin": 7.331125154888485,
              "time": 99.81583236410489,
              "energyHalf": 72.45641232699013,
              "energyFinish": 12.967125946875823,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 5,
              "margin": 17.30530331840806,
              "time": 101.27193799255926,
              "energyHalf": 57.19904219717668,
              "energyFinish": 12.500555658984917,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 6,
              "margin": 18.16760858876853,
              "time": 101.39782380861678,
              "energyHalf": 67.57319771373025,
              "energyFinish": 11.103924292126768,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 7,
              "margin": 19.626688734529104,
              "time": 101.61083131437586,
              "energyHalf": 57.04226761840672,
              "energyFinish": 12.336730126622895,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 25.34698599138863,
              "time": 102.4459233786634,
              "energyHalf": 58.63326629302369,
              "energyFinish": 12.927340700836842,
              "slow": false
            }
          ],
          "taps": 0
        },
        {
          "distance": 2000,
          "going": "GY",
          "seed": 44,
          "half": 25.686949105129656,
          "tail": 25.879723288292336,
          "winner": "closer",
          "per": [
            {
              "n": 8,
              "style": "closer",
              "rank": 1,
              "margin": 0,
              "time": 120.05875797090333,
              "energyHalf": 77.55370178114063,
              "energyFinish": 11.518807241165884,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 2,
              "margin": 7.690364252134252,
              "time": 121.01661084621898,
              "energyHalf": 73.47613789802767,
              "energyFinish": 12.076245962462561,
              "slow": false
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 3,
              "margin": 10.857053032298493,
              "time": 121.41102934888852,
              "energyHalf": 69.16130513374821,
              "energyFinish": 14.096565034641689,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 4,
              "margin": 11.91356416474998,
              "time": 121.54262028435569,
              "energyHalf": 64.09471866648731,
              "energyFinish": 13.988440639237648,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 5,
              "margin": 13.579491757223249,
              "time": 121.75011546692463,
              "energyHalf": 60.346106235371096,
              "energyFinish": 12.257050786047625,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 6,
              "margin": 21.369168693754247,
              "time": 122.7203379696319,
              "energyHalf": 62.82481687080506,
              "energyFinish": 13.183217605978621,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 7,
              "margin": 23.395051545567846,
              "time": 122.97266642262082,
              "energyHalf": 54.796084525616756,
              "energyFinish": 12.314589336734675,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 25.879723288292336,
              "time": 123.2821381062701,
              "energyHalf": 62.42250740530425,
              "energyFinish": 13.193847753314007,
              "slow": true
            }
          ],
          "taps": 0
        }
      ]
    },
    {
      "label": "base",
      "player": true,
      "rows": [
        {
          "distance": 1200,
          "going": "G",
          "seed": 42,
          "half": 13.534976109927584,
          "tail": 7.333962483057694,
          "winner": "midfield",
          "per": [
            {
              "n": 7,
              "style": "midfield",
              "rank": 1,
              "margin": 0,
              "time": 70.41996643065879,
              "energyHalf": 69.6598128130288,
              "energyFinish": 13.973747065627373,
              "slow": false
            },
            {
              "n": 8,
              "style": "closer",
              "rank": 2,
              "margin": 0.7361635888039632,
              "time": 70.51429203669491,
              "energyHalf": 74.10564754430582,
              "energyFinish": 31.960596495672814,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 3,
              "margin": 0.9689856447378646,
              "time": 70.54412383204385,
              "energyHalf": 75.31532013673392,
              "energyFinish": 23.753207719109696,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 4,
              "margin": 3.8303315210644913,
              "time": 70.91075183153778,
              "energyHalf": 64.70168127913952,
              "energyFinish": 15.71609799793418,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 5,
              "margin": 5.28918486084941,
              "time": 71.09767662310021,
              "energyHalf": 58.65264308023991,
              "energyFinish": 12.382502757213683,
              "slow": true
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 6,
              "margin": 5.298501545907636,
              "time": 71.0988703821746,
              "energyHalf": 61.66335784601916,
              "energyFinish": 19.956909424799207,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 7,
              "margin": 5.464784151367848,
              "time": 71.12017639047471,
              "energyHalf": 67.6546468417457,
              "energyFinish": 15.587240907380572,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 8,
              "margin": 7.333962483057694,
              "time": 71.35967666134886,
              "energyHalf": 63.71741813415244,
              "energyFinish": 13.9429913131291,
              "slow": false
            }
          ],
          "taps": 11
        },
        {
          "distance": 1600,
          "going": "Y",
          "seed": 43,
          "half": 14.443073914107686,
          "tail": 27.684585893133935,
          "winner": "midfield",
          "per": [
            {
              "n": 7,
              "style": "midfield",
              "rank": 1,
              "margin": 0,
              "time": 99.01342296438133,
              "energyHalf": 73.38824508533654,
              "energyFinish": 13.522619836529044,
              "slow": false
            },
            {
              "n": 8,
              "style": "closer",
              "rank": 2,
              "margin": 0.9544487464683675,
              "time": 99.14288281992944,
              "energyHalf": 78.85982573003287,
              "energyFinish": 13.096064386037705,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 3,
              "margin": 1.1122788736991724,
              "time": 99.16429063836709,
              "energyHalf": 70.5541472503282,
              "energyFinish": 14.200923036519688,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 4,
              "margin": 11.2480094059453,
              "time": 100.53908442947885,
              "energyHalf": 71.73703891345048,
              "energyFinish": 13.333130687842447,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 5,
              "margin": 11.770663986566596,
              "time": 100.60997643573812,
              "energyHalf": 62.51891544183847,
              "energyFinish": 11.235700667567984,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 6,
              "margin": 19.207595465137537,
              "time": 101.6187095693919,
              "energyHalf": 57.04226761840672,
              "energyFinish": 12.203961883468764,
              "slow": true
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 7,
              "margin": 21.436536609037343,
              "time": 101.92103947404337,
              "energyHalf": 68.89946419172942,
              "energyFinish": 11.672104086745843,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 27.684585893133935,
              "time": 102.76851458548289,
              "energyHalf": 57.7908683895661,
              "energyFinish": 13.195201773086048,
              "slow": false
            }
          ],
          "taps": 11
        },
        {
          "distance": 2000,
          "going": "GY",
          "seed": 44,
          "half": 19.05215843031658,
          "tail": 18.625210049196127,
          "winner": "closer",
          "per": [
            {
              "n": 8,
              "style": "closer",
              "rank": 1,
              "margin": 0,
              "time": 120.486083850085,
              "energyHalf": 75.44880511106709,
              "energyFinish": 12.082840198712384,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 2,
              "margin": 0.13494556627777693,
              "time": 120.5041884385933,
              "energyHalf": 78.9868146857439,
              "energyFinish": 11.995110338027438,
              "slow": false
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 3,
              "margin": 7.282702574343358,
              "time": 121.46314695022032,
              "energyHalf": 72.08733754449163,
              "energyFinish": 14.18799220691294,
              "slow": true
            },
            {
              "n": 5,
              "style": "front",
              "rank": 4,
              "margin": 13.361705038353035,
              "time": 122.27871904486283,
              "energyHalf": 63.17931761851782,
              "energyFinish": 12.389161237482973,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 5,
              "margin": 14.594395571515848,
              "time": 122.44409946807036,
              "energyHalf": 64.0912174256673,
              "energyFinish": 16.568537787933987,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 6,
              "margin": 17.57220895921196,
              "time": 122.84360934102013,
              "energyHalf": 63.08505223154494,
              "energyFinish": 13.88028829668991,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 7,
              "margin": 18.495485923401723,
              "time": 122.96747817181556,
              "energyHalf": 67.53425940228662,
              "energyFinish": 13.022200238726628,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 18.625210049196127,
              "time": 122.98488224059595,
              "energyHalf": 62.53922801613033,
              "energyFinish": 13.122483778888379,
              "slow": false
            }
          ],
          "taps": 10
        }
      ]
    },
    {
      "label": "front-only",
      "player": false,
      "rows": [
        {
          "distance": 1200,
          "going": "G",
          "seed": 42,
          "half": 21.347623590639273,
          "tail": 10.301000066509294,
          "winner": "midfield",
          "per": [
            {
              "n": 7,
              "style": "midfield",
              "rank": 1,
              "margin": 0,
              "time": 70.24370200062205,
              "energyHalf": 69.6598128130288,
              "energyFinish": 13.807565552270393,
              "slow": false
            },
            {
              "n": 8,
              "style": "closer",
              "rank": 2,
              "margin": 0.11842967865832475,
              "time": 70.25887675266392,
              "energyHalf": 72.22492990289386,
              "energyFinish": 12.55620042321456,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 3,
              "margin": 0.9454014138794129,
              "time": 70.36483913616259,
              "energyHalf": 61.98070283548289,
              "energyFinish": 18.14122229050121,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 4,
              "margin": 1.6179560005518479,
              "time": 70.45101558452417,
              "energyHalf": 57.55147088974973,
              "energyFinish": 12.54046581977464,
              "slow": true
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 5,
              "margin": 1.901803925535525,
              "time": 70.48738587555277,
              "energyHalf": 76.79961937873263,
              "energyFinish": 23.833522358786343,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 6,
              "margin": 6.730674569173562,
              "time": 71.10612364035657,
              "energyHalf": 66.12118140276742,
              "energyFinish": 12.582305566119024,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 7,
              "margin": 8.354049524500299,
              "time": 71.31413157128358,
              "energyHalf": 59.784133010827475,
              "energyFinish": 13.383754193398337,
              "slow": true
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 8,
              "margin": 10.301000066509294,
              "time": 71.56360021839537,
              "energyHalf": 63.71741813415244,
              "energyFinish": 14.096310009692832,
              "slow": false
            }
          ],
          "taps": 0
        },
        {
          "distance": 1600,
          "going": "Y",
          "seed": 43,
          "half": 15.843798563348287,
          "tail": 25.263352231045623,
          "winner": "midfield",
          "per": [
            {
              "n": 3,
              "style": "midfield",
              "rank": 1,
              "margin": 0,
              "time": 98.74557951460399,
              "energyHalf": 71.29313647412096,
              "energyFinish": 14.127355105874448,
              "slow": true
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 2,
              "margin": 0.6775692854726793,
              "time": 98.84449618062597,
              "energyHalf": 73.41202393433323,
              "energyFinish": 13.755906199034236,
              "slow": false
            },
            {
              "n": 8,
              "style": "closer",
              "rank": 3,
              "margin": 1.8613868853820221,
              "time": 99.01731878736423,
              "energyHalf": 77.90585982651285,
              "energyFinish": 12.611897726173574,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 4,
              "margin": 5.643472417399035,
              "time": 99.56945611037777,
              "energyHalf": 72.45641232699013,
              "energyFinish": 14.11210347303737,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 5,
              "margin": 15.066315865887846,
              "time": 100.94507374588102,
              "energyHalf": 58.6399443323929,
              "energyFinish": 12.342122196487935,
              "slow": true
            },
            {
              "n": 5,
              "style": "front",
              "rank": 6,
              "margin": 16.797993445723908,
              "time": 101.19787707757705,
              "energyHalf": 58.053234375039175,
              "energyFinish": 12.056292357309937,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 7,
              "margin": 23.054509793284275,
              "time": 102.11125044216358,
              "energyHalf": 66.97902685444438,
              "energyFinish": 11.932049317865607,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 25.263352231045623,
              "time": 102.43371389261173,
              "energyHalf": 58.63326629302369,
              "energyFinish": 12.925621785813314,
              "slow": false
            }
          ],
          "taps": 0
        },
        {
          "distance": 2000,
          "going": "GY",
          "seed": 44,
          "half": 25.558703187189963,
          "tail": 26.82661411253186,
          "winner": "closer",
          "per": [
            {
              "n": 8,
              "style": "closer",
              "rank": 1,
              "margin": 0,
              "time": 119.90587732725821,
              "energyHalf": 77.18706095426185,
              "energyFinish": 11.732809383100196,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 2,
              "margin": 6.65616422454372,
              "time": 120.7521493217421,
              "energyHalf": 68.17583566269083,
              "energyFinish": 11.356941722153884,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 3,
              "margin": 9.175347338294875,
              "time": 121.07244101621129,
              "energyHalf": 60.656804376570435,
              "energyFinish": 12.10768206895062,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 4,
              "margin": 15.825632540470467,
              "time": 121.9179655453657,
              "energyHalf": 64.00146387306238,
              "energyFinish": 13.721634481092774,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 5,
              "margin": 17.86790822383649,
              "time": 122.1776227078911,
              "energyHalf": 60.62835243530014,
              "energyFinish": 12.933645914029588,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 6,
              "margin": 18.85871767413847,
              "time": 122.30359530432565,
              "energyHalf": 53.63134611522195,
              "energyFinish": 11.66426823762321,
              "slow": false
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 7,
              "margin": 20.497620922552336,
              "time": 122.51196725459802,
              "energyHalf": 64.24621583108552,
              "energyFinish": 14.062320125121612,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 26.82661411253186,
              "time": 123.3166423661599,
              "energyHalf": 59.95602604288022,
              "energyFinish": 12.961658169281447,
              "slow": false
            }
          ],
          "taps": 0
        }
      ]
    },
    {
      "label": "front-only",
      "player": true,
      "rows": [
        {
          "distance": 1200,
          "going": "G",
          "seed": 42,
          "half": 13.534976109927584,
          "tail": 7.333962483057694,
          "winner": "midfield",
          "per": [
            {
              "n": 7,
              "style": "midfield",
              "rank": 1,
              "margin": 0,
              "time": 70.41996643065879,
              "energyHalf": 69.6598128130288,
              "energyFinish": 13.973747065627373,
              "slow": false
            },
            {
              "n": 8,
              "style": "closer",
              "rank": 2,
              "margin": 0.6541022645708383,
              "time": 70.50377741160595,
              "energyHalf": 74.10564754430582,
              "energyFinish": 26.565461885603963,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 3,
              "margin": 0.9689856447378646,
              "time": 70.54412383204385,
              "energyHalf": 75.31532013673392,
              "energyFinish": 24.93380327239328,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 4,
              "margin": 1.7498772847195514,
              "time": 70.6441805019336,
              "energyHalf": 59.80847732893317,
              "energyFinish": 13.488234025986726,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 5,
              "margin": 2.767157945812124,
              "time": 70.77452600709813,
              "energyHalf": 65.59827972669703,
              "energyFinish": 20.385892016157143,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 6,
              "margin": 5.298501545907636,
              "time": 71.0988703821746,
              "energyHalf": 61.66335784601916,
              "energyFinish": 19.88367963630423,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 7,
              "margin": 5.464784151367848,
              "time": 71.12017639047471,
              "energyHalf": 67.6546468417457,
              "energyFinish": 15.587240907380572,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 8,
              "margin": 7.333962483057694,
              "time": 71.35967666134886,
              "energyHalf": 63.71741813415244,
              "energyFinish": 13.9429913131291,
              "slow": false
            }
          ],
          "taps": 11
        },
        {
          "distance": 1600,
          "going": "Y",
          "seed": 43,
          "half": 16.32876251795767,
          "tail": 26.0261948369249,
          "winner": "midfield",
          "per": [
            {
              "n": 7,
              "style": "midfield",
              "rank": 1,
              "margin": 0,
              "time": 99.01342296438133,
              "energyHalf": 73.38824508533654,
              "energyFinish": 13.522619836529044,
              "slow": false
            },
            {
              "n": 8,
              "style": "closer",
              "rank": 2,
              "margin": 0.9544487464683675,
              "time": 99.14288281992944,
              "energyHalf": 78.85982573003287,
              "energyFinish": 13.096064386037705,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 3,
              "margin": 1.5472516983771218,
              "time": 99.22328963570301,
              "energyHalf": 70.5541472503282,
              "energyFinish": 14.12664691289881,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 4,
              "margin": 10.130362783768676,
              "time": 100.3874886829328,
              "energyHalf": 70.39877694257117,
              "energyFinish": 12.882831723795169,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 5,
              "margin": 10.387680978216189,
              "time": 100.42239089890441,
              "energyHalf": 63.467502247482244,
              "energyFinish": 13.759233103060916,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 6,
              "margin": 15.959285738736815,
              "time": 101.17811418958615,
              "energyHalf": 56.17805833023071,
              "energyFinish": 12.446114899479143,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 7,
              "margin": 23.443949776352813,
              "time": 102.19332168891098,
              "energyHalf": 66.10936010712003,
              "energyFinish": 11.568323377337947,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 26.0261948369249,
              "time": 102.54357315476332,
              "energyHalf": 57.7908683895661,
              "energyFinish": 13.342079985195449,
              "slow": false
            }
          ],
          "taps": 12
        },
        {
          "distance": 2000,
          "going": "GY",
          "seed": 44,
          "half": 19.05215843031658,
          "tail": 18.625210049196127,
          "winner": "closer",
          "per": [
            {
              "n": 8,
              "style": "closer",
              "rank": 1,
              "margin": 0,
              "time": 120.486083850085,
              "energyHalf": 75.44880511106709,
              "energyFinish": 12.082840198712384,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 2,
              "margin": 0.13494556627777693,
              "time": 120.5041884385933,
              "energyHalf": 78.9868146857439,
              "energyFinish": 11.995110338027438,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 3,
              "margin": 4.417056803379958,
              "time": 121.07868572689216,
              "energyHalf": 63.92084121039489,
              "energyFinish": 12.343294675664486,
              "slow": false
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 4,
              "margin": 7.282702574343358,
              "time": 121.46314695022032,
              "energyHalf": 72.08733754449163,
              "energyFinish": 14.18799220691294,
              "slow": true
            },
            {
              "n": 1,
              "style": "front",
              "rank": 5,
              "margin": 13.52625726344703,
              "time": 122.30079572663628,
              "energyHalf": 64.99756441686155,
              "energyFinish": 19.291088114039116,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 6,
              "margin": 17.57220895921196,
              "time": 122.84360934102013,
              "energyHalf": 63.08505223154494,
              "energyFinish": 13.88028829668991,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 7,
              "margin": 18.41449835255356,
              "time": 122.956612704465,
              "energyHalf": 67.53425940228662,
              "energyFinish": 13.15206665918673,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 18.625210049196127,
              "time": 122.98488224059595,
              "energyHalf": 62.53922801613033,
              "energyFinish": 13.122483778888379,
              "slow": false
            }
          ],
          "taps": 10
        }
      ]
    },
    {
      "label": "combined",
      "player": false,
      "rows": [
        {
          "distance": 1200,
          "going": "G",
          "seed": 42,
          "half": 15.800450283113719,
          "tail": 20.453733551871032,
          "winner": "closer",
          "per": [
            {
              "n": 8,
              "style": "closer",
              "rank": 1,
              "margin": 0,
              "time": 70.37101629036601,
              "energyHalf": 75.52437329638278,
              "energyFinish": 20.30388355168506,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 2,
              "margin": 4.089245990324233,
              "time": 70.86391118724606,
              "energyHalf": 74.31849262228576,
              "energyFinish": 11.964521918381244,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 3,
              "margin": 4.6944040792090185,
              "time": 70.93685356697151,
              "energyHalf": 64.5790118823146,
              "energyFinish": 19.28522728990467,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 4,
              "margin": 8.48925998544374,
              "time": 71.39426432558177,
              "energyHalf": 66.1414748532,
              "energyFinish": 20.297539465427484,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 5,
              "margin": 10.022715159762152,
              "time": 71.57909845681385,
              "energyHalf": 61.75647591889157,
              "energyFinish": 13.345802170419747,
              "slow": true
            },
            {
              "n": 5,
              "style": "front",
              "rank": 6,
              "margin": 11.945398760869239,
              "time": 71.81084801102091,
              "energyHalf": 52.190206216030035,
              "energyFinish": 12.385719005171458,
              "slow": true
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 7,
              "margin": 16.435055242953272,
              "time": 72.35200615460037,
              "energyHalf": 51.7527609538593,
              "energyFinish": 13.799241216202816,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 8,
              "margin": 20.453733551871032,
              "time": 72.83639521687614,
              "energyHalf": 51.27974896512876,
              "energyFinish": 14.113531205517068,
              "slow": false
            }
          ],
          "taps": 0
        },
        {
          "distance": 1600,
          "going": "Y",
          "seed": 43,
          "half": 15.123861662647755,
          "tail": 21.195812005973277,
          "winner": "midfield",
          "per": [
            {
              "n": 7,
              "style": "midfield",
              "rank": 1,
              "margin": 0,
              "time": 99.50827400727063,
              "energyHalf": 67.6829341269826,
              "energyFinish": 14.008627525204147,
              "slow": true
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 2,
              "margin": 2.7996480390171943,
              "time": 99.93148138943295,
              "energyHalf": 62.219116396160764,
              "energyFinish": 13.887859809971056,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 3,
              "margin": 3.0219032372175563,
              "time": 99.96507848424325,
              "energyHalf": 75.51812549999777,
              "energyFinish": 12.065296144280678,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 4,
              "margin": 4.5379792837227475,
              "time": 100.19425535428499,
              "energyHalf": 64.88527668366069,
              "energyFinish": 13.408779678505738,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 5,
              "margin": 9.61928674919696,
              "time": 100.9623686315454,
              "energyHalf": 55.04929186373725,
              "energyFinish": 12.05625759973701,
              "slow": false
            },
            {
              "n": 8,
              "style": "closer",
              "rank": 6,
              "margin": 10.203732464507208,
              "time": 101.05071607298996,
              "energyHalf": 50.19737723792089,
              "energyFinish": 12.086806648931798,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 7,
              "margin": 21.167917687482408,
              "time": 102.70811159595969,
              "energyHalf": 52.23698237567228,
              "energyFinish": 11.86877024551761,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 21.195812005973277,
              "time": 102.7123282265294,
              "energyHalf": 53.555020817747746,
              "energyFinish": 12.914179015938503,
              "slow": false
            }
          ],
          "taps": 0
        },
        {
          "distance": 2000,
          "going": "GY",
          "seed": 44,
          "half": 23.666523426222625,
          "tail": 27.39486540975556,
          "winner": "closer",
          "per": [
            {
              "n": 8,
              "style": "closer",
              "rank": 1,
              "margin": 0,
              "time": 119.89295465179175,
              "energyHalf": 72.2504052095009,
              "energyFinish": 11.588788121311312,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 2,
              "margin": 9.565249516102334,
              "time": 121.08508542979607,
              "energyHalf": 65.21445638192094,
              "energyFinish": 11.856046774283874,
              "slow": false
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 3,
              "margin": 10.820035287180925,
              "time": 121.24147118167703,
              "energyHalf": 68.66783565069244,
              "energyFinish": 13.973952350032532,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 4,
              "margin": 11.142666704855058,
              "time": 121.28168119839567,
              "energyHalf": 60.790792519292914,
              "energyFinish": 12.207659969086112,
              "slow": true
            },
            {
              "n": 1,
              "style": "front",
              "rank": 5,
              "margin": 15.767836609898795,
              "time": 121.85812276304277,
              "energyHalf": 53.8182577903743,
              "energyFinish": 12.178407223578729,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 6,
              "margin": 21.7676461943641,
              "time": 122.60588764421661,
              "energyHalf": 62.874824193584864,
              "energyFinish": 12.78508606322818,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 7,
              "margin": 25.66159693796989,
              "time": 123.09119631511648,
              "energyHalf": 58.90226524083533,
              "energyFinish": 12.831472012269169,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 8,
              "margin": 27.39486540975556,
              "time": 123.30721605284332,
              "energyHalf": 52.92409373725597,
              "energyFinish": 13.980138676943376,
              "slow": false
            }
          ],
          "taps": 0
        }
      ]
    },
    {
      "label": "combined",
      "player": true,
      "rows": [
        {
          "distance": 1200,
          "going": "G",
          "seed": 42,
          "half": 17.921325603133255,
          "tail": 21.906214751886473,
          "winner": "closer",
          "per": [
            {
              "n": 8,
              "style": "closer",
              "rank": 1,
              "margin": 0,
              "time": 70.35275520030858,
              "energyHalf": 74.07219144990877,
              "energyFinish": 21.110488414801697,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 2,
              "margin": 3.488594609903811,
              "time": 70.77319157785344,
              "energyHalf": 65.59827972669703,
              "energyFinish": 18.72421614632035,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 3,
              "margin": 4.2413456972093115,
              "time": 70.86391118724606,
              "energyHalf": 74.31849262228576,
              "energyFinish": 11.964521918381244,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 4,
              "margin": 8.201410957213465,
              "time": 71.34116798516426,
              "energyHalf": 66.1414748532,
              "energyFinish": 16.897657622964264,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 5,
              "margin": 10.175652495911125,
              "time": 71.57909845681385,
              "energyHalf": 61.75647591889157,
              "energyFinish": 13.345802170419747,
              "slow": true
            },
            {
              "n": 5,
              "style": "front",
              "rank": 6,
              "margin": 12.190345152605701,
              "time": 71.82190399232726,
              "energyHalf": 52.190206216030035,
              "energyFinish": 12.55974341772965,
              "slow": true
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 7,
              "margin": 18.987267959076117,
              "time": 72.64105150665632,
              "energyHalf": 51.7527609538593,
              "energyFinish": 13.8140753664514,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 8,
              "margin": 21.906214751886473,
              "time": 72.99283540620469,
              "energyHalf": 51.5340872907414,
              "energyFinish": 14.093550390042223,
              "slow": false
            }
          ],
          "taps": 11
        },
        {
          "distance": 1600,
          "going": "Y",
          "seed": 43,
          "half": 12.645654343686601,
          "tail": 23.116808873024187,
          "winner": "midfield",
          "per": [
            {
              "n": 7,
              "style": "midfield",
              "rank": 1,
              "margin": 0,
              "time": 99.3988194048789,
              "energyHalf": 74.28684966750556,
              "energyFinish": 14.425283325553519,
              "slow": false
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 2,
              "margin": 0.3648689625448997,
              "time": 99.44993321325258,
              "energyHalf": 62.108557733234385,
              "energyFinish": 13.823352268084966,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 3,
              "margin": 3.2281168536814495,
              "time": 99.8510402381228,
              "energyHalf": 73.5549996790221,
              "energyFinish": 11.400358526658398,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 4,
              "margin": 5.80594004719979,
              "time": 100.2121626526348,
              "energyHalf": 71.43237340567649,
              "energyFinish": 13.424723844737334,
              "slow": true
            },
            {
              "n": 8,
              "style": "closer",
              "rank": 5,
              "margin": 5.959476556044283,
              "time": 100.23367129408433,
              "energyHalf": 52.51301160619355,
              "energyFinish": 13.140974555134887,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 6,
              "margin": 7.560753028203345,
              "time": 100.4579911106572,
              "energyHalf": 63.467502247482244,
              "energyFinish": 12.295728620816655,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 7,
              "margin": 21.76721199057073,
              "time": 102.4481472916766,
              "energyHalf": 51.3932934937045,
              "energyFinish": 13.274617335519748,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 8,
              "margin": 23.116808873024187,
              "time": 102.63720978674411,
              "energyHalf": 51.11425833710078,
              "energyFinish": 12.152747657834013,
              "slow": false
            }
          ],
          "taps": 11
        },
        {
          "distance": 2000,
          "going": "GY",
          "seed": 44,
          "half": 16.37581042147849,
          "tail": 25.12578689398098,
          "winner": "closer",
          "per": [
            {
              "n": 8,
              "style": "closer",
              "rank": 1,
              "margin": 0,
              "time": 120.50952990789551,
              "energyHalf": 80.09613585754427,
              "energyFinish": 12.101352648284616,
              "slow": false
            },
            {
              "n": 4,
              "style": "closer",
              "rank": 2,
              "margin": 4.795954197909561,
              "time": 121.15369150660341,
              "energyHalf": 77.29040091833704,
              "energyFinish": 11.694516853268695,
              "slow": false
            },
            {
              "n": 7,
              "style": "midfield",
              "rank": 3,
              "margin": 6.24384981934724,
              "time": 121.34816349690598,
              "energyHalf": 72.22101398113347,
              "energyFinish": 14.166094585207203,
              "slow": false
            },
            {
              "n": 1,
              "style": "front",
              "rank": 4,
              "margin": 13.180806948661978,
              "time": 122.27989078415473,
              "energyHalf": 64.99756441686155,
              "energyFinish": 16.27626439126113,
              "slow": false
            },
            {
              "n": 5,
              "style": "front",
              "rank": 5,
              "margin": 15.244144999390379,
              "time": 122.5570250274324,
              "energyHalf": 62.47634196105594,
              "energyFinish": 12.136392999541627,
              "slow": false
            },
            {
              "n": 2,
              "style": "stalker",
              "rank": 6,
              "margin": 17.828224077176067,
              "time": 122.90410184285729,
              "energyHalf": 67.25311643604537,
              "energyFinish": 13.255295809516083,
              "slow": true
            },
            {
              "n": 3,
              "style": "midfield",
              "rank": 7,
              "margin": 17.84176410531291,
              "time": 122.90592045200393,
              "energyHalf": 56.25168227158336,
              "energyFinish": 13.61015044622541,
              "slow": false
            },
            {
              "n": 6,
              "style": "stalker",
              "rank": 8,
              "margin": 25.12578689398098,
              "time": 123.88426335749254,
              "energyHalf": 56.9283443120968,
              "energyFinish": 13.279316802420267,
              "slow": false
            }
          ],
          "taps": 11
        }
      ]
    }
  ]
}
```
