# C295 · Modulation on a learned substrate

Backlog B-47, the last item of the modulation thread, standing on C294's local learning. Where it sits: exploratory. A
substrate that learned a world's pairs (and its no-pairs control), with each cell's threshold shifted by the discomfort of
the modules it learned to listen to, at five gains: what happens to single recall, to two cues at once, and to rest?

Standalone: `lab/` is this experiment's own copy (C294's). `run.js` rebuilds C294's learned substrates exactly, then runs
the tests.

- `hypothesis.md`: design, written before the code
- `findings.md`: results (nothing changed after the run)
- `disclosures.md`: crutches carried in, added and removed; weak spots in the code
- `corollaries.md`: what follows (corollaries) and what it might mean (conjectures, untested), with predictions
- `run.js` (`ARM=pairs|none`, about 5 minutes each): `out-*.txt`, `results-*.json`
