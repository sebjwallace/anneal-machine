# C323 · Phase one: finding a body plan: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-72. **Where it sits: objective**, aimed at a target the owner described and will
recognise by eye.

## The target

From C322, the owner: phase 1 should create a body plan, one irregular structure filling the global space, like the cell-like bodies we often see (a core, rings, crescents),
but one of them, at the scale of the whole space. Then later phases become more local. C322's phase 1 gave instead one or two small bodies, or an even scatter. Focus on phase 1
only: map the settings, show the variations, and the owner will recognise when phase 1 looks right. (For later phases, noted now: children should be born more gently.)

## Why C322 missed (arithmetic)

- At the particle force's preferred spacing (0.65 of range 0.1, about 0.065), a single solid body of N particles packed hexagonally has radius about 0.065 × 0.525 × √N:
  for C322's 120, about 0.37. So 120 particles *could* have filled the space as one body; they didn't because the table broke them into a couple of small dense bodies or pushed
  them apart. Size isn't the problem; **cohesion** is: whether the kinds, on balance, want to stay together.
- Random tables (entries −1 to 1, mean 0) give about as many repelling pairs as attracting ones, so they fragment (C319's many small cells). Shifting every entry up by a
  **bias** b makes more pairs attract; at b 0.6, about 80% of pairs attract. One body should need enough bias to hold together, and a layered body needs enough spread in the
  table (some kinds preferring others to themselves) to separate into layers.
- **Number of kinds**: 2 kinds can make at most a core and a ring; 3 or 4 make cores, rings and crescents.

## The model

C319's force; range 0.1; friction half-life 0.04; dt 0.02; **open plane** (no wrapping, so one large body doesn't wrap onto itself), viewed in a fixed window. Particles start in a
disc of radius 0.15 at the centre, kinds in equal shares. One mutual table per run: entries uniform −1 to 1 plus the bias b, clipped to ±1; symmetric. Run until settled (mean speed
over 50 steps below 2% of the peak measured from step 100; at least 400 steps; at most 4,000).

**Mapped**: kinds K 3 and 4; bias b 0, 0.3, 0.6; particles N 200 and 600; 6 tables each (the same 6 draws for each b, so a column shows one table shifted). 72 runs.

## Readings

1. **One body**: share of particles in the largest cluster (linked under 0.08).
2. **Size**: the largest body's radius of gyration (the box is 1 wide).
3. **Layering**: for the largest body, each kind's mean distance from the body's centre; layering = standard deviation of those means ÷ the body's radius of gyration (0 = kinds
   mixed; higher = concentric layers).
4. **Irregularity**: elongation of the largest body (ratio of the larger to the smaller spread along its principal axes; 1 = round).
5. **Contact sheets**: every run's settled state, one sheet per (K, N): rows are biases, columns tables. The owner's eye is the main reading.

A **candidate** (declared now): largest body at least 70% of the particles and layering at least 0.25.

## Predictions

- **b 0**: fragmented in most runs (largest body under 50% in at least 4 of 6 tables per setting).
- **b 0.6**: one body in most runs (at least 70% in at least 4 of 6), often only weakly layered.
- **Candidates** most often at b 0.3 and with 4 kinds; at least 6 candidates overall.
- N 600 bodies about √3 × the radius of N 200 bodies when they hold together (about 0.36 against 0.21 for solid packing).

## Loops

Each run is bounded at 4,000 steps.
