# C375 · Disclosures

## Crutches carried in
C374's, unchanged: growth clock, body share-out, the activator–inhibitor's rates and spreads (from C374's pilots), role levels by hand, commit at a set step, w 1.

## Places the code could be wrong
- `run.js` is C374's with the cell count as a parameter (`CAP`); the number of divisions and the step timings follow from it. For 800 cells the timings equal C374's.
- The 800-cell point is rerun here with different seeds from C374 (offset by the cell count), not C374's own runs as the hypothesis first said.
- Modules are counted as core clusters of at least 3 cells, so small edge spots of 3 or more core cells count as modules; joined units count twice. Both move the counts a little; the per-100 and per-module readings use commit counts.
- 400-cell tissues are small enough that edge effects weigh more (inner-half share differs from all cells' by up to 0.08).
