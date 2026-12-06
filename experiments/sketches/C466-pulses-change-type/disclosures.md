# C466 · Disclosures

## Crutches
- Carried in: C463's charge rule and bodies (one class, C462's cohesion).
- Added: a slow tally per cell, type changes by thresholds with a gap, a weaker relay for type 1, a stickier pair table for type 1. The sim changes the engine's kind array during the run (the engine reads kinds every step).
- Removed: none.

## Possibly faulty or misleading
- **Pilot**: the tally and thresholds were chosen from a pilot without type changes (`pilot/`). A first pilot counting whether a cell was hit at all gave no pattern; the tally counts firing neighbours instead. The thresholds (26 up, 22 down) were set between inside and rim values. The hypothesis was written after the pilot, before the arms ran.
- **Over-packing**: type 1's stickiness (0.4) over-packs a large patch, as C462 and C464 found for doubled cohesion: the forces-only disc ends at half its size, cells much closer than personal space should allow. Its shape is not trustworthy; the runaway itself is (the type-1 count rises step by step before the packing gets extreme).
- **The tally grows over the run even with no changes** (the no-change arm's median rises from 22 to 31 by step 12,000, because waves become more frequent), so thresholds fixed at the start are crossed more easily later; the late additions to the ring (around step 10,000) may partly be this drift.
- Changes start only after 3,000 steps of charge; the first wave of changes is synchronised by the tally filling, not by anything in the tissue.
- Seeds differ only in a small starting jitter; both gave the same pattern.

## Fit with the main line (genome → expression engine → phenotype)
A cell's kind is what the gene's pair table is read by, and the engine reads it every step; changing kind by a signal is a state change the expression engine could own. The charge, tally and switching are in the sim's hook here, with their numbers in the gene (`charge`, `types`).
