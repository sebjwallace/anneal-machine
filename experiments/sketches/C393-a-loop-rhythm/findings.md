# C393 · A loop rhythm: findings

Ring fibres grown (`grow.js`): each of the seven red units' fibres seek the next unit anticlockwise; 91% and 100% of fibres connected, all to the next unit except 2 of 140 in tissue 2. In tissue 1 the link closing the ring is weak (8 fibres, delays 5 to 100). Part 1 as designed; Part 2 (disclosed): fibres end in arbors (6 target cells each) instead of one cell. 36 runs per part, 600 steps each.

## Part 1 (one cell per fibre end)
No laps anywhere. Fibre pulses reach the next unit, but one excited cell cannot ignite a unit at threshold 4: at most 8 unit events per run, none in order past one step. Outputs in `part1/`.

## Part 2 (fibre arbors of 6)

| Tissue · net · β | In order (3 repeats) | Laps | Lap times (steps) | Alive at the end |
|---|---|---|---|---|
| 1 · ring · 0 | 42, 20, 33% | 1, 0, 0 | 10 to 42 (mixed) | no |
| 1 · ring · 10 | 46, 41, 60% | 1, 0, 0 | 10 to 41 | no |
| 1 · ring · 20 | 100, 30, 100% | 0 | (5 to 11 events) | no |
| 2 · ring · 0 | 94, 18, 34% | 6, 0, 0 | 51 to 56 in r1 | yes |
| 2 · ring · 10 | 71, 46, 24% | 7, 4, 0 | 52 to 58 in r1, r2 | yes |
| **2 · ring · 20** | **99, 100, 96%** | **9, 10, 6** | **51 to 58** | **yes** |
| 1 and 2 · control · any | 5 to 23% | 0 | about 27 (back and forth) | mostly yes |

Ring delay (sum of the fastest fibre delays round the ring): 27 steps (tissue 1), 37 (tissue 2).

## Predictions

- **Ring at β 10: in order at least 70% for at least 2 laps in most runs: no** (1 of 6 runs). **At β 20 in tissue 2, all three runs do far better** (96 to 100% in order, 6 to 10 laps, still going at the end).
- **Lap time within 30% of the ring delay: no.** Laps take 51 to 58 steps against 37: each unit adds two or three steps of local spread (fibre arbor on the wall, then into the centre) before its own fibres fire, about 7 × 2.5 = 17 steps per lap, which accounts for the difference.
- **Without a brake, out of order (under 50%): 5 of 6 runs.**
- **Control: no laps: yes.** But with arbors the control is not quiet: opposite units ignite each other back and forth (a ping-pong with a period of about 27 steps), and activity is still going at the end in most runs.
- Tissue 1 never sustains the loop: its ring has a weak closing link (few fibres, long delays), and the activity dies at that gap.

## By eye (`video-s2-ring-b20-r2.mp4`, 260 steps)
A burst lights up one red unit; magenta pulses run along the bundle to the next unit anticlockwise; it lights up; its pulses carry on to the next; and so on round the body, lap after lap, at about one lap every 55 steps, with the rest of the tissue quiet.
