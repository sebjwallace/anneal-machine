# C352 · Filled cells: findings

Run: five arms in parallel, `PSI=… C=… RATIO=… TAG=… node run.js` (about 1 minute; deterministic; states to `/tmp/c352-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlogs B-87, B-72. **Where it sits: objective** (a cell-like body). Large pictures chosen after the sheet.

## In short

**Filled cells, from three genes.** When the wall kind senses its own kind to the side (C351's rings) and senses the core kind on the side that faces the ring's centre, the world fills with cells: a wall of
one kind, usually two rings deep, around a core of the other, evenly spread, 15 to 19 per world (`large-inside-s1.png`). 82 to 100 % of rings held a core and 63 to 70 % of all core particles ended up inside
a wall. The angle is what does it: with the same pull but no angle (all round), cores mostly stuck to the outside (13 to 23 % inside); sensing outward put every core outside, gluing rings together in pairs and
clumps (0 %; `large-outside-s1.png`). A weaker pull (0.2) left nearly every ring empty: holding a core needs the wall's pull to beat the core's own clumping. With as much core as wall, the walls did not leave the
extra outside as I predicted: they **grew to fit** (6.5 to 8.3 core per cell against 3.5 to 4.9, radius 0.033 to 0.035 against 0.030 to 0.032), every ring filled. Cells settled in 400 to 700 steps.

## Numbers (seeds 1 · 2 · 3 · 4)

| arm | rings | filled | core per filled ring | core inside rings | radius filled / empty | settled |
|---|---|---|---|---|---|---|
| inside (90°, 0.5, 3 : 1) | 19 · 17 · 17 · 18 | 84 · 82 · 94 · 100 % | 4.1 · 4.9 · 4.4 · 3.5 | 66 · 68 · 70 · 63 % | 0.031 / 0.026 (seed 1) | 4 of 4 (408 to 566) |
| weak (0.2) | 19 · 19 · 17 · 15 | 5 · 11 · 6 · 7 % | 1.0 | 1 · 2 · 1 · 1 % | similar | 4 of 4 |
| all round (no angle) | 17 · 16 · 16 · 15 | 76 · 44 · 69 · 60 % | 1.3 · 1.9 · 2.1 · 1.6 | 17 · 13 · 23 · 14 % | 0.027 / 0.025 | 4 of 4 |
| outside (270°) | 15 · 11 · 12 · 14 | 0 % | — | 0 % | — | 4 of 4 |
| more core (1 : 1) | 15 · 17 · 15 · 15 | 100 % | 8.3 · 6.5 · 7.9 · 6.8 | 63 · 56 · 59 · 51 % | 0.035 · 0.033 · 0.035 · 0.033 | 4 of 4 |

Full: `out-*.txt`.

## Against the predictions

- **Inside: at least 50 % filled and 40 % of core inside, in 3 of 4 seeds**: held in all four.
- **All round: less core inside than the inside arm, seed by seed**: held (4 of 4).
- **Outside: under 10 % filled**: held (0 %).
- **More core: under 40 % of core inside**: **failed** (51 to 63 %): walls enlarged to hold more core instead of leaving it outside.
- **Filled rings larger than empty ones**: held in all three seeds that had both (seed 4 had no empty ring).
- **Energy falls in every run**: no run rose; in 6 runs the world settled by step 300 to 400, so the two readings coincide.

## What it means

A cell-like unit (bounded wall, held core, repeated across the world) comes from three relationship genes: the wall's own-kind side-sensing, the core's own-kind clumping, and the wall's sensing of the core
towards its inside. The angle on the wall–core relationship decides inside against outside, and the core's size sets the wall's size. This is the body plan the owner described for phase one (B-72), reached by
writing the genome rather than by building it. Open: a third level (cells gathering into tissues, by a weak long cross pull as in C346), cells with two compartments, and whether a search over genomes finds cells
without being told the three genes.
