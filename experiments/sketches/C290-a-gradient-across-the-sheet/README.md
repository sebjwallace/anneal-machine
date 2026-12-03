# C290 · A gradient across the sheet

Backlog B-31. Where it sits: exploratory. The bundled module substrate with self-balancing and no input, with the
self-balancing target rising from 0.01 at the edges to 0.1 in the middle (and uniform controls), on two wirings: does each
region keep its own level, and what happens where they meet?

Standalone: `lab/` is this experiment's own copy (C282's).

- `hypothesis.md`: design, written before the code
- `findings.md`: results (nothing changed after the run)
- `disclosures.md`: crutches carried in, added and removed; weak spots in the code
- `corollaries.md`: what follows (corollaries) and what it might mean (conjectures, untested), with predictions
- `run.js` (`WIRING=p1|p03`, about 2 minutes each): `out-*.txt`, `results-*.json`
