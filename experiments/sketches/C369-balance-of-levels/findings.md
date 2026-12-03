# C369 · The balance of levels: findings

Six runs (w 2; w 2 swapped; w 3 swapped; two seeds), about 40 to 80 seconds each. λ 0.360 to 0.364. Swapped: rings in the core region (1), spots in the cap region (2).

## Readings

| Run | Integrity | Layout (mean radius, regions 0 / 1 / 2 / 3) | Sorting (0 / 1 / 2 / 3) | End / peak speed |
|---|---|---|---|---|
| w 2 s1 | 0.823 | 0.111 / 0.106 / 0.174 / 0.131 | 0.26 / 0.67 / 0.23 / 0.24 | 0.012 |
| w 2 s2 | 0.838 | 0.112 / 0.105 / 0.173 / 0.129 | 0.27 / 0.66 / 0.27 / 0.29 | 0.016 |
| w 2 swap s1 | 0.871 | 0.128 / 0.058 / 0.203 / 0.125 | 0.26 / 0.46 / 0.54 / 0.34 | 0.019 |
| w 2 swap s2 | 0.885 | 0.130 / 0.057 / 0.207 / 0.124 | 0.29 / 0.47 / 0.47 / 0.30 | 0.044 |
| w 3 swap s1 | 0.891 | 0.127 / 0.056 / 0.203 / 0.118 | 0.33 / 0.52 / 0.54 / 0.38 | 0.069 |
| w 3 swap s2 | 0.891 | 0.127 / 0.058 / 0.203 / 0.119 | 0.30 / 0.55 / 0.53 / 0.39 | 0.052 |

C368 control for comparison: integrity 0.82 to 0.84; layout 0.131 / 0.075 / 0.187 / 0.139.

## Predictions

- **w 2 (core spots): layout kept in both seeds, sorting above 0.2 in at least 3 regions: yes, but only just.** Rank order 1, 0, 3, 2 holds, with the core and region 0 only 0.006 apart; by eye the core is still broken into blue islands with green between them.
- **Swapped, w 3: layout kept in both seeds: no, strictly.** The core is the innermost region (0.056 to 0.058, tighter than control's 0.075) and the cap is outermost, but regions 0 and 3 swap places (0.127 against 0.118). That pair was flagged as fragile in C368 (0.131 against 0.138 in control). **Cap sorts above 0.5 without breaking the outline: yes by the reading** (0.53, 0.54), but by eye the cap's spots are faint: the cap spreads into a loose outer shell.
- **Integrity at least 0.8 in all 6: yes** (0.82 to 0.89). Swapped arms are the most intact of any run so far.
- **By eye, a clear concentric plan with visible textures in every region: yes in the swapped arms, with the cap the weakest.** The core is whole and divided into a honeycomb of ring-cells; a green layer of small loops round it; a red layer of filled cells; a yellow outer shell.

## By eye

- Swapping matters far more than strength. Spots in the core break the core into islands at every strength from w 1 up; rings in the core make **compartments inside a whole core**: the region stays one piece and becomes a tissue of cells.
- w 2 with the core swapped is the clearest picture so far of a body plan and textures at once.
