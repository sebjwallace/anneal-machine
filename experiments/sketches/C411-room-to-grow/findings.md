# C411 · Room to grow: findings

C410's pulse paradigm with growth from 60 to 600 cells, where a cell may divide only with fewer than 5 touching neighbours. Seeds 1 and 2; at most 25,000 steps. Readings in `out-all.txt`. Picture: `sheet.png` (end states: room + own s1, s2; room + cycle s1, s2; room + random s1, s2). Video (not committed): `video-room-own-s2.mp4`.

## Readings

| Arm | Births at the outline | Outline ratio (packed disc of 600: 0.98) | Pieces | Sorting | Steps to 600 |
|---|---|---|---|---|---|
| room + own | 99%, 95% | 0.83, 1.09 | 1, 3 | 0.96, 1.00 | 11,425; 10,221 |
| room + cycle | 99%, 100% | 0.83, 0.79 | 2, 1 | 0.96, 0.97 | 11,521; 12,437 |
| room + random | 99%, 98% | 1.01, 1.04 | 2, 2 | 0.99, 1.00 | not reached (457, 480 cells at 25,000) |

## Predictions
- **Births at the outline ≥ 70%: yes** in every arm (95% to 100%).
- **room + own and room + cycle: outline ratio ≥ 1.2 (lobed or armed): no.** By eye, every type grows into a **round body**; the bodies touch or separate (1 to 3 pieces), with no lobes or arms. The ratio reads below a disc's in some runs: newborn cells pack tighter than the reference disc's spacing, so the reading is biased low (see disclosures); the pictures are the judge here.
- **room + random: under 1.2: yes** (1.01, 1.04), round bodies.

## By eye
- With room required, growth moves to the edges and is slow; the three types sort completely and each grows into its own round body; often the bodies part company (separate pieces). Nothing branches: every growing front stays smooth and round.
