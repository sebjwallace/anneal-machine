# C255 · Travelling completion and competition

An exploration, the owner's: travelling completion on the sheet meets competition run as dynamics. Local inhibition
(a cell loses β per nearby active cell that is not its partner), with one front, and with two fronts from overlapping
memories travelling towards each other. Radius 4 and 6; β 0 to 2.

Standalone: `lab/` (with local inhibition added to the gated substrate, tested) and `sheet.js` are this experiment's
own copies.

- `hypothesis.md`: design, written before any code was run
- `findings.md`: results, the check added after the first run, what was seen
- `run.js` (`node run.js`, about half a minute; `CHECK=1 node run.js` adds the check), `out.txt`, `out-check.txt`,
  `results.json`
