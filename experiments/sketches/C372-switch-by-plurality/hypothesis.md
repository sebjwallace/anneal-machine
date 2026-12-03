# C372 · Switch by plurality: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-93. **Where it sits: objective.**

## Question

C371: a community switch makes regions change program as groups, but it needed a threshold, tuned after seeing a result (0.8 to 0.6), and thin or broken layers still failed. Can the fixed threshold go? Here a cell compares its own region's signal with the **strongest other region's** signal around it, and commits when its own region leads. No number sets the bar: a thin layer between two others still leads locally if it is the biggest single region around its cells.

## Design

C371's run with the commit rule changed. Two signals per cell, both starting at 0 at the last division and relaxing at rate 0.02:
- **own** (as C371): towards the own-region share of the neighbourhood (reach 0.04, weight 1 − d/R, switched own neighbours count 1 + B, B 1), and shared with own-region neighbours at rate 0.2;
- **other**: towards the largest share held by any single other region in the neighbourhood (switched cells of that region also count 1 + B), not shared.
A cell commits, permanently, when own exceeds other. The rates (0.02, 0.2), reach and B are carried over unchanged; there is no threshold.

Arms at w 3: plain and swapped; C371's seeds. 4 runs.

## Predictions

- Share switched at least 0.95 in all 4, including both middle layers in the plain body.
- Spread under 300 steps in at least 14 of 16 regions.
- Integrity within 0.05 of the matching clock arm in all 4 (plain 0.84, 0.86; swapped 0.89, 0.89).
- A way it can fail: almost every cell leads its own neighbourhood, so everything commits within a few steps and the switch is the clock in disguise (spread under 20 steps everywhere). Named in advance: if so, the community part (boost, sharing) is doing nothing.
