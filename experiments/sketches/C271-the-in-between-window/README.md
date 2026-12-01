# C271 · The in-between window

Backlog B-18, after C270. A blank sheet (no memories), each cell encouraging close neighbours and rivalling farther ones.
Rivalry is held at nine evenly spaced strengths (two reaches), chosen beforehand, as a map of where flood gives way to
darkness. What lives in between, does bonding turn it into assemblies, and do they behave like memories?

Standalone: `lab/` and `sheet.js` are this experiment's own copies.

- `hypothesis.md`: design, the map, and what would count as "something emerging", written before any code was run
- `findings.md`: results and what was seen (nothing in the runs changed after them; one extra viewer recording, disclosed)
- `run.js`: `REACH=4 node run.js` (`out-R4.txt`, `results-R4.json`, `viewer-data.json`), `REACH=8 node run.js`
  (`out-R8.txt`, `results-R8.json`); `EXTRA_VIEW=1 REACH=8 node run.js` (the extra recording: `out-extra-view.txt`,
  `viewer-data-extra.json`)
- `make-viewer.js`: `node make-viewer.js` builds `viewer.html` with a walkthrough (published:
  https://claude.ai/artifact/4Nr2WjhJ8XcVMqJkAcQ12t)
