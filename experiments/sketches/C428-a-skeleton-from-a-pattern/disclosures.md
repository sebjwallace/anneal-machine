# C428 · Disclosures

## Crutches
- **Carried in**: C419's whole set-up: state from wave timing through the hook into the engine's state array; the blend push between states; settling after 60 waves; the spiral started from a broken front (an initial condition written in by hand at k = 0, as in C417 and C419); the period estimate for the spiral.
- **Added**: crawl towards each wave's source for settled state-0 cells (C421's crawl); a narrow blend bond between state-1 cells (C426 Part 2) in the bond arm.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **The bond acts on the continuous state** (u_i·u_j) from the start, not only after settling, because the engine's blend weights use u directly. This was not intended in the hypothesis and is the likely reason the bond arm differs before settling (grouping 0.90 and 0.93 against 0.95). A cleaner bond arm needs a separate set flag.
- **Movement is the straight-line distance** from the settling snapshot to the end; it does not count back-and-forth motion.
- **Grouping rises when one group leaves**: a group that gathers into a ball has more same-state neighbours, so rising grouping here means separation, not intact strips. The strips' state is judged by eye.
- The spiral's period settled at 14 in most runs (32 in still s1); runs with different periods are compared as they are.
- The snapshot is taken at the first step every cell has settled; the "all settled" frame in `snap-*.png` is the nearest recorded frame (every 10 steps).

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene expressed by `engine.express` (one kind, type-blind cohesion; blend relationships by state: a push between states, and a bond in one arm). State from wave timing, settling and crawl run through the hook from the gene's signal section, as in C417 to C427. Fits the main line, except the spiral's hand-made starting front (carried in from C417).
