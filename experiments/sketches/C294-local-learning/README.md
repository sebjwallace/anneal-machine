# C294 · Local learning

Technical item T-01. Where it sits: in between. C286's pair learning rebuilt so that each cell grows its own bundle gates
and each gate prunes itself, with no module-level reading; with and without the wipe between episodes, against the
no-pairs control: do the learning results hold without the crutches?

Standalone: `lab/` is this experiment's own copy (C286's, with gates that can be added and removed during a run).

- `hypothesis.md`: design, written before the run code
- `findings.md`: results (nothing changed after the run)
- `disclosures.md`: crutches carried in, added and removed; weak spots in the code
- `corollaries.md`: what follows (corollaries) and what it might mean (conjectures, untested), with predictions
- `lab/test-gated.js` (9 tests), `lab/test-wiring.js`: run first
- `run.js` (`RUN=wipe-pairs|nowipe-pairs|wipe-none|nowipe-none`, about 3 minutes each): `out-*.txt`, `results-*.json`
