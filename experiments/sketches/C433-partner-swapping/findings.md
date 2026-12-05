# C433 · Partner swapping: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md`. C432's bond medium (pull-to-touch bonds, core-and-shell table, no holding bonds), with near partners handed over: at a rate by arm, a cell drops its farthest near partner and bonds to its nearest unbonded neighbour if that one is closer. Seeds 1, 2, 3; a few seconds each.

## Readings

| arm | seed | swaps | shell over core before the squeeze (random ≈ 1.0) | kept after squeeze |
|---|---|---|---|---|
| none | 1, 2, 3 | 0 | 1.046, 1.041, 1.052 | 0.046, 0.082, 0.070 |
| slow (1/200) | 1, 2, 3 | 1,774, 1,845, 1,883 | 1.080, 1.056, 1.083 | 0.078, 0.090, 0.138 |
| fast (1/20) | 1, 2, 3 | 2,639, 2,978, 3,165 | 1.093, 1.067, 1.096 | 0.108, 0.052, 0.125 |

Shell over core flattened out within about 1,000 steps in every arm (`out-all.txt` has the track every 250 steps).

## Against the predictions
- **none about 1.1**: met (1.04 to 1.05).
- **slow at least 1.25, fast at least 1.35: not met.** Swapping added only 0.02 to 0.05 (to 1.06 to 1.10). By eye (`still-organised.png`, the video) all three are the same speckled mix with a slightly bluer rim.
- **All spring back (kept at most 0.3): met** (0.05 to 0.14). Fast squeezes further than none: met in 2 of 3 seeds (squeezed by 0.33 and 0.34 against 0.26 and 0.25), not in seed 3.

## Why swapping didn't help (my reading)
- **Swaps run out.** Fast swapping attempted about 80,000 handovers but only about 3,000 happened: once each cell's partners are its nearest neighbours, there is nothing closer to swap to. Swapping only keeps partners local; it gives cells no reason to move.
- **The deeper cause: a pull-to-touch bond does nothing at contact.** Once two bonded cells touch, the bond's pull is zero, whatever its strength. In a packed body almost every near bond is at contact, so the table's differences (orange grips orange 0.4, blue grips blue 0.05) have no effect: there is **no stickiness**, no reason for an orange cell to prefer orange neighbours. Sorting by different stickiness (the classic way cells sort into core and shell) needs a bond that keeps pulling a little at contact, held off by personal space, so stronger bonds pack tighter and win. The sandbox's clean sort worked because **pushing** between types does act at contact.
