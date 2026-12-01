# C273 · Kinds and sorting

The first experiment in the owner's architectural direction: no activity, no memories. Identical cells signal to their
neighbours and become two kinds (lateral inhibition), mapped over reach and steepness; then kinds sort by stickiness,
either by cells swapping places or, with cells fixed, by connections choosing partners.

Standalone: `lab/random.js` is this experiment's own copy (nothing else from the lab is needed).

- `hypothesis.md`: design, the map and what would count as "something emerging", written before any code was run
- `findings.md`: results and what was seen (nothing changed after the run)
- `run.js` (`node run.js`, about 35 seconds): `out.txt`, `results.json`, `viewer-data.json`
- `make-viewer.js`: `node make-viewer.js` builds `viewer.html` with a walkthrough (published:
  https://claude.ai/artifact/L7sYiBNyAGQFFgzZBaXoSQ)
