# C335 · Shapes and sizes: design and what might happen

Written before any code for the run was written or run (the core strength k for it is chosen by a rule fixed now from C334's results). Date: 2026-12-03. Backlog B-76. **Where it sits: exploratory.**

## Question

With each shape given a body (C334's core), what do different shapes at different sizes build?

## Design

C334's model with the core strength k chosen by this rule: the smallest k in C334 that halved overlap against k 0 in every shape; if none, the largest. Shapes: triangles, squares, pentagons, sticks;
**side 0.03, 0.05, 0.08** (smaller than, about equal to, and larger than the pull's preferred spacing of 0.065). About 600 particles per world. Seeds 1 to 4 (C330's species and tables). 48 runs.

## Arithmetic

- Side 0.03: corners of one shape sit closer together than the pull's preferred spacing; a whole shape behaves like a small sticky blob with a direction: dense, compact structures.
- Side 0.05: C330's size, corners of neighbouring shapes can bind edge to edge.
- Side 0.08: a shape is larger than the pull's range from its centre (range 0.1); only corners near each other interact: open, lacy structures (chains, networks) more likely.

## Readings

As C334 (overlap, settling, clusters, contacts, regularity), and pictures: a sheet per shape (rows sizes, columns seeds).

## Predictions

- Smaller sides: fewer, denser clusters; larger sides: more open, connected networks (largest cluster a larger share of assemblies at side 0.08 than at 0.03 in at least 3 of 4 seeds per shape).
- Each shape's character holds across sizes for a given species (by eye).
