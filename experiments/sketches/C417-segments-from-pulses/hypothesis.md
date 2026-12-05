# C417 · Segments from pulses: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-121, B-120. **Where it sits: exploratory.** On the main line (C413's route), using the engine's existing **blend** section (C364).

## Question

The owner: instead of the genome fixing cell types and their relationships up front, can pulses build them? Waves passing through a tissue give each cell a timing: cells in the same stretch of a wave fire together; cells half a wavelength away fire out of step. If cells that fire in the same half of the cycle become one group (cohesive) and the other half another (with a push between the groups), the tissue should break into groups, one per half wavelength: **segmentation made by the pulses**. Under a target wave these would be rings; under a spiral wave, spiral bands: possibly spiral form.

## Fitting the engine

The engine already has a per-cell state (u) and a **blend** section: relationships weighted by state (both high, both low, one of each), from C364. Here the gene's blend section says only: cells of different state push each other (−0.4 over the contact range, beating the general cohesion of 0.25). The signal layer sets each cell's state from its pulse timing; the engine does the rest. One small engine change: the per-step hook is also given the state array (so a layer can set it).

## Design

- **Gene** `genes/segments-from-pulses.json`: C416's one-kind tissue (3,000 cells, type-blind cohesion, disc world), the blend push, and a signal section (one shared channel, rest 12, fire on one firing neighbour; no crawling).
- **State from timing**: when a cell fires, its phase is (its firing time − a reference) / period, folded into 0 to 1; its target state is 1 for the first half of the cycle, 0 for the second; its state moves 5% of the way to the target each step. Before pulses, every state is 1 (all one group).
- **Arms** (6,000 pulse steps; seeds 1 and 2):
  - **target**: a central pacemaker (C416's) beating every 30 steps; reference = its beats, period 30.
  - **spiral**: C416's rotating wave (half-line start); reference = step 0, period = the median time between firings across cells (measured as the run goes).
  - **random**: as target, but each cell's state set once at random (0 or 1): groups not made by pulses.

## Readings
- **Grouping**: share of each cell's touching neighbours in the same state (0.5 by chance with random states).
- **Pieces**: separate groups of touching cells at the end (at least 5 cells).
- Pictures (cells coloured by state) and videos.

## Predictions
- **target**: the tissue splits into concentric rings, one per half wavelength (pieces at least 3, by eye rings).
- **spiral**: spiral bands, splitting along spiral lines (by eye), pieces at least 2.
- **random**: no coherent groups: the push between random neighbours breaks the tissue into many small fragments (pieces at least 20), no rings or bands.

## Part 2 (written after Part 1's first two runs, before any other)

Part 1 (target s1, spiral s1): the states did form coherent groups (grouping 0.89, 0.92: patches of one state, by eye irregular patches and wiggly bands, not clean rings), but the tissue never split (one piece). The disc world (radius 1.05) is filled by the tissue: its soft wall presses the cells together, leaving the push between groups no room to open a gap. One fix: a **larger world (radius 2.0)**, so the tissue sits free and groups can separate. Same arms and predictions.
- (Implementation note, before the reported Part 2 runs: the engine places cells at random over the whole world, so a radius-2.0 world scattered them into 138 pieces with no tissue at all (target s1, first try, discarded). The fix as intended needs the cells started in the original disc (radius 1.05) inside the larger world; done through the engine's `init` option.)
