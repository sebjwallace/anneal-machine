# C322 · Disclosures

## Model and choices

C319's particle force with per-pair range (the newer particle's phase sets it). The owner's design (settle, freeze, spawn equal numbers from each parent, 3 or 4 phases), with
my choices: phase 1 placed in a central disc of radius 0.2 (so it forms one body rather than a field: one seed's table instead scattered it); 2 new kinds per phase; one mutual
8 × 8 table drawn per seed; 2 children per parent, within 0.01; a settling threshold; the shrinking-range arm (decided before the run, my addition). Only the particles of the
phase just frozen spawn.

## A fault, and Part 2

Part 1's settling test measured "2% of peak" against the burst of speed when children are born inside their parents' push zone; 6 of 18 later phases froze at the 200-step
minimum, probably mid-flight. Part 2 (written into hypothesis.md before it ran) measures the peak from step 100 and raises the minimum to 400. Part 1's outputs are kept
(`out.txt`, `results.json`, the pictures without `-part2`); the findings rest on Part 2.

## Added after the run

The films of same seeds 1 and 3 and the large final pictures in Part 2 were chosen after looking at Part 1 (the most structured seeds). The render script's Part 2 branch was
added then.

## Weak spots

- The lattice seed's phase 1 hit the 4,000-step limit in Part 2 (its particles still creeping apart); it was frozen there.
- "Outside phase 1's area" uses a 20 × 20 grid of the box: coarse.
- Three tables only; the layered cell depends on seed 3's table.
