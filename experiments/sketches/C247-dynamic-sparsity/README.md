# C247 · Dynamic sparsity

An exploration, the owner's idea after C246: the cap on active cells (k per 8 × 8 tile) changes over time instead of
staying fixed: tightening, loosening, breathing fast and slow, and a cap that follows activity, against fixed caps, in
three settings of C246's sheet.

Standalone: `lab/` and `sheet.js` are this experiment's own copies.

- `hypothesis.md`: design, written before any code was run
- `findings.md`: results, the check added after the first run, what was seen
- `run.js` (`node run.js`, about 20 seconds; `CHECK=1 node run.js` for the check), `out.txt`, `out-check.txt`,
  `results.json` (with the averaged trace of activity and cap, sweep by sweep)
