# C275 · A substrate that keeps its balance

Backlog frontier F-01. On C271's blank sheet at the short reach (spots only in a sliver of rivalry), each cell adjusts
its own sensitivity towards a target level of activity (self-balancing). Mapped over rivalry, target and speed, with a
wipe and a flood partway through: does the sheet keep itself in the interesting band?

Standalone: `lab/` and `sheet.js` are this experiment's own copies; `lab/gated.js` adds a per-cell offset (marked C275, tested).

- `hypothesis.md`: design, the map and what would count as "something emerging", written before any code was run
- `findings.md`: results and what was seen (nothing in the runs changed after them; one look at saved recordings, disclosed)
- `run.js`: `TARGET=off|0.05|0.1|0.2 node run.js` (`out-<target>.txt`, `results-<target>.json`, `viewer-data-off.json`,
  `viewer-data-0.1.json`)
- `diag-trace.js` (`node diag-trace.js`): cells on through the recorded runs (`out-diag-trace.txt`)
- `make-viewer.js`: `node make-viewer.js` builds `viewer.html` with a walkthrough (published:
  https://claude.ai/artifact/2pZnSQoHJWEusgCJspDFKU)
