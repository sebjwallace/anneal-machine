# C334 · A body for each shape: findings

Run: `KCORE=0`, `KCORE=0.5`, `KCORE=1` (Part 1) and `KCORE=3`, `KCORE=10` (Part 2) `node run.js` (about 45 to 85 seconds each; deterministic; states to `/tmp/c334-pos`); `python3 inside.py 0.05` and
`python3 inside.py 0.05 3,10 -part2` (the corrected overlap reading and pictures, added after Part 1; disclosed). Design in hypothesis.md; Part 2 added after Part 1 was looked at, before it ran. Date: 2026-12-03.
Backlog B-76. **Where it sits: exploratory.**

## In short

**A body for each shape works, but only when it is strong; then shapes meet edge to edge and tile.** A soft core at each assembly's centre, pushing on everything outside the assembly, barely changed
overlap at the strengths first tried (0.5 and 1, about a single particle's push): the summed pull of a crowd of corners overpowers it, and squares kept stacking straight through each other into tubes. At
strength 10, triangles stopped overlapping in three of four seeds (strictly-inside overlap 0.00 to 0.07, against 0.28 to 0.93 without a core) and shapes met at their edges: **triangles joined into edge-to-edge
nets, squares into brick-like tiled patches, pentagons into a near-tiling network covering the whole space**. Some tables still stacked shapes (squares in two seeds, triangles in one): where corners of the same
kind attract each other strongly, stacking still wins. Stronger cores cost settling: 15 of 16 settled without a core, 11 at strength 3, 9 at strength 10.

## Strictly-inside overlap (side 0.05; seeds 1 · 2 · 3 · 4)

| core | sticks | triangles | squares | pentagons | settled (of 16) |
|---|---|---|---|---|---|
| 0 | 0.97 · 0.33 · 0.04 · 0.06 | 0.28 · 0.70 · 0.93 · 0.96 | 0.93 · 0.95 · 0.99 · 0.98 | 0.99 · 0.93 · 0.98 · 0.69 | 15 |
| 0.5 | 0.99 · 0.18 · 0.10 · 0.02 | 0.28 · 0.62 · 0.76 · 0.96 | 0.91 · 0.93 · 0.99 · 0.99 | 0.99 · 0.88 · 0.97 · 0.68 | 14 |
| 1 | 0.98 · 0.17 · 0.06 · 0.00 | 0.14 · 0.56 · 0.66 · 0.97 | 0.90 · 0.96 · 0.99 · 0.99 | 0.99 · 0.86 · 0.98 · 0.67 | 11 |
| 3 | 0.98 · 0.21 · 0.09 · 0.00 | 0.08 · 0.19 · 0.39 · 0.88 | 0.86 · 0.97 · 1.00 · 0.99 | 1.00 · 0.79 · 0.99 · 0.42 | 11 |
| 10 | 0.99 · 0.16 · 0.01 · 0.00 | **0.00 · 0.01 · 0.07** · 0.56 | **0.39** · 0.97 · **0.14** · 0.96 | 0.99 · **0.31 · 0.27 · 0.04** | 9 |

Share of assemblies with another assembly's particle strictly inside them (sticks: within 0.01 of the stick). Part 1's planned reading (within 0.8 × circumradius) counted edge contact as overlap; it is in
`out-k*.txt` and gave the same picture at k ≤ 1. Full: `out-k*-side0.05.txt`, `out-inside.txt`, `out-inside-part2.txt`.

## Against the predictions

- **Part 1: overlap at k 0.5 under half of k 0's in every shape**: **failed** (almost unchanged).
- **Part 1: settling no worse**: roughly (14 against 15 at k 0.5; 11 at k 1).
- **Part 2: overlap at k 3 under half of k 0's for triangles, squares, pentagons in 3 of 4 seeds**: held for triangles only (3 of 4); squares 0, pentagons 1.
- **Part 2: settling at k 3 as good as k 0**: **failed** (11 against 15). **At k 10, edge-to-edge meeting but some runs unsettled**: held (9 settled).

## What the pictures show

`sheet-core0-side0.05.png` (no core), `sheet-core1-side0.05.png`, `sheet-core10-side0.05.png` (rows sticks, triangles, squares, pentagons; columns seeds). Without a core and up to strength 1: micelles, rosettes,
square tubes, pentagon piles (C330's). At strength 10: stick micelles loosen into stars; triangles in open edge-joined nets; squares in brick-like patches (seeds 1, 3) or still in tubes (2, 4); pentagons in a
loose tiling over the whole space (seeds 2 to 4).

## What it means

The owner's idea is the right physics (excluded volume) and it does what he hoped once the body is as strong as the crowd of pulls it has to resist: shapes then compose structure by meeting at their edges,
and the structures become tilings and networks rather than piles. The cost is slower settling, and where a table makes same-kind corners attract strongly, stacking still beats the body. A body that pushes
evenly over the whole shape (rather than from one point, fading towards the edges) would likely do the job at lower strength.
