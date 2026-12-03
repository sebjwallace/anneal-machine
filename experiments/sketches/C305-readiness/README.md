# C305 · Readiness

Follow-up to C304. Where it sits: in between. Tests C304's reading (that uneven readiness to fire puts wiring near the band) by measuring how
ready resting cells are in each grown wiring, and by giving energy cells uneven supply.

In short: the reading failed (energy wirings were the more uneven, and uneven supply narrowed the spread of nudges). Noticed after the run: the
share of resting cells close to firing splits the wirings, few giving nudges that often die and vary widely, many giving nudges that always reach
a typical size: a threshold of density, to be tested.

Standalone: `lab/` is this experiment's own copy (C304's).

- `hypothesis.md`, `findings.md`, `disclosures.md`, `corollaries.md`
- `run.js` (`ARM=` C304's eight, or `e-mid-r8-s0.5`, `e-mid-r8-s1`; about 2.5 minutes each): `out-*.txt`, `results-*.json`, `wiring-*.svg`
- `wiring-supply.png`: the energy wiring with equal and with varied supply
