# C331 · Membranes: findings

Run: `TABLES=designed node run.js`, `TABLES=random node run.js` (about 30 seconds each; deterministic; final states to `/tmp/c331-pos`), then `python3 render.py`. Design in hypothesis.md, written
before the run code. Date: 2026-12-03. Backlog B-76. **Where it sits: exploratory.** Nothing changed after the run; the large pictures were chosen after it.

## In short

**The designed lipid made micelles and fans, not membranes; some random tables made networks and bilayer-like bundles; nothing closed into a vesicle.** Two-particle sticks with the designed table
made micelles, as in C330. Three- and four-particle sticks made **fans**: tails clumped in a knot on one side, middles packed beside it, heads splayed in an arc: half-micelles, about 20 sticks
each, repeated across the space. The packing argument predicted the opposite (longer sticks, flatter layers); what it missed is that here the middles attract each other and the tails (my design),
so the sticks pack side by side round a single tail knot and fan out, and there is no surrounding medium to push heads into a flat face. Among random tables, two made **connected networks** (one
cluster of all 150 or 200 sticks): seed 1 a net of star-shaped hubs (sticks radiating from a knot of heads) joined by sticks spanning between hubs; seed 4 at length 4 a net of **bundles of parallel
sticks lying side by side** (the closest thing to a bilayer here) joined at hubs. Others made micelles, cored bodies or fans.

## Numbers (seeds 1 · 2 · 3 · 4)

| world | steps | clusters (largest) | head / tail neighbours | alignment |
|---|---|---|---|---|
| designed L 2 | cap ×4 | 26–28 (21–31) | 10–12 / 17–20 | 0.47–0.49 |
| designed L 3 | 1,337–1,753 | 18–22 (20–25) | 19–20 / 27 | 0.68–0.69 |
| designed L 4 | 757–1,474 | 13–17 (19–24) | 16–21 / 28–38 | 0.62–0.63 |
| random L 2 | 2,741 · cap · 349 · 426 | 24 · 28 · 14 · 16 | 20 / 12 · 15 / 8 · 49 / 49 · 49 / 49 | 0.49 · 0.54 · 0.63 · 0.94 |
| random L 3 | 1,070 · 1,623 · 2,420 · 1,822 | **1 (200)** · 13 · 8 · **1 (200)** | 15 / 6 · 20 / 6 · 35 / 49 · 12 / 14 | 0.54 · 0.62 · 0.69 · 0.60 |
| random L 4 | cap · 637 · 1,689 · cap | **1 (150)** · 14 · 7 · **1 (150)** | 14 / 6 · 27 / 16 · 27 / 39 · 13 / 12 | 0.56 · 0.73 · 0.74 · 0.55 |

Tail contacts were 0.87 to 1.00 everywhere (not discriminating). Full: `out-designed.txt`, `out-random.txt`.

## Against the predictions

- **L 2 designed: micelles**: held.
- **L 3 and 4 designed: bilayer strips or vesicles in at least 2 of 4 seeds; alignment above L 2's**: alignment rose (0.47 → 0.62 to 0.69), but **no bilayers or vesicles**: fans.
- **Random tables: bilayers or vesicles at most 1 of 4 per length**: held (one bilayer-like bundled network, random L 4 seed 4; no vesicles).
- **Settles in at least 20 of 24**: **failed narrowly** (18 of 24; the designed L 2 worlds hit the cap, still slowly rearranging their micelles).

## What the pictures show

`sheet-designed.png`, `sheet-random.png` (rows: length 2, 3, 4; columns: seeds); `large-designed-L4-s2.png` (fans), `large-designed-L3-s1.png`, `large-random-L3-s1.png` (a net of star hubs),
`large-random-L4-s1.png`.

## What it means

Length alone doesn't make a membrane here. Real membranes form because water drives the tails together and holds the heads at a flat face: the membrane is made by the medium as much as by
the molecule. Our sticks float in empty space, so the only thing shaping them is their attraction to each other, which makes knots (micelles, fans) or, with the right table, nets of
bundles. The bundled net (random L 4 seed 4) shows sticks can lie side by side in layers; what is missing for a closed compartment is a medium that rewards a flat, continuous face.
