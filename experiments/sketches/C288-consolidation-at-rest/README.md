# C288 · Consolidation at rest

After C287; frontier F-02, gap G-01. Where it sits: in between. C286's learned substrate and its control rest as in C287,
with growth and pruning off or on during rest, and recall probed every 500 sweeps: does rest consolidate learning, and is
recall stronger along the regulator's cycle?

Standalone: `lab/` is this experiment's own copy; `state-*.json` and `learn.js` are copied from C287 (learn.js rebuilds
the states exactly).

- `hypothesis.md`: design, written before the code
- `findings.md`: results (one check added after the run, disclosed)
- `disclosures.md`: crutches carried in, added and removed; weak spots in the code
- `corollaries.md`: what follows (corollaries) and what it might mean (conjectures, untested), with predictions
- `rest.js` (`STATE=pairs-on|none-on`, about 3 minutes each): `out-*.txt`, `results-*.json`
- `check.js` (added after the run): the spread of offsets during rest, `out-check.txt`
