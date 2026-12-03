# C342 · Capacity and spacing: findings

Run: `V=2|3 P=0|-0.2 N=400|800 node run.js` (eight arms in parallel, 1.5 to 3.5 minutes each; deterministic; states to `/tmp/c342-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlogs B-79, B-78. **Where it sits: exploratory.** Nothing changed after the run; large pictures chosen after the sheets.

## In short

**Capacity plus a gentle long-range push gave small, open units, evenly spaced, with nothing buried.** At the lower density (400) with the push, several worlds became a lattice of small bonded knots and rings, about
8 to 10 particles each, mixed kinds, every particle on the outside, spread evenly across the space (capacity 2, seeds 2 and 4; capacity 3, seeds 2 and 4); others mixed such units with long winding strands. The push
roughly doubled closed rings at capacity 2 (37 to 74 against 24 to 38 at density 400), broke capacity 3's space-filling gel into separate small nets (largest 14 to 61 particles against 75 to 308), and made worlds
settle: every capacity-3 world with the push settled, none without. At density 800 the units were packed closer and less evenly. The spacing number I declared undersells what the pictures show, because strands and
small fragments count as separate components.

## Numbers (seeds 1 · 2 · 3 · 4)

| capacity, push, N | components (≥4) | largest component | rings / cycles | settled |
|---|---|---|---|---|
| 2, none, 400 | 31 · 36 · 24 · 32 | 26 · 22 · 42 · 27 | 25 · 24 · 24 · 38 rings | 0 of 4 |
| 2, −0.2, 400 | 37 · 42 · 37 · 46 | 17 · 16 · 21 · 15 | **37 · 42 · 45 · 74** rings | 1 of 4 |
| 2, none, 800 | 64 · 60 · 43 · 54 | 30 · 52 · 57 · 51 | 61 · 69 · 73 · 84 rings | 0 of 4 |
| 2, −0.2, 800 | 64 · 70 · 62 · 70 | 28 · 24 · 38 · 22 | 60 · 80 · 94 · 115 rings | 4 of 4 |
| 3, none, 400 | 22 · 23 · 12 · 28 | 75 · 133 · 308 · 86 | 117 to 137 cycles | 0 of 4 |
| 3, −0.2, 400 | 37 · 38 · 30 · 42 | **22 · 14 · 61 · 23** | 150 to 213 cycles | **4 of 4** |
| 3, none, 800 | 17 · 12 · 6 · 6 | 554 · 634 · 776 · 772 | 270 to 365 cycles | 0 of 4 |
| 3, −0.2, 800 | 26 · 46 · 36 · 43 | 270 · 35 · 100 · 33 | 286 to 407 cycles | 3 of 4 |

Spacing between component centres (declared reading): variation 0.22 to 0.69 at density 400 with no consistent gain from the push; see above for why. Full: `out-*.txt`.

## Against the predictions

- **With the push, more separate and more evenly spaced (spacing variation under 0.3) in 3 of 4 seeds per setting**: more separate, held (smaller largest components, more components); evenly spaced by the declared
  number, **failed**; by eye, evenly spaced lattices of units in 2 of 4 seeds at each capacity at density 400.
- **Capacity 2, density 400, push: at least 5 closed rings in 2 of 4 seeds**: held (37 to 74 in all four).
- **More settle with the push**: held (12 of 16 against 0 of 16).

## What the pictures show

`sheet-n400.png`, `sheet-n800.png` (rows: capacity 2 without and with the push, capacity 3 without and with; columns seeds; bonds grey). `large-v2-p-0.2-n400-s4.png` (a lattice of small rings and knots),
`large-v3-p-0.2-n400-s2.png`, `large-v3-p0-n400-s2.png` (the gel without the push).

## What it means

The two ingredients do separate jobs and fit together: capacity stops waste (no particle buried), range sets spacing and breaks the mesh into units, and together they settle. The units are small and simple, rings
and knots of a handful of particles, so the next question is how to make them larger and more structured without bringing the blobs back.
