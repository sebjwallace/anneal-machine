# C426 · Setting: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md` (Part 1, and Part 2 added before its runs). A growing one-kind engine tissue (birth with room after 3 waves; up to 3,200 cells); a cell sets (state u = 1, switching on the gene's blend bond between set cells) once it has received 6 or 12 waves since birth; set cells stop dividing. Seeds 1 and 2.

## Part 1: a strong, long bond (a = 2.0 over 0.035 to 0.06)

| arm | seed | living | set | moved in last 500 steps (set cells) | pieces |
|---|---|---|---|---|---|
| fluid (control) | 1, 2 | 3,200 | 0 | (control cells) 0.0007, 0.0005 | 1, 1 |
| set after 6 | 1, 2 | 299, 328 | all | 0, 0 | 5, 6 |
| set after 12 | 1, 2 | 3,200 | all | **0.203, 0.163** | 5, 7 |

**Failed outright.** The bond crushed set cells into dense knots that kept jittering (about 0.045 per 10 steps) and tore the colony apart (`sheet.png`); set cells moved far more than the control's. Setting after 6 waves stopped growth at about 300 cells (cells set after about two divisions); the colony broke into separate clusters and then froze.

## Part 2 (the one fix): a narrow, moderate bond (a = 0.8 over 0.033 to 0.043)

| arm | seed | living | moved per 500 steps, set cells (during growth) | control cells, same windows | outline (rim / √cells) | pieces |
|---|---|---|---|---|---|---|
| set after 12 | 1 | 3,200 | 0.0035 to 0.0014 | 0.0081 to 0.0032 | 0.972 (control 0.760) | 1 |
| set after 12 | 2 | 3,200 | 0.0052 to 0.0013 | 0.0082 to 0.0031 | 0.902 (control 0.707) | 1 |
| set after 6 | 1, 2 | 319, 287 | (growth stopped; still) | | 0.784, 0.885 | 1, 1 |

**Against Part 2's predictions:**
- **Set cells move at most 20% of the control's: not met.** During growth, set cells moved about 40 to 50% as far as the control's cells in the same windows. In the last 2,000 steps, once growth had stopped, the control's cells were as still as the set ones (0.0007 against 0.0009 to 0.0014), so there was nothing left to compare.
- **One piece: met** (no knots).
- **Outline at least 1.3 times the control's: not met, narrowly** (1.28 and 1.28). By eye the set colony is a slightly lumpier disc, not a new form (`sheet-part2.png`).
- **Set after 6** still stopped growing at about 300 cells: setting early ends growth because set cells don't divide.

## What this says
1. **Setting is possible as a gene state through the engine's blend section, but the bond's shape matters**: a strong bond reaching past touching neighbours crushes and shakes; a bond narrow and moderate enough to hold only touching neighbours at their spacing holds the tissue in one piece.
2. **The main lesson is about our tissues, not setting.** On the core mechanics a tissue is **already nearly still** when nothing pushes it: the fluid control moved only while it grew, then stopped. Setting slows a tissue that is being pushed by growth (to about half), but it has little to stop. The owner's picture, a structure that holds while other parts keep moving, needs a tissue that keeps moving: cells crawling to pulses (C421, C423), types sorting, or growth that keeps going. That is where setting should be tested (C427).
3. Setting too early stops growth (set cells do not divide); the timing of setting against growth is a real gene value with large effects.
