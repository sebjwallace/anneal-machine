# C413 · Disclosures

## Crutches carried in
The gene catalogue's engine (`engine.express`, physics unchanged) and gene format. **Added**: a gene with a signal section (`genes/spiral-medium.json`); a signal layer run through the engine's `external` hook; one change to the engine: an opt-in `noSettle` flag (default behaviour unchanged) so expression runs all its steps.

## Fixes (one, Part 2)
- Starts five times as often (1 × 10⁻⁴), after Part 1's first run showed no wave breaking at the lower rate. Written into the hypothesis before the other runs.

## Places the code could be wrong
- The signal layer recovers each cell's kind from the engine's ordering (kinds assigned in blocks); if the engine's ordering changes, the layer would mislabel kinds.
- The disc world's soft wall holds the tissue; the moving arm's crawl competes with the wall.
- Density unevenness counts cells in squares of 0.1; it rises in every arm as the physics settles.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: the gene is in the catalogue's format and is expressed by the catalogue's engine. The signal section is a **proposed extension** of the gene format; its layer lives in this experiment, run through the engine's existing hook, and is not yet part of the engine.
