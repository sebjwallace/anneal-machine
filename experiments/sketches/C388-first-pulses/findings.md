# C388 · First pulses: findings

12 runs on the two connectomes (built from C387, wall endings), 300 steps each, under a second in all. Videos: `video-s1-fibres-t1.mp4` (200 steps), `video-s1-local-t1.mp4` (60 steps), rebuilt by `video.py`.

## Readings

| Tissue · wiring · θ | Ever fired | Steps to 90% | First arrival at the other red units | Cells firing in the last 50 steps |
|---|---|---|---|---|
| 1 · local · 1 | 100% | 27 | 13, 4, 11, 7, 18, 20 | 0 |
| 1 · fibres · 1 | 100% | 22 | 13, 4, 11, 7, 18, 10 | 1,600 |
| 1 · fast · 1 | 100% | 15 | 13, 4, 6, 7, 11, 2 | 0 |
| 2 · local · 1 | 100% | 23 | 17, 15, 10, 8, 3, 19 | 0 |
| 2 · fibres · 1 | 100% | 21 | 17, 14, 10, 8, 3, 18 | 1,600 |
| 2 · fast · 1 | 100% | 15 | 13, 2, 10, 5, 3, 7 | 1,600 |
| 1 · any · 2 | 5% | 5 | none | 0 |
| 2 · local · 2 | 6% | 5 | none | 0 |
| 2 · fibres · 2 | 7% | 16 | one unit, at 14 | 0 |
| 2 · fast · 2 | 7% | 6 | one unit, at 2 | 0 |

## Predictions

- **θ 1: the pulse reaches almost every cell under all wirings: yes** (100%).
- **θ 1: fibres with delays shorten the time to 90% by under 10%: 1 of 2** (19% in tissue 1, 9% in tissue 2). **Fast fibres by at least 25%: yes** (44%, 35%).
- **θ 2: the local wave still spreads, slower: no.** It dies within about 5 steps: only the starting unit and a few neighbours fire (5 to 7%). Needing two active inputs at once is too much for this wiring. **Heavy fibres still trigger their targets: in one case** (tissue 2, one unit), and the activity dies there too.
- **Persistence only with fibres: yes, and much more than expected.** With fibres at θ 1, activity never stops: every cell keeps firing to the end (both tissues with delayed fibres, one with fast fibres). Local wiring alone gives one wave that passes and is gone.

## By eye (videos)
- Local only: a single wave rings out from the starting unit, crosses the tissue in about 25 steps, and leaves silence behind it.
- With fibres: the same wave, plus magenta pulses travelling round the core in the bundles; they arrive at far units after the local wave has passed and the cells have recovered, start new waves there, which send new pulses back, and the tissue never settles: waves keep circling.

## In one line
At θ 1 the tissue floods and, with fibres, reverberates forever; at θ 2 activity dies at once. There is no middle ground yet.
