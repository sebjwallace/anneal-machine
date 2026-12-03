# C353 · Tissues: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-87, B-78, B-72. **Where it sits: objective** (the owner's aim of local structure layered under global structure: particles into
cells into tissues).

## Question

C352: three genes make filled cells, 15 to 19 per world, evenly spread. C344 and C345 failed to add a level above units (one body; no room); C346 succeeded one level up with a weak cross pull reaching beyond
contact. Can cells gather into **tissues**: groups of cells, several per world, the cells intact?

## Design

C352's model (plain particles, personal space, one-sided factors averaged over the sides that sense, energy-derived forces and overdamped turning, N 400, cap 3,000, seeds 1 to 4), generalised so a pair of
kinds may have several terms (C339's two-term relationships), each with its own strength, band and sensing angles. Cell genes as C352's inside arm: wall–wall +1 (0.035 to 0.1) sensed at 90°; core–core +1
(0.035 to 0.1); wall–core +0.5 (0.035 to 0.1) sensed by the wall at 90°.

Arms:
- **control**: C352's inside arm (wall 300, core 100).
- **wall long 0.02** and **wall long 0.05**: wall–wall gains a second term, a weak pull w over 0.1 to 0.25, no angle (beyond a cell's own walls, about 0.06 across, so it acts between cells).
- **coat glue**: a third kind, coat (wall 240, core 80, coat 80); the wall senses the coat outward (270°) with pull 0.5 (C352's outside arm, which glued rings together); coat–coat +1 (0.035 to 0.1), no angle.
- **coat long**: as coat glue, but coat–coat is instead a weak pull 0.05 over 0.1 to 0.25 (coats reach for each other without touching).

5 arms × 4 seeds = 20 runs.

## Arithmetic

- A neighbouring cell has about 16 wall particles; at w 0.05 its wall pulls each wall particle with up to about 0.05 × 16 × ½ ≈ 0.4, comparable to the wall–core hold (0.5) but spread over the whole cell: cells
  should drift together and touch without breaking. w 0.02 may be too weak to move cells against nothing (no opposing force, so it may still gather slowly).
- Without any push at the longest range, C344 made one body. Here a band ending at 0.25 reaches only nearby cells (C346: reach 0.2 gave several rosettes), so several tissues are expected.
- Coat glue: coats outside each cell stick to the coats of neighbours on contact: chains and clumps of cells joined by coat (C352's outside arm already joined rings in pairs).

## Readings

- **Cells**: as C352 (wall clusters at 0.05 of at least 4 with roundness at least 0.8; filled if a core particle lies within 0.8 of the mean wall radius).
- **Tissues**: cells linked when their centres are within 0.1 (touching, or one coat layer apart); groups by single link. Share of cells in groups of at least 3; number of such groups; largest group.
- Empty share (5 × 5), settling, energy; pictures with fronts.

## Predictions

- Control: under 20 % of cells in groups of at least 3, every seed.
- Wall long 0.05, coat glue and coat long: at least 50 % of cells in groups of at least 3, at least 2 such groups, and filled share at least 70 %, in at least 3 of 4 seeds each.
- Wall long 0.02: more cells in groups than the control in at least 3 of 4 seeds.
- Energy does not rise in any run.
