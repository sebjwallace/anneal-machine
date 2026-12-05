# C401 · Disclosures

## Crutches carried in
The settled composite tissues (positions and labels from C388's connectome files; wiring ignored). **Added**: neighbour rule (1.5 × mean spacing), excitable cells (8 resting steps), random starts at 2 × 10⁻⁵ per cell per step, stopped at step 2,000. All cells alike: no excitability by type.

## Fixes (one, Part 2)
- Random starts fire a cell and its neighbours, because with θ 2 a single firing cell can never start a wave (Part 1's θ 2 runs were empty; a design error). Written into the hypothesis before Part 2 ran.

## Places the code could be wrong
- Reach labels: a cell takes the lowest label among its firing neighbours, so where two waves meet, cells can be credited to the older wave; median reach is approximate.
- The neighbour rule decides the geometry: a wider cutoff would join the sparse outer cells and change the θ 2 picture; 1.5 × spacing was chosen before running, not tuned.
- The video for θ 2 shows steps 560 to 1,080, chosen after the run because most of θ 2's activity is short bursts.

## Fit with the main line (genome → expression engine → phenotype)
Added 4 December 2026 at the owner's request.
- The tissue is genome-made (try-everything-together: genes expressed by the particle world's physics). The waves (excitable cells, thresholds, rest) are a hand-written layer outside the gene format and the expression engine; not yet expressible as a gene.
