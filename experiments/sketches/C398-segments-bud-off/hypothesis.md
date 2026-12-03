# C398 · Segments bud off: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-107. **Where it sits: exploratory.**

## Question

C397: with role adhesion (core–core 0.4, border–border 0.2, core–border 0.05), the strand's first core rounds up and pinches off at the free end; cores flanked on both sides stay as blocks. With **no adhesion between core and border** and more time, does every segment come away, giving a row of separate modules made in order?

## Design

C397's run (roles on, coupling 0.05) with:
- **Core–border adhesion 0** (arm "cut") against C397's **0.05** (arm "weak").
- **6,000 steps after growth stops** (C397: 1,500).
- Periods 300 and 600; seeds 1, 2.

## Readings
- **Pieces**: connected groups of cells (contact distance 1.3), at least 5 cells, at the end.
- **Isolated cores**: share of core modules (core patches of at least 3 cells, whole strand) that share their piece with no other core module.
- Pictures, and a video of one run (period 600, cut).

## Predictions
- Cut, period 600: at least half of the cores isolated (C397's prediction).
- Cut separates more than weak at both periods (isolated share higher by at least 0.3).
- Period 300 (cores 3 cells long, 6 wide) separates less than 600: thin cores flatten against their borders rather than round up.
- Budding spreads from the free end: isolated cores mostly at the starting end.

## Part 2 (written after Part 1, before running Part 2)

Part 1: cutting core–border adhesion to 0 changes nothing: only the first core buds (1 of 8 at period 600, 0 of 15 at 300), the same as at 0.05. With no adhesion, nothing pulls core and border apart: a block flanked on both sides has no reason to move. Embryos separate segments with **repulsion at the boundary** (Eph–ephrin signalling: cells of the two sides push each other away). One fix, two strengths:
- Core–border **repulsion** in the adhesion band (1 to 1.6): cross = −0.1 and −0.3. Periods 300 and 600, seeds 1, 2, 6,000 extra steps.
- Predictions: at −0.3, period 600, at least half the cores isolated; more isolated at −0.3 than −0.1; still less separation at period 300 than 600.
