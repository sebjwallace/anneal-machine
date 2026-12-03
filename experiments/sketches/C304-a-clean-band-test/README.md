# C304 · A clean band test

Follow-up to B-53 and B-54. Where it sits: exploratory (a measurement). The wirings grown in C302 (fixed target) and C303 Part 2 (energy budget)
regrown exactly and tested by damage spreading at temperature 0, so a nudge can travel only through the substrate's own interactions; again with
the long links removed.

In short: fixed-target wirings carry a nudge at many sizes, near the band (the unpruned mesh meets the band's mark); energy wirings carry it to a
characteristic size and almost never let it die. The long links do most of the carrying.

Standalone: `lab/` is this experiment's own copy (C303's).

- `hypothesis.md`, `findings.md`, `disclosures.md`, `corollaries.md`
- `run.js` (`ARM=target-r8|target-r16|target-r32|target-r16-noprune|e-low-r8|e-mid-r8|e-high-r8|e-mid-r16`, about 2.5 minutes each):
  `out-*.txt`, `results-*.json`, `wiring-*.svg`
- `plot.py` (after the runs, from saved results): `damage-all.png`, damage sizes by wiring, with and without the long links
