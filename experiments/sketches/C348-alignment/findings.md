# C348 · Alignment: findings

Run: `OWN=… CROSS=… TAG=… node run.js` (four arms in parallel, about 3 minutes; deterministic; states to `/tmp/c348-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlogs B-73, B-78. **Where it sits: exploratory.** Large picture chosen after the sheet.

## In short

**Alignment keeps the body plan and writes a pattern inside it.** Rosettes stayed rosettes (three or four per world, as the control), but every petal became a **domain** of identically turned particles
(own-kind order 0.98 to 1.00, even when only the cross-kind relationship had an angle: a petal's members must all agree with their neighbours). With other kinds rewarded for being **perpendicular**
(the owner's example), neighbouring petals turned at right angles to each other: a woven, checkerboard-like body, like plywood or crossed fibres (`sheet.png`, rows 2 and 3; `large-cross-perp-s2.png`). With other kinds
rewarded for being **parallel**, each whole body turned as one domain, like a crystal grain, with different bodies pointing different ways (row 4). Everything was well behaved: energy fell in every run and 14 of 16
settled.

Contrast with facing (C347): facing changes **shape** (filaments, segments), because it makes a pull directional; alignment changes **texture**, because a pull is still equal from all sides once headings agree.

## Numbers (seeds 1 · 2 · 3 · 4)

| arm | own-kind order | cross relation (+1 parallel, −1 perpendicular) | bodies | empty share | settled |
|---|---|---|---|---|---|
| control (C346) | −0.02 · 0.02 · 0.03 · −0.01 | 0.01 · 0.00 · −0.03 · 0.03 | 5 · 3 · 4 · 4 | 0.24 · 0.52 · 0.40 · 0.40 | 4 of 4 |
| cross perpendicular | 1.00 · 1.00 · 0.99 · 0.99 | −0.31 · −0.36 · −0.35 · −0.21 | 3 · 3 · 4 · 3 | 0.48 · 0.40 · 0.48 · 0.36 | 3 of 4 |
| own parallel, cross perpendicular | 1.00 · 0.98 · 1.00 · 1.00 | −0.40 · −0.41 · −0.29 · −0.48 | 3 · 3 · 3 · 4 | 0.56 · 0.48 · 0.60 · 0.28 | 3 of 4 |
| own parallel, cross parallel | 1.00 (all) | 1.00 (all) | 4 · 4 · 4 · 4 | 0.40 · 0.36 · 0.36 · 0.40 | 4 of 4 |

Energy fell from step 300 to the end in all 16 runs. Full: `out-*.txt`.

## Against the predictions

- **Bodies within ±1 of the control in at least 3 of 4 seeds per arm**: held in every arm (seed 1 is 2 fewer in both perpendicular arms).
- **Cross perpendicular: relation at most −0.3 in 3 of 4; parallel: at least 0.5**: held (3 of 4 in each perpendicular arm; 1.00 everywhere in the parallel arm).
- **Own parallel: order at least 0.6**: held (0.98 to 1.00).
- **Energy falls; settles in at least 3 of 4**: held.

Why perpendicular stops near −0.4 rather than −1: headings here have only two directions to choose between (cos² lobes), and four kinds in a ring cannot all be perpendicular to each other: neighbours
alternate, and kinds across the ring end up parallel (frustration).

## What it means

The two readings of orientation do different jobs: facing shapes bodies, alignment textures them. Both are well behaved as energy-derived, broad factors. Combining them (C349) could give bodies whose shape
comes from facing and whose inner pattern comes from alignment.
