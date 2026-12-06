# C488 · Disclosures

## Crutches carried in
Everything in C486's disclosures:
- parked cells;
- a hold-off at a straight-line distance;
- fading as a relay count;
- growth at the region's last wave end;
- kind from the delay with hand-set thresholds;
- short-range stickiness.

## Crutches added
- **A second channel** with every time scaled by 1/3 and every reach by 3, chosen by rule before the run, not tuned.
- **Fast reach and fade scaled down** (0.18, 6), and thresholds scaled with them, so a 1,000-cell body holds several groups.
- **Role threshold** at half the slow fade (9). It made "outer" the majority, which is why the clefts arm loosened most of the body.

## Possibly faulty code or measures
- **Groups** count slow sources owning at least 30 cells at the last frame; units, fast sources owning at least 10.
- **Nesting** is measured at the last frame only.
- **The run is slow:** about 40 minutes of wall time for six runs on two cores, because the engine computes forces over all 1,000 cells (parked ones included) every step. A third level would need several thousand cells. This needs a faster engine (neighbour grids) before it is practical.
- In the clefts arm, the loosened outer rim leaves visible gaps between cells. The body is still one piece by eye, but this was not measured.

## Fit with the main line (genome → expression engine → phenotype)
- It fits: two channels of the same rule differ only in per-channel numbers (reaches, rates), a genome could carry several, and kinds come from reading signals.
- It does not fit fully: the channels and growth run in the engine's hook, and growth uses parked cells.
