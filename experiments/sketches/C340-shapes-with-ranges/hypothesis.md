# C340 · Shapes with ranges: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-78 (ranges) and B-76 (assemblies), the owner's request. **Where it sits: exploratory.**

## Question

C337: with single particles, a relationship's range sets spacing; short pull within a kind plus long push between kinds made a lattice of evenly spaced units. What do **shape assemblies** (with bodies, C334) do when
relationships have ranges as well as strengths?

## Design

C334's assemblies (side 0.05, a body: core push strength 10 from each centre), C330's species (kinds at the corners) per seed, with C337's force between corners of different assemblies: universal push inside 0.03,
then each pair of kinds' pull or push from 0.03 to its range. **Worlds**: sticks, triangles, squares, and a **mixed** world (60 sticks, 40 triangles, 30 squares, 24 pentagons). **Arms**: one range (0.1, random
strengths: the control); ranges per pair (same strengths, ranges 0.05 to 0.2); the reference (each kind pulls its own kind +1 at 0.06 and pushes the other kinds −0.5 at 0.2). Seeds 1 to 4. 48 runs, cap 3,000.

## Arithmetic

- In the reference, corners of the same kind on different shapes pull together closely, and corners of different kinds repel far. A shape with mixed corners is pulled one way by one corner and pushed by
  another, so shapes should gather into clusters where same-kind corners meet (for example, all red corners pointing inward: a rosette), and clusters should space themselves about 0.2 apart: a lattice of
  rosettes.
- Range 0.2 means many more neighbours per corner; about 20 to 40 seconds a run; 48 runs on three processes in about 6 to 10 minutes.

## Readings

Clusters of assemblies (touching: corners within 0.05): count, largest; spacing between cluster centres and its variation; overlap (C334's planned reading); settling. Pictures.

## Predictions

- Reference: evenly spaced clusters (spacing variation under 0.2) in at least 3 of 4 seeds for each world.
- Ranges per pair look different from one range in at least half the runs (by eye).
