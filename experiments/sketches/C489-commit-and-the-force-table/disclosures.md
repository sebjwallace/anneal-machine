# C489 · Disclosures

## Crutches carried in
Everything in C486's disclosures:
- parked cells;
- a hold-off at a straight-line distance;
- fading as a relay count;
- growth at the region's last wave end;
- kind from the delay with hand-set thresholds.

## Crutches added
- **Commitment** after 8 identical readings running (hand-set, not tuned). Newborn cells start uncommitted.
- **The force table:**
  - computed in the hook with the engine's exponential shape, cutoff 0.6;
  - the reaches and table were written by hand to give core inside, rim outside, before the run;
  - the strength (0.05) was chosen from a pilot at 40 cells.
- **The planned sharing out (100/N) was dropped after the pilot,** reasoning that local reaches make per-cell pull depend on density, not size. That reasoning missed the runaway: denser means more cells in reach, so more pull. It was the wrong call, and it produced the crush.

## Possibly faulty code or measures
- **Solidity** rasterises each cell as a disc of radius 0.025. In the crushed bodies cells overlap, so their area is under-counted and solidity reads low (0.16 to 0.21) for round discs. Solidity is only meaningful for the commit arm.
- **The table loop** in the hook is all-pairs over living cells every step, which made these runs slow (about 40 minutes).

## Fit with the main line (genome → expression engine → phenotype)
- It fits: committed kinds and a force table by kind are what checkpoint 19's genomes held.
- The failure is about scale, not fit: a body-wide table conflicts with units set by the beat.
