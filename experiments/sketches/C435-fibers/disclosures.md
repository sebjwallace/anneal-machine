# C435 · Disclosures

## Crutches
- **Engine**: the bond section renamed `fibers` (`bonds` still read), and a new optional `density[a][b]` (a fixed per-pair hash decides which touching pairs may form a fiber). Checked: genes without fibers, and C429's bond genes, give identical results.
- **Added**: the pull (a test load outside the genome).
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **Density is a share of pairs allowed**, not of fibers made: the cap of 6 fibers per cell limits the 100% arm (about 1,100 fibers for 400 cells); the true share of contacts with fibers at 100% is below 100%.
- **The hash** used for density is simple; it was not checked for bias between kinds (the 50% everywhere arm matching one class at 50% exactly suggests it treats them alike).
- **Pieces** count touching cells, so two pieces held by a single fiber thread longer than touching distance count as two.
- **Kept** above 1 means the body kept stretching a little after release (pieces drifting); it reads as "keeps the shape".
- The pull (0.03) is strong; a gentler load might show differences between 50% and 100% more clearly.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: a catalogue gene (two kinds, type-blind cohesion) with the engine's fiber section; fiber density by kind pair is a gene value. The load is a test, outside the genome.
