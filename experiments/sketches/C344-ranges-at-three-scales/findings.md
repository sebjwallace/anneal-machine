# C344 · Ranges at three scales: findings

Run: `Q=0|0.02|0.05|0.1 node run.js` (four arms in parallel, about 2 minutes; deterministic; states to `/tmp/c344-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlog B-78. **Where it sits: exploratory.** Nothing changed after the run; large pictures chosen after the sheet.

## In short

**The long pull acted globally, as the owner expected, and gave a higher level of structure: each world gathered into one body made of units.** At Q 0.05 the even lattice of C342 drew together into a single patch
with empty space around it (empty share 0.28 to 0.48, against 0 without the pull), and inside the patch the units kept their identity, joined by strands: in seed 3 a rounded body of a dozen knots linked
into a net, like a tissue of cells; in seed 4 a band of three rows of evenly spaced knots running across the world (the stripe form, one level up); in seed 2 a loose cluster of separate knots. At Q 0.1 the
bodies were tighter (seed 3: a 3 × 3 grid of knots tied together by strands). Q 0.02 changed nothing visible.

**Two costs.** First, there was always **one** body, never several: the pull reaches 0.45 in a world 1 wide, so everything feels everything and there is room for only one gathering. Second, **burial came back**:
the long pull acts on every pair, bonded or not, so it bypasses capacity and squeezes each unit's particles together. Close neighbours per particle rose from 5 to 9 (no pull) to 15 to 22 (Q 0.05) and 25 to
43 (Q 0.1); the knots in the pictures are dense blobs again.

## Numbers (seeds 1 · 2 · 3 · 4)

| long pull Q | empty share | largest bonded unit | mean unit | close neighbours | settled |
|---|---|---|---|---|---|
| 0 (C342) | 0 · 0 · 0 · 0 | 17 · 16 · 21 · 15 | 7.3 · 7.5 · 8.6 · 6.2 | 5.0 · 9.0 · 7.0 · 8.5 | 1 of 4 |
| 0.02 | 0 · 0 · 0 · 0 | 18 · 15 · 27 · 15 | 7.3 · 7.3 · 8.7 · 6.0 | 5.2 · 8.7 · 6.6 · 8.4 | 0 of 4 |
| 0.05 | 0.40 · 0.36 · 0.48 · 0.28 | 24 · 33 · 38 · 19 | 9.0 · 9.0 · 10.3 · 6.6 | 14.7 · 22.1 · 18.4 · 17.8 | 4 of 4 (1,047 to 1,671 steps) |
| 0.1 | 0.64 · 0.68 · 0.72 · 0.68 | 32 · 59 · 92 · 47 | 12.0 · 13.9 · 17.7 · 13.0 | 25.1 · 43.2 · 31.0 · 42.2 | 4 of 4 (327 to 426 steps) |

The Q 0 arm reproduces C342's capacity-2, push, density-400 numbers exactly.

## Against the predictions

- **Q 0: empty share at most 0.1**: held (0).
- **Q 0.05: empty share at least 0.3, 2 to 6 groups of units, units intact (largest under 40) in at least 2 of 4 seeds**: empty share held (3 of 4); units under 40 held (all four); **2 to 6 groups failed**: one
  body in every world by eye. The declared groups reading is broken (see disclosures) and reported 1 group everywhere, the lattice included.
- **Q 0.1: one group holding more than 80 % of units**: held by eye (one body in all four); the reading cannot confirm it.

## What it means

Range does give higher-order structure: units inside a body, a body inside the world. But a long pull alone makes **one** body, because nothing pushes bodies apart at the largest scale, and because it acts on
everyone it undoes capacity's work inside units. Two adjustments follow from the same recipe: (1) to get several bodies, add the next push beyond the long pull (pull at middle-long range, push at the longest),
or make the world larger relative to the pull; (2) to keep units open, let the long pull act only between particles of different units (or only through bonds, or more weakly within 0.1), so it gathers units
without crushing them.

`sheet.png` (rows Q 0, 0.02, 0.05, 0.1; columns seeds), `large-q0.05-s3.png` (the tissue-like body), `large-q0.1-s3.png` (the grid of knots).
