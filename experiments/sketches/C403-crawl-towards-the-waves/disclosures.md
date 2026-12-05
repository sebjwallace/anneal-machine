# C403 · Disclosures

## Crutches carried in
The particle world's physics, unchanged (`physics.js`: body forces by region, texture programs, the module program, contact repulsion, friction, rotation), resumed from try-everything-together's final tissue 2 with velocities set to zero. C401's waves (neighbours within 1.5 spacing, θ 1, rest 8). **Added**: crawl (force 0.02 for 10 steps after firing, towards neighbours that fired one step before), pacemakers (a patch firing every 50 steps, at the outermost connected cell on the right, and on the left for pace 2), random starts at the same overall rate.

## Checked before the runs
- A speed-up that ignored pairs further apart than 0.2 changed the physics (the body force reaches 0.3): the resumed tissue drifted 3 spacings in 200 steps. Removed; with all pairs the tissue drifts about 0.25 spacing in 200 steps, as at the end of its development.

## Places the code could be wrong
- The pacemakers are cells of the tissue and move with it; distances are measured to their starting place.
- Hand-placed pacemakers, one run per arm, one tissue.
- Crawl direction uses neighbours that fired on the previous step; where two waves meet, directions mix.

## Fit with the main line (genome → expression engine → phenotype)
Added 4 December 2026 at the owner's request.
- Genome-made tissue on the particle world's own physics (copied from try-everything-together's force loop, which matches the engine's terms). Waves, pacemakers and crawl are hand-written layers outside the gene format and engine; pacemakers are hand-placed.
