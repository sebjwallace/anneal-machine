# C301 · Set points and forgetting

Backlog B-52, the last of the adaptive set points thread. Where it sits: in between. C296's local learning with tiring, with
fixed, own-history or shared drifting set points: the substrate learns 32 pairs, then half of them are never shown again for
1,200 episodes.

In short: neglect didn't make things fade; being shown did. Neglected things kept replaying by themselves, so set points didn't
seal them, and their recall held. Kept things, shown all through, were held under raised thresholds and lost recall (except with
shared set points). Adaptive set points doubled recall after learning. One confound disclosed (the random split favoured the
neglected group from the start).

Standalone: `lab/` is this experiment's own copy (C300's).

- `hypothesis.md`: design, written before the code
- `findings.md`: results
- `disclosures.md`: crutches; the split's confound; weak spots
- `corollaries.md`: what follows and what it might mean (conjectures, untested), with predictions
- `run.js` (`ARM=fixed|own|shared`, about 8 minutes each): `out-*.txt`, `results-*.json`
