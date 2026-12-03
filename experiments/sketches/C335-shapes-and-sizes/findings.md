# C335 · Shapes and sizes: findings

Run: C334's `run.js` with `KCORE=10 SIDE=0.03` and `KCORE=10 SIDE=0.08` (about 75 seconds each; side 0.05 is C334's Part 2 run), then `python3 render.py`. Design in hypothesis.md, written before the run;
k chosen by its rule (none of k 0.5, 1, 3, 10 halved overlap in every shape, so the largest, 10). Date: 2026-12-03. Backlog B-76. **Where it sits: exploratory.**

## In short

**Small shapes made compact clusters; large shapes, at a fixed number of particles, were too crowded to say much.** At side 0.03, shapes behaved like small sticky blobs with a direction: triangles in small
rosettes or scattered (and, in one seed, dense balls), squares in stacked blocks, pentagons in clumps or not at all overlapping. At side 0.05 (C334): edge-to-edge nets and tilings. At side 0.08 the shapes
covered nearly the whole box (150 squares of side 0.08 take 0.96 of it), so they had no room not to overlap: squares packed into a dense mosaic of curving rows, pentagons into a crowded mat, triangles into a
fine mesh. My design kept the number of particles fixed across sizes when it should have kept the covered area fixed; size and crowding are confounded at 0.08.

## Strictly-inside overlap at core 10 (seeds 1 · 2 · 3 · 4)

| shape | side 0.03 | side 0.05 | side 0.08 |
|---|---|---|---|
| sticks | 0.96 · 0.18 · 0.02 · 0.00 | 0.99 · 0.16 · 0.01 · 0.00 | 0.68 · 0.12 · 0.11 · 0.46 |
| triangles | 0.00 · 0.00 · 0.40 · 0.12 | 0.00 · 0.01 · 0.07 · 0.56 | 0.25 · 0.17 · 0.18 · 0.15 |
| squares | 0.26 · 0.93 · 0.86 · 0.92 | 0.39 · 0.97 · 0.14 · 0.96 | 0.90 · 0.94 · 0.87 · 0.91 |
| pentagons | 0.97 · 0.00 · 0.95 · 0.00 | 0.99 · 0.31 · 0.27 · 0.04 | 0.97 · 1.00 · 1.00 · 0.98 |

Settled: 13 of 16 at side 0.03, 9 of 16 at 0.05 (C334), 16 of 16 at 0.08. Full: `out-inside.txt`; run logs in C334's folder (`out-k10-side0.03.txt`, `out-k10-side0.08.txt`).

## Against the predictions

- **Larger sides: more open, connected networks (largest cluster a larger share at 0.08 than 0.03 in 3 of 4 seeds per shape)**: true but uninformative: at 0.08 the shapes fill the box, so everything touches.
- **Each shape's character holds across sizes for a species**: partly: at 0.03 and 0.05 a seed's structure is related (e.g. triangle seed 4 stacks at both); at 0.08 crowding takes over.

## What the pictures show

`sheet-sticks.png`, `sheet-triangles.png`, `sheet-squares.png`, `sheet-pentagons.png` (rows side 0.03, 0.05, 0.08; columns seeds). Side 0.03: small, separate compact clusters; 0.05: nets and tilings; 0.08:
crowded mosaics filling the box (squares in curving rows, like a tiled floor bent round).

## What it means

Size changes what a shape's corners can reach: small shapes act as single directional blobs and cluster compactly; mid-sized shapes compose by their edges. The large-size result needs re-running at the same
covered area (fewer, larger shapes) before it means anything about size.
