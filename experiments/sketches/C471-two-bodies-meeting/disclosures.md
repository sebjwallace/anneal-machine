# C471 · Disclosures

## Crutches
**Carried in:** C463's charge, C462 cohesion 0.25.

**Added:**
- Per-body gain (pace).
- A separate kick across the face.
- Grip by being in step: within 6 steps, averaged over about 5 firings.
- The pull across added in the sim's hook. It is the gene's pull scaled by the pair's grips, not a gene term.
- Sliding the bodies together at the end of settling.
- Part 2's block shape.

**Removed:** none.

## Possibly faulty or misleading
- **Placement bug:** the first version started the bodies 0.085 apart, and they contracted as they settled, so they never touched. That run was discarded and not kept. The fix (sliding together after settling) is in Part 1 and Part 2.
- **Part 1** (discs touching at a point) is kept in `part1/`. Its results are different and much weaker.
- **Firing rates** are counted in 500-step windows, so they jump between 4, 6 and 8. Read them as rough.
- **The in-step test** (within 6 steps, either side) is lenient at the face, where waves cross every few steps. With strong coupling, being in step is almost automatic once a wave crosses.
- **Seeds:** the three seeds are nearly identical in Part 2. Face-to-face blocks leave little to chance, so three seeds don't show variety.
- **Pull across the face:** the hook adds it only between touching pairs within 0.07. The engine's other forces (personal space) act as usual.

## Fit with the main line (genome → expression engine → phenotype)
- **Not a fit as built:** the pull across depends on each cell's grip, which is a state, and the engine has no pair term scaled by per-cell states for just one pair of kinds. C464's `stateScaled` scales all pairs.
- To fit, the engine needs state-scaled pair terms per kind pair. The numbers are kept in the gene (`meeting`, `arms`).
