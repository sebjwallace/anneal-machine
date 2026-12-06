# C479 · Do modules keep their own beat? Findings

Date: 2026-12-06. Data: `part1/out-all.txt` and `out-all.txt` (C375's 800-cell tissue, seeds 1 and 2, with 13 and 9 modules). Steps 2,000 to 8,000.

## Part 1: the rim's charge and conduction both scaled by c
| rim c | own-beat share, s1 / s2 | modules over 0.8 | periods | rim firings per cell per cycle |
|---|---|---|---|---|
| 1 | 0.37 / 0.16 | 3/13, 1/9 | all 236 / all 235 (locked) | 1.04 |
| 0.5 | 0.81 / 0.95 | 10/13, 8/9 | about 236, phases free | 0.01 |
| 0.25 | 0.69 / 0.94 | 9/13, 9/9 | about 236 | 0 |
| 0 | 0.83 / 0.86 | 11/13, 7/9 | about 236 | 0 |

- With full conduction, one beat runs the whole tissue. Every module beats with the same period and most modules' waves start elsewhere. This repeats C476's correction on the body plan's tissue.
- At every lower setting, each module keeps its own beat: its own colour in the video, its own starting cell, its own phase. Modules with a share of 0 are fused with a neighbour. They share middle cells with no rim between them, so they beat as one unit of two.
- **But the rim is dead.** Its charge (0.0065) is below its leak, so it never fires, and the kicks it gets are too small. The modules are cut apart, not merely loosely joined. There is no setting in between: the change from one beat to separate beats is a switch between c = 1 and c = 0.5.
- The modules' periods are all about 236 steps. Each module's pace is set by its fastest cell, and with a ±2% spread every module has one near the top. They are separate but have the same pace. Their phases stay wherever they started.

## Part 2: the rim keeps its charge; only its conduction is lowered
| rim c | own-beat share, s1 / s2 | periods (s1 / s2) |
|---|---|---|
| 1 | 0.37 / 0.16 | 236 / 235 |
| 0.75 | 0.08 / 0.16 | 235 / 235 |
| 0.5 | 0.40 / 0.17 | 236 / 235 |
| 0.35 | 0.21 / 0.12 | 234 / 225 |
| 0.25 | 0.23 / 0.23 | 229 / 229 |

- **A beating rim locks everything, at every setting tried.** All modules share one period, and most of their waves start outside them. The risk named in Part 2 happened: the rim is 57% of the tissue and beats with every other cell, so it sets the rhythm and drives the modules.
- At the weakest coupling (0.25), the shared period gets shorter (229, below any single cell's 236). Many weak kicks from all sides add up and push cells over sooner. The tissue becomes one coupled oscillator, faster than any of its parts.

## In short
The body plan's layout can give each module its own beat, but only by silencing the tissue between modules. Wherever the in-between tissue beats too, even when it conducts at a quarter strength, everything locks into one rhythm. The cause is that every cell is an oscillator with nearly the same pace. Oscillators with the same pace lock even with weak coupling. Two things are missing for "own beat, but still hearing each other": real pace differences between modules, and in-between tissue that passes beats on without making its own.
