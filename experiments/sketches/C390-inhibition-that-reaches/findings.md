# C390 · Inhibition that reaches: findings

Part 1 as designed (whole-unit inputs, threshold 1). Part 2 (disclosed): graded inputs (each link 0.35 of threshold), added after Part 1 showed the brake acting like an on/off switch. Seconds in all.

## Part 1 (whole-unit inputs)

| Tissue · mode | Ever fired | Far red units reached | Firing in last 50 steps | Contained |
|---|---|---|---|---|
| 1 · wide H 2 | 61% | 5 of 6 | 783 | no |
| 1 · wide H 3 | 25% | 2 of 6 | 248 | no |
| 1 · brake β 5 / 10 / 20 | 5% | 0 | 0 | no (died) |
| 2 · wide H 2 | 64% | 6 of 6 | 734 | no |
| 2 · wide H 3 | 8% | 2 of 6 | 0 | **yes** |
| 2 · brake β 5 / 10 / 20 | 7% | 1 of 6 (by a heavy fibre) | 0 | yes, barely |

## Part 2 (graded inputs, 0.35 per link)
Every run, including the control with no inhibition or brake, dies at once: only the starting unit fires (1 to 3% of cells). A cell needs about three firing neighbours at the same moment, and in this wiring the cells next to a firing unit rarely get three.

## Predictions (Part 1)

- **Wide H 3 contained in both tissues: 1 of 2. Wide H 2 under 80% fired: yes (61%, 64%), not contained: yes.**
- **Brake β 10 contained in both: 1 of 2** (and only because a heavy fibre carries the pulse to one unit). **β 20 stops before any far unit: 1 of 2. β 5 floods: no** (it dies).
- **Contained runs reach at least half of the far units: no** (2 of 6 and 1 of 6).

## Why
- **The cells are all-or-nothing.** At threshold 1 one firing neighbour is enough (flood); any rise in threshold, by a brake or by grading, means a cell needs two or more firing neighbours at once, and on this wiring such waves cannot keep going (C388's threshold 2, and Part 2 here). The global brake is therefore an on/off switch: the starting burst alone raises the threshold above 1 and the wave stops.
- Wide inhibition at three hops does contain the wave in one tissue: the pulse reaches two far units by fibres and stops. In the other it leaves patches firing.
- The deeper limit is **density**: each cell has about six to seven local links. A wave that needs several coincident inputs to keep going needs cells with many more links (cortical cells have thousands), so that "three of many" is a robust condition that inhibition can then tune.
