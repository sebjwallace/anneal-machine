# C447 · Disclosures

## Crutches
- **Engine**: `fibers.restScale` (a fiber's set point is restScale × its formation distance), at layout and at formation. Genes without it are unchanged (checked).
- **Carried in**: C443's layout (6 per cell, capped; reach 0.25, random directions when reaching); C446's sim (disc shape).
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **The collapsed clump (pushing fibers, pulling cells, nearest) is probably unphysical**: 400 cells cannot sit within a size of 0.05 without overlapping, so attraction (0.5 reaching 0.1, summed over many neighbours) crushed cells past their personal space, and the clump kept churning: a sign of a numerical problem with strong summed attraction, not a property of the medium.
- **Pieces** count touching cells: the knots joined only by fibers count as separate pieces (6), though they are one network.
- **One run per arm**; the reaching fibers are random.
- Attraction 0.5 reaching 0.1 is stronger and longer than the usual cohesion (0.25 to 0.07), chosen to oppose the pushing fibers; with the usual cohesion the result may differ.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: restScale is a gene value in the engine's fiber section; field forces from catalogue genes.
