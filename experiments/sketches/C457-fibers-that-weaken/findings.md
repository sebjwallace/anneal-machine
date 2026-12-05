# C457 · Fibers that weaken: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`. Fibers lose strength with the worst stretch they have had (soft, logistic; half strength at the given stretch); squashing does nothing; nothing is removed or restored. C456's strips, 4,000 steps. Video `video-fibers-that-weaken.mp4` (seed 1; each fiber drawn as bright as it is strong); `still-early.png` (step 200), `still-end.png`.

## Readings

**Plain curling strip** (one result; the strip is deterministic). Mean strength at the end by layer pair, and the total turn, with C456's hard breaking at the same number for comparison.

| half strength at | blue-blue | across layers | orange-orange | fibers under 10% | turn | C456 turn (hard break) |
|---|---|---|---|---|---|---|
| never | 1.00 | 1.00 | 1.00 | 0 | **-115** | -115 |
| 120% | 0.17 | 0.97 | 0.99 | 159 | -56 | -44 |
| 100% | 0.10 | 0.95 | 0.99 | 271 | -44 | -53 |
| 60% | 0.04 | 0.59 | 0.95 | 328 | -34 | -48 |
| 30% | 0.00 | 0.26 | 0.87 | 401 | -22 | -15 |

**Meander strip** (seeds 1 and 2): mean strength (seed 1) and folds, with C456's folds.

| half strength at | blue-blue | across layers | orange-orange | folds | C456 folds |
|---|---|---|---|---|---|
| never | 1.00 | 1.00 | 1.00 | 9, 11 | 9, 11 |
| 120% | 0.22 | 0.92 | 0.86 | 9, 10 | 9, 9 |
| 100% | 0.15 | 0.88 | 0.80 | 8, 8 | 9, 9 |
| 60% | 0.03 | 0.75 | 0.53 | 5, 4 | 7, 9 |
| 30% | 0.00 | 0.35 | 0.42 | 2, 0 | 0, 3 |

**Strength ends up mostly all or nothing** (`analyse-spread.js`, `out-spread.txt`, seed 1): across the arms, 6% to 20% of fibers end between 10% and 90% strength; the rest are near full (20% to 66%) or near none (18% to 66%). Most of the weakening happens in the first 250 steps, as with C456's breaking, then it nearly stops.

## Against the expectations
- **Blue fibers go first; across fibers lose some; orange keep most: met.** Blue-blue strength falls to 0.00 to 0.22 at every setting, the others only at 60% and 30%.
- **Weakening feeds itself, so the loaded fibers end near zero: met.** A weakened fiber stretches further and weakens more. Strengths split into nearly whole and nearly gone; few stay in between.
- **The bend is lost as in C456: met.** Turns within about 15 degrees of C456's, sometimes more curl kept, sometimes less, with no steady direction.
- **No clean break: the blue layer stays as a soft cushion close under the strip: not met.** The blue fibers keep 0% to 17% strength, too little to hold swelling cells, so the blue cells spread out below the strip as a loose scatter, much as in C456. At 120% a faint, weak net remains, close to C456's lace.
- **Meander keeps its folds down to 1.0 and holds together better at 0.3: partly.** Folds kept down to 100% (8 to 10). At 60% the soft version loses more folds than hard breaking (4 to 5 against 7 to 9): squashing never weakens a fiber here, but soft weakening starts well below the half-strength point, so across and orange fibers lose strength that hard breaking left whole.

## What this says
1. **Soft weakening behaves almost like breaking.** Because a weaker fiber stretches more and so weakens more, weakening runs away for the fibers under the most load. The soft curve becomes, in effect, a hard switch: fibers end nearly whole or nearly gone. This is the same as the fiber-bundle picture: once enough strands go, the rest are overloaded and go too.
2. **What decides the outcome is which fibers carry the load, not how they fail.** In both C456 and C457, the swelling layer's fibers carry the strain and fail; the bend goes with them.
3. **The soft version reaches further down.** A soft curve starts taking strength well before its midpoint, so fibers under moderate load (across the layers, orange fibers in the folds) lose some strength where hard breaking left them whole. That shows up in the meander's folds at 60%.
4. **The cushion would need strength that stays.** For weakened fibers to hold the swelling cells loosely, strength would have to level off rather than run to zero, for example a floor, or strands that bear load without failing.
