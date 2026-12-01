# C256 · Delayed inhibition

An exploration after the owner's question about brain rhythms: inhibition given a delay (each cell's inhibition
follows the number of active cells within reach with a lag), to see whether the substrate produces rhythms of its own.
One memory across inhibition strengths and delays; then four memories with and without a slow background wave.

Standalone: `lab/` (with delayed inhibition added to the gated substrate, tested) and `sheet.js` are this experiment's
own copies.

- `hypothesis.md`: design and the rule for Part B, written before any code was run
- `findings.md`: results, the check added after the first run, what was seen
- `run.js` (`node run.js`, about 40 seconds), `out.txt`, `out-first-run.txt` (before the check), `results.json`
