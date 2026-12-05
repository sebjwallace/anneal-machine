# C456 · Disclosures

## Crutches
- Carried in: the strips of C443 and C445 (cells laid out on a lattice, layers set by row, fibers laid out at once); no new fibers form.
- Added: none. Breaking was already in the engine (`breakStrain`), set to 100 (never) since C432; here it is simply lowered.
- Removed: the "never break" setting, in the breaking arms.

## Possibly faulty or misleading
- **The plain strip is deterministic**: with local fibers only and a fixed lattice, nothing random is used, so its seeds 1 and 2 are identical. Its results are one run, not two.
- **The thresholds were chosen after seeing the reference strains** (disclosed in the hypothesis before the breaking arms ran). The expectations were written after that, before the breaking runs.
- **Breaking also counts squashing**: a fiber squashed past the threshold breaks too. Here the squashed fibers were few (minimum strains -0.14 to -0.55 in the references), so most breaks are stretches, but at 30% some may be squashes. Not separated.
- **Pieces** (gap under 0.06) are meaningless once blue cells are loose, so they are not reported.
- The fold count for the meander at 60% and 30% is noisy: the folds are shallow, near the 25-degree threshold.
- The total turn of the meander is near zero by design (alternating folds), so it says little; folds are its measure.
- Fibers break all at once in the first steps partly because the swelling starts at full strength at step 0. A gentler start may tear less (a corollary, not tested).

## Fit with the main line (genome → expression engine → phenotype)
No change: the breaking strain is an existing gene setting read by the expression engine. A full organism would likely need breaking together with re-forming (healing), which the engine also has (`formRate`) but which is off here.
