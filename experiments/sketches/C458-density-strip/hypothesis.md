# C458 · A sparse top on a dense bottom: hypothesis

Date: 2026-12-05.

## The question
The owner: in the layered strip, give the top (contracting) layer fewer cells spaced further apart, and the bottom (expanding) layer more cells at the normal spacing. The idea is density together with expansion and contraction: a sparse layer has room to pull in; a dense layer has reason to push out.

## The set-up
C443/C456's plain curling strip: 6 rows, the top 3 orange (cells attract their own kind), the bottom 3 blue (cells push), fibers to the 6 nearest cells, laid out at the start, never breaking. 4,000 steps. The strip is deterministic, so one run each.

The bottom keeps 44 cells per row at the normal spacing. The top is spaced out by a factor (in both directions) with fewer cells per row, so that both layers start the same length: 44 per row (equal, the reference), 29 per row (1.5 times the spacing), 22 per row (twice).

One change for every arm, including the reference: orange attraction now reaches 0.1 (was 0.07), so cells spaced twice as far apart can still feel each other. Otherwise the 2x layer could not contract at all.

There is a choice about the fibers. A fiber's set point is normally its length when it forms, so fibers laid out in a sparse layer would hold it sparse and resist the pull. So two versions:
- **fibers hold the spacing** (sparse-15, sparse-20): set point = formation length, as always;
- **top fibers set to the normal spacing** (sparse-15-pull, sparse-20-pull): orange-orange fibers' set point is the normal cell spacing (formation length / spacing factor), so they start stretched and pull the top layer in. This needs one small engine addition: the set point's share can be set by kind pair (`restScaleBy`). The fibers between the layers and in the blue layer are unchanged.

## Expectations (written before running)
- **Reference**: hooks at both ends as before, total turn about -115 degrees (perhaps somewhat different with the longer attraction).
- **Fibers hold the spacing**: the sparse top is softer (fewer cells, fewer fibers per length) and the attraction pulls it in a little against its fibers: a bit more curl than the reference (the top shortens more), but not much, because the fibers resist.
- **Top fibers set to normal spacing**: the top layer is strongly pulled to shrink to about 2/3 (1.5x) or 1/2 (2x) of its length, while the bottom pushes out. A large mismatch in length between the layers, so a much stronger curl than ever before in the plain strip: the strip rolls up, perhaps to a full ring (360 degrees) at 2x, the contracting layer on the inside.
- The sparse top may also tear away from the bottom or buckle into waves along its length if it can't shorten evenly.

## Measures
Total turn (as before, along the strip's midline), folds, the length of each layer at the end against its start (from end to end along the cells' midline), and the video.

## Part 2 (added after Part 1, before it runs)
In Part 1 (4,000 steps, logs in `part1/`) the curls were still growing at the end (the reference by about 9 degrees per 250 steps). Part 2 runs the same five arms for 12,000 steps, so the comparison is of shapes that have (nearly) stopped, not of speeds. No other change.
