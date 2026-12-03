# C298 · Set points that drift

Backlog B-49, the first of the adaptive set points thread. Where it sits: exploratory. A plain substrate (modules, no
learning) in which each cell's set point, its sense of "normal" activity, drifts towards its own history at three speeds,
against a fixed set point. The world keeps one quarter of the sheet busy for a while, then goes quiet.

In short: a fixed set point fights the world (a busy region is pushed back to the target); a drifting one gets used to it.
After the world goes quiet, a region restrained together falls silent and then reignites as one burst, with or without drift.
Set points remember the recent past briefly and overshoot. "Normal" held without an anchor, kept moving by a slow rhythm.

Standalone: `lab/` is this experiment's own copy (C297's).

- `hypothesis.md`: design, written before the code
- `findings.md`: results
- `disclosures.md`: crutches; weak spots
- `corollaries.md`: what follows and what it might mean (conjectures, untested), with predictions
- `run.js` (`DRIFT=0|0.0001|0.0003|0.001`, about 40 seconds each): `out-drift-*.txt`, `results-drift-*.json`
