# C428 · A skeleton from a pattern: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md`. C419's spiral wave draws two groups by wave timing; cells settle after 60 waves (all settled by about step 1,000 to 1,250); then, by arm, settled state-0 cells crawl towards each wave's source, and state-1 cells bond (narrow blend bond, C426 Part 2). 3,000 cells, 8,000 pulse steps, seeds 1 and 2.

## Readings (from the moment all cells had settled to the end)

| arm | seed | grouping at settling → end | moved: state 1 | moved: state 0 | ratio | pieces (largest) |
|---|---|---|---|---|---|---|
| still | 1 | 0.976 → 0.993 | 0.030 | 0.030 | 1.0 | 2 (2,976) |
| still | 2 | 0.977 → 0.987 | 0.026 | 0.025 | 1.0 | 4 (2,145) |
| churn | 1 | 0.956 → **0.991** | 0.165 | 0.855 | **0.19** | 8 (2,303) |
| churn | 2 | 0.945 → **0.982** | 0.306 | 0.998 | **0.31** | 7 (1,745) |
| churn + bond | 1 | 0.900 → 0.948 | 0.362 | 1.061 | 0.34 | 5 (2,073) |
| churn + bond | 2 | 0.928 → 0.930 | 0.365 | 0.848 | 0.43 | 4 (2,870) |

## Against the predictions
- **churn (no bond): strips erode, grouping falls at least 0.05, state 1 moves at least 60% of state 0: not met, the opposite.** Grouping **rose** (0.956 → 0.991, 0.945 → 0.982) and state-1 cells moved only 19% and 31% as far as state-0 cells.
- **churn + bond: strips hold better (grouping falls at most 0.02, ratio at most 0.30): not met.** The bond made things **worse**: lower grouping, and state-1 cells moved more (0.36 against 0.17 and 0.31 without the bond).
- **still: as C419: met** (grouping 0.99; both states nearly still).

## What happened (by eye: `sheet.png`, `sheet-s2.png`, `snap-churn-s1.png`, `video-churn-s1.mp4`)
- **Churn: the moving group walked out of the pattern.** Once settled, the blue (state-0) cells kept crawling towards the spiral's centre each time a wave passed. They pulled themselves out from between the orange strips and gathered into one dense round ball (seed 1) or two or three (seed 2). The orange strips, which do not crawl, stayed roughly where the pattern had put them: the outer spiral strip almost whole, inner strips broken into pieces with empty space where the blue cells had been. The tissue **separated into a still frame and a moving body**, a frame drawn by the pulses and an organ-like ball gathered by them.
- **Churn + bond: the bond spoiled the pattern before it set.** The engine's blend bond is weighted by both cells' state (u_i·u_j), and u changes gradually while the pattern forms, so the bond acted during pattern-making as well, pulling state-1 cells into chunks rather than strips (grouping 0.90 and 0.93 at settling against 0.95 without the bond). Once the blue cells began to crawl, those bonded chunks were pushed about as rigid bodies and moved further than the unbonded strips.

## What this says
1. **What held the pattern was not the bond but not moving.** Cells that stop responding hold their place; cells that keep responding leave. A skeleton here is simply the part of the tissue that has stopped being driven. The setting experiments (C426, C427) mixed bonding with stopping crawling; this one separates them, and stopping is what does the work.
2. **Pulses + settling + a difference in who keeps moving made the first clean separation of the day**: two states, one still and one moving, sorted into a frame and a ball. The hours of trying to split tissue by rhythm (C421 to C424) failed because every cell was driven alike; here only one group is driven, and it walks out.
3. **A bond is not free**: switched on gradually through a continuous state, it acts while the pattern is still forming and distorts it. A bond should switch on only after the pattern is recorded (a separate set state, as in C426 and C427).
