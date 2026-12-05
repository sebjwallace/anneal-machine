# C459 · Disclosures

## Crutches
- Carried in: C458's strip (lattice start, layers by row, fibers laid out at once, never breaking), with orange attraction reaching 0.1.
- Added: the bottom layer laid out at a wider spacing (a starting condition set by the sim).
- Removed: none.

## Possibly faulty or misleading
- One run each: the strip is deterministic.
- The sim now assigns each cell's column from its x position (for both layers); C458 used the lattice column for the dense layer. This changes only the segmentation used by the turn and fold measures, not the run: the reference reads -391 here against -392 in C458.
- `analyse-bend.py` cuts the strip into 11 stretches by starting x position (not by column), so its numbers are close to but not the same as the total turn's segments.
- The explanation of knots (a stretched band beads) is read from the pictures and the layer lengths, not tested.
- The 2x arc was still bending slowly at 12,000 steps (about 1 degree per 250 steps); its final total may be somewhat larger.
- At 2x the blue cells sit 0.074 apart, inside their push's reach (0.1) but where the push is weaker; the bottom is weaker both because it has fewer cells and because each push is weaker. Not separated.

## Fit with the main line (genome → expression engine → phenotype)
No engine change. The densities are starting conditions set by the sim; in an organism they would come from growth.
