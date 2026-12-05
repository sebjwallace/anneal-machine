# C417 · Segments from pulses: findings

A catalogue gene (one kind, type-blind cohesion 0.25, and a blend section: cells of different state push each other at −0.4) expressed by the engine; the signal layer sets each cell's state from when the waves reach it (first half of the cycle: state 1; second half: state 0). Part 1 in `part1/` (world radius 1.05); Part 2 (world radius 2.0, tissue started in the original disc) in `out-all.txt` and `logs/`. Picture: `sheet.png` (target s1, spiral s1, spiral s2, random s1; orange state 1, blue state 0). Videos (not committed): `video-spiral-s1.mp4`, `video-random-s1.mp4` (first 3,000 steps).

## Readings (Part 2)

| Arm | Grouping (share of neighbours in the same state) | Pieces | Share in state 1 |
|---|---|---|---|
| target (pacemaker, period 30) | 0.90, 0.90 | 1, 1 | 0.35, 0.36 |
| spiral (rotating wave, period 14) | 0.90, 0.90 | 1, 1 | 0.50, 0.48 |
| random (states fixed at random) | 1.00 | **34** (largest 1,596) | 0.50 |

## Predictions
- **target: concentric rings, at least 3 pieces: no.** States form patches (grouping 0.90), many cells left in between (states not settled, greyish), irregular rather than rings; one piece.
- **spiral: spiral bands, at least 2 pieces: partly.** The states form **bands about 5 cells wide, winding through the tissue**: a labyrinth of stripes, in places curving like spiral arms, but not one clean spiral; one piece.
- **random: no coherent groups, at least 20 fragments: no as predicted.** Random fixed states **sort completely** (grouping 1.00): each state gathers and the push between them splits the tissue into 34 pieces, two large (about 1,600 and the rest). Random identities sort; pulse identities do not.

## Why pulse-made groups do not split
A cell's state comes from where it sits in the wave (its timing), so it belongs to the place, not the cell: when cells move to sort, they reach a new timing and change state. The groups keep being remade where they are, so the tissue stays a striped whole instead of separating. Random states belong to the cells, so cells carry them while they move and sort.
