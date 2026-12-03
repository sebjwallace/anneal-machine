# C299 · Two speeds

Backlog B-51, the second of the adaptive set points thread. Where it sits: exploratory. C298's plain substrate left alone (no
input), mapped over the regulator's speed and the set points' drift: what sets the pace of the sheet's slow rhythm, and what does
drift do to it?

In short: the rhythm's period (about 4,000 sweeps) hardly depended on the regulator's speed. Drift mostly killed the sheet: set
points followed silence down to zero and nothing woke the cells again. Only a middle regulator speed survived drift; one run
partly died, leaving living and dead regions side by side; a little drift made the rhythm regular. One design weakness disclosed
(the settle was too short for the slow regulator).

Standalone: `lab/` is this experiment's own copy (C298's).

- `hypothesis.md`: design, written before the code
- `findings.md`: results
- `disclosures.md`: crutches; a design weakness; weak spots
- `corollaries.md`: what follows and what it might mean (conjectures, untested), with predictions
- `run.js` (`SPEED=0.025|0.05|0.1 DRIFT=0|0.0003|0.001|0.003`, about 1 minute each): `out-*.txt`, `results-*.json`
