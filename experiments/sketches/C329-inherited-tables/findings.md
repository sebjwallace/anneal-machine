# C329 · Inherited tables: findings

Run: `MUT=0.05 node run.js`, `MUT=0 node run.js` (about 20 seconds each; deterministic; final states to `/tmp/c329-frames`), then `python3 render.py`. Design in hypothesis.md, written before the
run code. Date: 2026-12-03. Backlog B-75. **Where it sits: exploratory.** Nothing changed after the run.

## In short

**Selection worked, and it selected spreading, not bodies.** Each particle carried its own table; children inherited it with small changes; burnout culled the strained. In every seed a few
founders' lineages took over (5 to 10 of 60 survived; 1 in the seed whose population stayed small), and the surviving tables moved in the same direction in every growing seed: attraction
between kinds fell from about +0.15 to between −0.15 and −0.26, the spreading side of C328's map. Three of four worlds then grew until the safety cap stopped them. Under this rule, success
is reproduction, and the tables that reproduce most are those that keep spreading, since the edge always has room: selection found the runaway, not the body. The owner's hunch about cancer
in the cooperation note appears here as the default outcome of selection with nothing to restrain it. The pictures add something unplanned: lineages divide the colony into **sectors**, each
wedge grown from one founder, like a bacterial colony on a plate. Exact inheritance (no mutation) did much the same: the change came from selection among the founders, not from mutation.

## Numbers (seeds 1 · 2 · 3 · 4)

| | end population | lineages left (of 60) | diversity start → end | mean self-pull founders → end | mean cross-pull founders → end |
|---|---|---|---|---|---|
| mutation 0.05 | 1,500 (cap) · 1,500 (cap) · 1,500 (cap) · 24 | 10 · 6 · 5 · 1 | 0.61→0.40 · 0.53→0.29 · 0.48→0.41 · 0.02→0.08 | 0.16→0.03 · 0.13→0.10 · 0.16→−0.34 · 0.19→0.76 | 0.16→−0.17 · 0.16→−0.22 · 0.14→−0.15 · 0.21→−0.00 |
| no mutation | 1,500 (cap) · 1,016 · 1,500 (cap) · 198 | 9 · 6 · 5 · 1 | 0.61→0.15 · 0.53→0.11 · 0.47→0.43 · 0→0 | 0.16→0.07 · 0.13→0.06 · 0.16→−0.25 · 0.19→0.77 | 0.16→−0.26 · 0.16→−0.17 · 0.14→−0.21 · 0.21→−0.06 |

Diversity: mean absolute difference per table entry between random pairs of living particles (start measured at step 250). Seed 4: one lineage took over by step 250 (diversity already 0.02), a
self-attracting, cross-neutral table that stayed small (24 with mutation, 198 without). Full: `out-mut0.05.txt`, `out-mut0.txt`.

## Against the predictions

- **Diversity falls by at least half within 3,000 steps**: held in 2 of 4 without mutation (to 0.11 to 0.15), not with mutation (falls of 15% to 45% by the end; mutation keeps it up).
- **Under 10 founders left in every seed**: held in 7 of 8 (one at exactly 10).
- **The selected tables shift consistently**: held: cross-pull down in every growing seed, both arms.
- **The population levels off below the cap in at least 2 of 4**: **failed** with mutation (1 of 4, the small seed); no-mutation 1 of 4 as well (seed 2 still growing at 23%).
- **Without mutation, diversity falls and then holds**: held in the sense that it fell further (no new variety).

## What the pictures show

`finals-by-lineage.png`: every run's final population coloured by founder. Large round colonies of small clumps, divided into wedges, one or a few lineages each; the seed-4 runs small, scattered
clumps of a single lineage.

## What it means

The owner's distributed search runs inside the simulation and does what selection does: it finds what reproduces. Here that is spreading, because nothing ties a particle's success to the
body it is part of: a lineage that grows by spreading out wins against one that builds a compact body. Bodies (C326 to C328) only arise from the table by luck; selection pushes away from them.
For selection to find bodies, the rule must make the body's fate matter to its parts: a limit that spreading can't escape (a shared birth budget, a bounded space), or a cost to the lineage
when the body fails. That is the cooperation note's point: cooperation wins inside groups when groups compete.
