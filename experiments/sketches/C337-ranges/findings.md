# C337 · Ranges: findings

Run: `ARM=one`, `ARM=pairs`, `ARM=reference node run.js` (70 to 95 seconds each; deterministic; states to `/tmp/c337-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlog B-78. **Where it sits: exploratory.** Nothing changed after the run; the large pictures were chosen after the sheet.

## In short

**Range is a real second dimension of a relationship, and it sets spacing.** The reference case (each kind pulls its own kind strongly at short range, pushes other kinds weakly at long range) did exactly what
the physics predicts: every kind gathered into compact single-kind dots of about 45 particles, and the dots arranged themselves into a near-perfect lattice, each about 0.21 from its nearest neighbour (spacing
varying by only 5% to 11%). With random ranges per pair, the effect was mixed: in two seeds the worlds looked clearly different from the one-range control (a kind with a long-range push spread into small,
evenly spaced dots while other kinds built layered bodies; or a few large ringed bodies, including target-like concentric rings), in the other two much like it; by the numbers, spacing was not more even than
the control's overall.

## Numbers (seeds 1 · 2 · 3 · 4)

| arm | clusters | single-kind share | mean size (size variation) | nearest spacing (spacing variation) | settled |
|---|---|---|---|---|---|
| one range | 39 · 31 · 22 · 18 | 0.00 · 0.52 · 0.23 · 0.00 | 24 · 31 · 43 · 55 (0.55 · 0.95 · 0.87 · 0.46) | 0.12 · 0.14 · 0.14 · 0.20 (0.15 · 0.18 · 0.31 · 0.12) | 4 of 4 |
| ranges per pair | 28 · 35 · 24 · 12 | 0.29 · 0.37 · 0.63 · 0.00 | 33 · 28 · 37 · 83 (1.17 · 0.56 · 1.31 · 0.35) | 0.12 · 0.14 · 0.15 · 0.21 (0.30 · 0.11 · 0.14 · 0.32) | 3 of 4 |
| short together, long apart | 20 · 23 · 21 · 24 | **1.00 ×4** | 50 · 44 · 48 · 42 (0.39 · 0.59 · 0.37 · 0.43) | **0.22 · 0.21 · 0.21 · 0.21 (0.09 · 0.07 · 0.11 · 0.05)** | 3 of 4 |

Clusters: linked under 0.045, at least 5 particles. Full: `out-one.txt`, `out-pairs.txt`, `out-reference.txt`.

## Against the predictions

- **Reference: a mosaic of even, evenly spaced single-kind clusters (size variation under 0.5, spacing variation under 0.3) in 3 of 4 seeds**: held (size 3 of 4; spacing 4 of 4).
- **Ranges per pair visibly different from one range in every seed**: **partly**: clearly in seeds 3 and 4, slightly in 1 and 2 (by eye).
- **Ranges per pair: more even spacing than one range in 3 of 4**: **failed** (2 of 4).
- **Settles in at least 9 of 12**: held (10).

## What the pictures show

`sheet.png` (rows: one range; ranges per pair; short together, long apart; columns seeds); `large-reference-s1.png` (the lattice of dots), `large-pairs-s3.png` (yellow's long push spreading it into small spaced dots
round layered bodies), `large-pairs-s1.png`.

## What it means

Strength decides who sticks to whom; range decides how far apart things stay. The reference arm shows that with the right ranges a world makes a regular pattern of repeated, evenly spaced units, which none of
the strength-only tables did: the spacing the bodies in earlier experiments lacked. Random ranges only sometimes find it, as random strengths only sometimes found bodies (C328): range is another part of the
genotype, and the interesting combinations have to be found.
