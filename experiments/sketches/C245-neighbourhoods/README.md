# C245 · Neighbourhoods

An exploration agreed with the owner: a change of structure. Cells sit on a 64 × 64 sheet (wrapping at the edges) and
connect only within a radius r, turned from very local (1.5) to the whole sheet, with memories either in a patch or
scattered, at two loads. Completion from a corner of a memory and from a scattered part, how far activity spills, and
how completion moves across the sheet.

Standalone: `lab/` (random generator and C244's gated substrate) and `sheet.js` are this experiment's own.

- `hypothesis.md`: design, written before any code was run
- `findings.md`: results and what was seen (nothing changed after the run)
- `run.js` (`node run.js`, about a minute and a quarter), `out.txt`, `results.json`
- `viewer.html`: replays one memory with its corner held at four radii, with a walkthrough on the page (`node
  make-viewer.js` rebuilds `trace.json` and the page from `viewer.template.html`; the memory shown was picked for
  showing, as findings.md says)
