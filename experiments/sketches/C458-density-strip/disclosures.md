# C458 · Disclosures

## Crutches
- Carried in: the plain strip of C443 and C456 (lattice start, layers by row, fibers laid out at once to the 6 nearest cells, never breaking).
- Added: the top layer laid out at a wider spacing (positions set by the sim at the start, like the layers themselves).
- Removed: none.

## Changes that affect comparison with earlier strips
- **Orange attraction now reaches 0.1 (was 0.07) in every arm, the reference included.** This alone changed the reference from about -115 degrees (C456) to -392: the biggest effect here, and not the one under test. It was needed so that cells spaced 2x apart could attract at all.
- **Run length**: 12,000 steps (Part 2) against 4,000 in C456; curls still creeping at the end.

## Engine change
- Optional `fibers.restScaleBy[a][b]`: a fiber's set point as a share of its formation length, by kind pair. Used only in the two "pull" arms (orange-orange 1/1.5 or 1/2). Genes without it unchanged (C426 and C429 checks identical).

## Possibly faulty or misleading
- One run per arm: the strip is deterministic (no random choices), so seeds wouldn't differ.
- With the top spaced out, the top layer's column numbers (used to cut the strip into segments for the turn and length measures) are its x position mapped to the bottom's columns. The layers line up at the start, so this is fair, but segments hold fewer orange cells in sparse arms.
- Layer length is measured through 11 segment centres; for a strip rolled into scrolls, the orange knots make the orange "length" short partly because the cells bunch, not only because the layer shortens evenly.
- At the junction, the gap between layers is the mean of the two spacings, so the layers are fibered to their nearest cells across it; with 2x spacing each orange cell in the bottom orange row touches about two blue cells.

## Fit with the main line (genome → expression engine → phenotype)
The set point by kind pair is one more fiber setting in the gene, read by the expression engine. The starting density is a starting condition set by the sim, as the layers are; in an organism it would come from growth (cells dividing more in one layer than the other), which isn't modelled.
