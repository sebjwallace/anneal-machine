# C274 · Connections that grow

Backlog B-21, after C273. No activity: connections are added one at a time to an empty sheet, each picked partner chosen
with a rich-get-richer pull (strength α), within a reach, with or without a cap. Do cells become different kinds by how
they're wired?

Standalone: `lab/random.js` is this experiment's own copy (nothing else from the lab is needed).

- `hypothesis.md`: design, the map and what would count as "something emerging", written before any code was run
- `findings.md`: results and what was seen (nothing in the run changed after it; one look at saved data, disclosed)
- `run.js` (`node run.js`, about 30 seconds): `out.txt`, `results.json`, `viewer-data.json`
- `diag-split.js` (`node diag-split.js`): the spread of connections received on the saved maps (`out-diag-split.txt`)
- `make-viewer.js`: `node make-viewer.js` builds `viewer.html` with a walkthrough (published:
  https://claude.ai/artifact/7Fupwvn5MxnPJUmrihExVH)
