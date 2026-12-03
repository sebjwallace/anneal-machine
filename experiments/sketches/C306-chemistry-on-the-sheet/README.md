# C306 · Chemistry on the sheet

Backlog B-55, the first of the development thread. Where it sits: exploratory. A new lab substrate: diffusing chemicals on a 64 × 64 sheet of
cells, no wiring. Four conditions, five seeds each: gradients from two edges read through thresholds (regions); Turing repeats from noise; repeats
anchored by a gradient; and the composition (repeats anchored by one gradient, sized by the other, laid over the regions).

In short: regions came out the same every seed (96.6% agreement); repeats came out with the same count and spacing every seed but in different
places; a gentle gradient pinned them only near its source; composition gave regions with their own repeat size. The rules encode the plan, not
the detail.

- `lab/chem.js` (diffusion and helpers), `lab/random.js`
- `hypothesis.md`, `findings.md`, `disclosures.md`, `corollaries.md`
- `calibrate.js` (before the main runs): `calibrate.txt`
- `run.js` (about 15 seconds): `out.txt`, `results.json`, `regions-seeds.png`, `free-seeds.png`, `anchored-seeds.png`, `composed-seeds.png`,
  `composition.png`
