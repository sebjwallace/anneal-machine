# C356 · Force shapes on a ladder of ranges: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-78, B-89. **Where it sits: exploratory.**

## Question

The owner, after seeing our force profile drawn: our relationships are straight-line tents with hard edges (a linear push inside personal space, a triangular pull or push over a band, exactly zero beyond), not
smooth fields. What do worlds look like when kinds reach from global down to local, and does the **shape** of the force (hard-edged triangle, exponential falloff, inverse-square falloff) change the structure?

## Design

Plain particles, no angles, personal space (linear push −5 inside 0.035), C319's motion, wrapped unit box, **all pairs, no cut-off** for the smooth shapes; N 400; 4 kinds (100 each); cap 3,000 steps.

- **Ladder of reach**: kind k has reach R_k = 0.3, 0.15, 0.075, 0.04. A pair's reach is the geometric mean of its two kinds' reaches (from 0.3 for two long-reach particles down to 0.04 for two short ones).
- **Table**: per pair a strength a, random from −1 to 1 plus 0.3 (C342's tables by seed), symmetric.
- **Shapes**, each scaled so the force integrated from 0.035 outwards (the depth of its well or hill) equals the triangle's, a × (R − 0.035) / 2:
  - **triangle** (ours): a × tent over 0.035 to R, zero beyond;
  - **exponential**: c × a × e^(−d / R) beyond 0.035, c chosen to match the depth;
  - **inverse square**: a × s² / d² beyond 0.035, s² chosen to match the depth.

Arms: 3 shapes × seeds 1 to 4 = 12 runs (each seed's table and start shared across shapes).

## Arithmetic

- Triangle: a pair beyond its reach feels nothing; long-reach kinds lay out the world, short-reach kinds act only on contact. Expected: several separate bodies with empty space between (as C346).
- Exponential: falls to 5 % at 3R; for long-reach pairs that is across the whole world, so everything feels the long kinds weakly: fewer, larger bodies, softer edges.
- Inverse square: with depth matched, most of the force sits near contact (strong up close, a long weak tail): local structure tighter, plus a weak global pull everywhere; expected to gather into one body more often.

## Readings

Per run: bodies (single-link 0.05 over all particles, at least 10); empty share (5 × 5); per kind, clumps (single-link 0.05 within the kind, at least 3) and own-kind share of close neighbours (0.045); settling;
pictures coloured by kind.

## Predictions

- Triangle has more bodies than each smooth shape in at least 3 of 4 seeds.
- At least one smooth shape gathers into a single body (bodies = 1, empty share at least 0.4) in at least 2 of 4 seeds; the triangle in at most 1 of 4.
- Own-kind share differs by less than 0.1 between shapes (local sorting depends on the table, not the shape) in at least 3 of 4 seeds.
