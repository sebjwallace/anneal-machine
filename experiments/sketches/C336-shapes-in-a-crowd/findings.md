# C336 · Shapes in a crowd: findings

Run: `KCORE=0|10 SINGLES=0|240 node run.js` (15 to 30 seconds each; deterministic; states to `/tmp/c336-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run. Date: 2026-12-03.
Backlog B-76. **Where it sits: exploratory.** Nothing changed after the run; the large pictures were chosen after looking at the sheet.

## In short

**All four shapes together, with bodies and a sprinkling of single particles, built mixed structures: round bodies of several shapes, wide bands, and in one seed a closed loop of shapes enclosing an empty
region.** Bodies (core 10) lowered overlap as in C334 (0.13 to 0.49 against 0.53 to 0.95 without, by the planned reading). Singles mostly ended bound to shapes (46% to 100%), acting as glue: with bodies and
singles, two seeds formed a single structure holding almost everything (345 to 394 of 394 assemblies). In seed 3 that structure is a **continuous band of mixed shapes and singles that loops round and encloses
an empty region**, the nearest thing yet in this thread to a wall round a compartment; in seed 1, mixed shapes gathered round red cores into round many-shaped bodies, each a little different. But singles
didn't make clusters more mixed in general: in two seeds they formed their own knots or coated single kinds of shape, and the share of mixed clusters fell.

## Numbers (seeds 1 · 2 · 3 · 4)

| core, singles | overlap (shapes; planned reading) | singles bound | largest cluster | mixed clusters | settled |
|---|---|---|---|---|---|
| 0, 0 | 0.69 · 0.53 · 0.95 · 0.60 | – | 18 · 37 · 38 · 32 of 154 | 1.00 · 1.00 · 1.00 · 0.69 | 3 of 4 |
| 0, 240 | 0.88 · 0.52 · 0.97 · 0.82 | 0.46 · 0.71 · 0.97 · 0.97 | 33 · 154 · 156 · 365 of 394 | 0.33 · 0.17 · 1.00 · 0.50 | 2 of 4 |
| 10, 0 | 0.49 · 0.16 · 0.13 · 0.21 | – | 22 · 58 · 154 · 145 of 154 | 0.92 · 1.00 · 1.00 · 0.33 | 2 of 4 |
| 10, 240 | 0.71 · 0.31 · 0.38 · 0.31 | 0.47 · 0.78 · 1.00 · 0.98 | 54 · 345 · 394 · 353 of 394 | 0.24 · 0.08 · 1.00 · 1.00 | 3 of 4 |

Overlap here is the planned reading (another particle within 0.8 of the circumradius), which C334 showed counts edge contact too; shown for comparison between arms only. Mixed clusters: share of clusters of
3 or more assemblies containing more than one shape. Full: `out-*.txt`.

## Against the predictions

- **Core 10 lowers overlap, with or without singles**: held in every seed.
- **With singles, clusters larger and more often mixed in 3 of 4 seeds at core 10**: larger in 4 of 4; more often mixed in 1 of 4 (two fell, one equal): **failed** for mixing.
- **At least half the singles bound to shapes**: held in 3 of 4 arms' seeds on average (46% to 100%; seed 1 under half in both arms).

## What the pictures show

`sheet.png` (rows: no core no singles; no core with singles; core 10 no singles; core 10 with singles; columns seeds). `large-core10-singles240-s3.png` (the loop), `large-core10-singles240-s4.png`,
`large-core10-singles240-s2.png`, `large-core10-singles0-s3.png` (a wide band of tiled shapes without singles). Round mixed bodies round red cores (seed 1); scattered tilings and pentagon rings (seeds 2, 4); a
long band, and with singles a closed loop (seed 3).

## What it means

A diversity of shapes with bodies composes larger, mixed structures than any one shape did; singles mostly glue, and with bodies they tie almost everything into one structure. The closed loop in seed 3 is
one seed and needs checking, but it is the kind of form the thread has been after: a boundary made of many parts enclosing a space.
