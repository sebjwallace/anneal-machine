# C457 · Disclosures

## Crutches
- Carried in: C456's strips (lattice start, layers by row, fibers laid out at once, no new fibers).
- Added: none in the sim.
- Removed: none.

## Engine change
- Optional `fibers.weaken = { at, width }`: strength = g(worst stretch) / g(0), g(e) = 1 / (1 + exp((e − at) / width)); stretch only (squashing counts as zero); never recovers; the fiber's pull is scaled by its strength. Strength is passed to `opts.external` as a seventh argument and returned (`strength`, `worst`). Genes without `weaken` are unchanged (C426 and C429 checks identical; the never arms reproduce C456's numbers).
- Width is 0.2 × at in every arm; how soft the curve is was not varied.
- g(0) normalisation means a fiber never stretched has strength exactly 1; but a fiber stretched even a little loses a little (at at = 0.3, a 10% stretch costs about 15%). So weakening starts well below `at`.

## Possibly faulty or misleading
- The plain strip is deterministic, so its two seeds are the same run (as in C456).
- The hypothesis was written after one test run of the code (plain at 0.6), disclosed there.
- Comparison with C456 is not exact: C456 also broke squashed fibers, this does not; C457's curve is soft. Both differences are listed in the findings.
- "Under 10%" counts and the spread analysis are thresholds on a smooth quantity; `analyse-spread.js` uses seed 1 only.
- Fold counts at 60% and 30% are noisy (shallow folds near the 25-degree threshold).

## Fit with the main line (genome → expression engine → phenotype)
One more fiber setting in the gene, read by the expression engine. The fiber now carries a small memory (its worst stretch), like the set point it already remembers. Compatible with the particle world (fibers are still an addition; nothing in the field forces changes).
