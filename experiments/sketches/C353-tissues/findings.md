# C353 · Tissues: findings

Run: five arms in parallel, `ARM=… W=… TAG=… node run.js` (about 2 minutes; deterministic; states to `/tmp/c353-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlogs B-87, B-78, B-72. **Where it sits: objective.** Large pictures chosen after the sheet.

## In short

**No tissues: a pull between cells fused them instead.** With a weak long pull between walls, cells drifted together as intended, but when two cells' walls touched, the walls (one kind, pulling itself) simply
merged: each world ended with 4 to 7 large cells, their walls three or four rings deep around one combined core, instead of 17 to 19 cells in groups (`sheet.png`, rows 2 and 3; `large-wall-long-0.02-s1.png`).
Every cell was filled, but there were far fewer of them. Cells here have **no identity**: nothing distinguishes one cell's wall from the next, so bringing them together makes one cell, not two touching ones.

The coat arms came closest, in two different ways. **Coat glue** (a third kind sensed outward by the wall, sticking to itself) joined cells in pairs and short chains through their coats, still distinct
(`large-coat-glue-s1.png`); no group reached three by the reading, though some chains look close. **Coat long** (coats reaching for each other) also fused cells, to 7 or 8 per world, but those cells became
**three-layered**: a core, a thick wall, and a halo of coat around it (`large-coat-long-s1.png`). That is the coat idea from C352's conjectures, arriving by another route.

## Numbers (seeds 1 · 2 · 3 · 4)

| arm | cells | filled | cells in tissues of 3 or more | empty share | settled |
|---|---|---|---|---|---|
| control (C352) | 19 · 17 · 17 · 18 | 84 · 82 · 94 · 100 % | 0 % | 0.08 · 0.04 · 0 · 0.04 | 4 of 4 |
| wall long 0.02 | 5 · 6 · 4 · 7 | 100 % | 0 % | 0.48 · 0.52 · 0.52 · 0.44 | 4 of 4 |
| wall long 0.05 | 4 · 4 · 5 · 6 | 100 % | 0 % | 0.60 · 0.56 · 0.48 · 0.48 | 4 of 4 |
| coat glue | 14 · 11 · 11 · 12 | 79 · 82 · 91 · 83 % | 0 % | 0.08 · 0.08 · 0.16 · 0.08 | 4 of 4 |
| coat long | 8 · 7 · 7 · 8 | 100 · 100 · 100 · 88 % | 0 % | 0.28 · 0.48 · 0.36 · 0.40 | 4 of 4 |

Energy did not rise in any run. The control reproduces C352's inside arm exactly. Full: `out-*.txt`.

## Against the predictions

- **Control: under 20 % in groups of 3**: held (0 %).
- **Wall long 0.05, coat glue, coat long: at least 50 % in groups of 3, at least 2 groups, filled at least 70 %**: **failed** in all three (0 %). Filled held, but in the wall-long and coat-long arms because cells fused.
- **Wall long 0.02: more in groups than the control**: failed (0 %).
- **Energy does not rise**: held.

## What it means

The level above cells cannot be made by pulling identical units together: they fuse, because a unit is just more of its kind. C346's rosettes worked one level down because their parts were different kinds,
which do not merge. For tissues, cells need **identity at their boundary**: an outside that joins neighbours without merging with them. The coat glue arm is the nearest: the coat sticks to other coats while
the walls stay apart. Candidates: a coat that pulls other coats but pushes walls of other cells; walls that sense their own kind only on the inner side and push it on the outer side (so two walls meeting repel); or
two cell types (different wall kinds) that cannot merge, alternating in a tissue.
