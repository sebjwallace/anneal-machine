# C358 · Nested structure: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-88, B-78, B-87. **Where it sits: objective** (the owner's opening aim for this thread: global structure with local structure nested inside).

## Question

C356 and C357: smooth forces (no end) gather a world into one body and make a repeatable body plan; hard-edged forces tile a world into patterns (spots, rings). Mix them: **long-reach kinds smooth** (they lay out
the plan), **short-reach kinds hard-edged among themselves** (they pattern the inside of the plan's regions). Does a body get textured regions, repeatably? With **orientation** on the short kinds (C351's
side-sensing), do the textures become rings?

## Design

Plain particles, wrapped unit box, all pairs, C319's motion, cap 3,000 steps. Six kinds, 60 each (360): three **long** kinds (reach 0.3, 0.2, 0.15) and three **short** kinds (reach 0.08, 0.06, 0.04). Pair reach: geometric
mean. Tables: per pair a strength from −1 to 1 plus 0.3, symmetric (new seed series, tables 1 to 4).

- **Packing fix**: personal space stiffened from −5 to −30 inside 0.035 (C357's bodies were packed at about 0.013, a third of personal space). Stability: stiffness × dt² ≈ 0.34, under 1.
- **Shapes**: a pair involving a long kind uses the exponential (C356, depth matched); a pair of two short kinds uses the hard-edged triangle.
- **Orientation** (third arm): own-kind pairs of short kinds are one-sided facing at 90° (C351: rings), energy-derived forces and overdamped turning; everything else as the mixed arm.

Arms: **all smooth** (every pair exponential; the C357 baseline at this ladder), **mixed**, **mixed with rings**. Tables 1 to 4 × starts 1 and 2 = 8 runs per arm, 24 runs.

## Arithmetic

- Long kinds make the plan as in C357 (core, rings, cap). Short kinds are placed by their smooth pairs with long kinds (into the regions they like), and among themselves feel only hard-edged forces: so within a
  region a short kind should break into spots or stripes (C337) instead of one smooth clump.
- Stiff personal space caps the packing: nearest-neighbour spacing should sit near 0.03 to 0.035.

## Readings

Main body (largest single-link at 0.05 once spacing is restored); per kind, radius and offset (C357); **repeatability of the plan**: Spearman of the long kinds' radii between the two starts; **texture**: for each
short kind, its own-kind clumps (single-link 0.05) inside the main body, count and mean size; **rings** (third arm): roundness of short-kind clumps of at least 4 (C351's reading); **packing**: mean nearest-neighbour
distance; pictures zoomed on the body, with headings in the third arm.

## Predictions

- Packing: mean nearest-neighbour distance at least 0.028 in every run.
- All smooth: short kinds mostly in one piece (mean clumps per short kind at most 2) in at least 6 of 8 runs.
- Mixed: short kinds broken into textures (mean clumps per short kind at least 3) in at least 6 of 8 runs, while the long kinds' plan repeats between starts (Spearman at least 0.8) in at least 3 of 4 tables.
- Mixed with rings: mean roundness of short-kind clumps at least 0.5 in at least 6 of 8 runs.
