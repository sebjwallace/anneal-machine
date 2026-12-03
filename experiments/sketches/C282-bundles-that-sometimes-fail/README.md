# C282 · Bundles that sometimes fail

Backlog B-38, after C281. Where it sits: exploratory. C281 Part 3's bundled modules, with each module's bundle at each
level present only with chance p (fixed in the wiring), mapped from p = 1 to 0, at two temperatures: does making routes
between modules sparse turn all-or-nothing relay into avalanches of every size?

Standalone: `lab/` is this experiment's own copy (C281's, with bundle presence added to `wiring.js`).

- `hypothesis.md`: design, written before the run code
- `findings.md`: results (nothing changed after the run)
- `disclosures.md`: crutches carried in, added and removed; weak spots in the code
- `corollaries.md`: what follows (corollaries) and what it might mean (conjectures, untested), with predictions
- `lab/test-gated.js`, `lab/test-wiring.js`: run first
- `run.js` (`TEMP=0.2` or `TEMP=0.5`, about 8 and 11 minutes), `out-0.2.txt`, `out-0.5.txt`, `results-*.json`
- `band.js` (`node band.js`): the band, as C281 defined it, `out-band.txt`
