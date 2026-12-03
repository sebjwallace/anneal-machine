# C287 · The learned substrate left alone

After C286; frontier F-02. Where it sits: exploratory. C286's final substrates (learned with self-balancing, its control,
and learned without self-balancing), rebuilt exactly, then cleared and left with no input for 3,000 sweeps at five
temperatures, with cells regulating or frozen: what does a learned substrate do at rest?

Standalone: `lab/` is this experiment's own copy (C286's).

- `hypothesis.md`: design, written before the code
- `findings.md`: results (one reporting guard added after the first run, disclosed)
- `disclosures.md`: crutches carried in, added and removed; weak spots in the code
- `corollaries.md`: what follows (corollaries) and what it might mean (conjectures, untested), with predictions
- `learn.js` (`LEARN=pairs-on|none-on|pairs-off`): C286's learning, unchanged, rebuilding `state-*.json`
- `rest.js` (`STATE=pairs-on|none-on|pairs-off`): `out-rest-*.txt`, `results-rest-*.json`
