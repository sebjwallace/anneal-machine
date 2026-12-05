# C433 · Disclosures

## Crutches
- **Carried in**: C432's bond medium (standalone code), table, squeeze and release.
- **Added**: the swap rule for near bonds (drop the farthest near partner, bond the nearest unbonded cell if closer), at a rate per cell per step. A cell's number of near bonds can drift (the dropped partner loses one, the new partner gains one).
- **Removed**: holding bonds (not used here).

## Code that could be faulty or could have skewed the result
- **Only near bonds swap**; the 4 distant bonds per cell stay fixed and keep pulling the starting partners together, which may also hold the mix in place.
- **Nearest unbonded** is searched over every cell (fine at 300 cells).
- **Shell over core** is measured from the body's centre and can stay near 1.0 for a patchy but unsorted body.
- The "no stickiness at contact" reading is an argument from the force law (tanh of the gap beyond touching is zero at contact), not a measured test.

## Fit with the main line (genome → expression engine → phenotype)
- Standalone bond medium (B-125), not in the engine. The swap rate would be one more gene value if the medium is adopted.
