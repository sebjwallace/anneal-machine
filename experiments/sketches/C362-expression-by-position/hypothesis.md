# C362 · Expression by position: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-89, B-88. **Where it sits: objective** (the owner: C361's compartments still looked arbitrary; why, and can it look coordinated?).

## Question

C361 looked arbitrary because it was: each compartment had its own random table, children knew nothing of where they were, and their kinds were dealt out in turn. The owner's earlier ideas, gene expression and
gradients: give every child **the same genome** and let what it **expresses depend on where it is**, read from the frozen parents' smooth field, used as a **signal, not a force**. Does structure then follow
position (coordinated) rather than vary at random (arbitrary)?

## Design

- **Phase one**: C357's body (tables 2 and 4, start 1), frozen; parents passive (no forces).
- **Signal**: the **core kind** is the parent kind with the smallest mean distance from the body's centre (chosen by the body). Signal at a point: φ = Σ over core parents of e^(−d / 0.05); s = φ / (largest φ at any parent),
  clipped to 0 to 1 (1 in the core, falling towards the edge).
- **Children**: one per parent at its position, **bounded to the body** (a step is refused if it leads further than 0.02 from every parent); personal space −5 inside 0.01; C319's motion; 2,000 steps.
- Arms:
  - **random** (reference): C361's Part 2 hard arm exactly (compartments, three kinds dealt in turn, a random table per compartment).
  - **flag**: three child kinds, each child's kind **expressed from s** every step (s above 2/3: kind 0; 1/3 to 2/3: kind 1; below 1/3: kind 2); one shared child table (3 × 3, −1 to 1 plus 0.3, hard-edged over 0.01 to
    0.04) for the whole body.
  - **graded**: one child kind; its relationship's reach is expressed from s: pull +1 over 0.01 to R, push −0.5 over R to 2R, with R = 0.015 + 0.03 × (1 − s̄) (s̄ the pair's mean signal): short in the core, longer at
    the edge (C337's spots, their spacing set by position).

3 arms × 2 tables = 6 runs.

## Arithmetic

- Graded: spots of size and spacing set by R: small and tight near the core, larger and sparser towards the edge: one rule, graded outcome.
- Flag: bands of kind following the signal's contours (concentric if the core is round), patterned inside by one shared table.
- Random: structure unrelated to position.

## Readings

Per child: **local cluster size** (single-link at 0.015 among children of its kind, so the reading is the same in every arm). **Coordination**: the share of the variance in local cluster size explained by s (10 bins of s,
R² of the bin means). For flag, also the share of children whose kind matches their band (should be about 1 by construction). Pictures with children coloured by kind and parents faint.

## Predictions

- Graded: coordination R² at least 0.3 in both tables; random: at most 0.15 in both.
- Flag: bands follow the signal (by eye: contours of the core's field), patterned inside.
- Every child within the body at the end; under 5 minutes per run.
