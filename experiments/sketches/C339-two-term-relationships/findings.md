# C339 · Two-term relationships: findings

Run: `O=0`, `O=0.3`, `O=0.6`, `O=1 node run.js` (about 100 seconds each; deterministic; states to `/tmp/c339-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code. Date: 2026-12-03.
Backlog B-78. **Where it sits: exploratory.** Nothing changed after the run.

## In short

**Two terms per pair didn't make shells: the bodies stayed striped.** Giving the outer kind a short-range pull on itself (0.3 to 1) alongside its long-range push left everything else as in C338: about 26 to 32
evenly spaced bodies (spacing variation 0.06 to 0.11), concentrically layered only 0% to 29%. The pictures show the outer kind clumping into a dense blob on one side of each body rather than spreading round it.
The likely cause is **size**: each body has only about 30 particles (about 7 core, 10 middle, 13 outer), too few for layers to go all the way round; at that size a sandwich is the natural arrangement. And the
bodies are that small because the long push that spaces them also limits how large each can grow: **spacing and size trade off**. My hypothesis's arithmetic assumed a shell could form round about 30 particles;
the pictures say it can't with these proportions.

## Numbers (seeds 1 · 2 · 3 · 4)

| outer short pull o | bodies | size variation | spacing (variation) | layered (concentric) |
|---|---|---|---|---|
| 0 (C338's control) | 27 · 30 · 30 · 30 | 0.30 to 0.48 | 0.16 (0.06 to 0.09) | 0.00 · 0.07 · 0.03 · 0.13 |
| 0.3 | 30 · 29 · 28 · 29 | 0.36 to 0.47 | 0.16 (0.06 to 0.11) | 0.13 · 0.14 · 0.04 · 0.17 |
| 0.6 | 32 · 27 · 31 · 32 | 0.26 to 0.38 | 0.16 (0.07 to 0.10) | 0.09 · 0.15 · 0.00 · 0.09 |
| 1 | 29 · 26 · 28 · 28 | 0.35 to 0.39 | 0.16 (0.08 to 0.11) | 0.07 · 0.15 · 0.07 · 0.29 |

All 16 settled. o 0 reproduces C338's s −0.5 exactly (same code path when the outer short term is zero). Full: `out-o*.txt`.

## Against the predictions

- **o 0.6 and 1: at least half the bodies concentric in 3 of 4 seeds**: **failed** (0% to 29%).
- **Spacing variation under 0.15**: held.
- **Layered share rises with o**: barely (means 6%, 12%, 8%, 15%).

## What the pictures show

`sheet.png` (rows o 0, 0.3, 0.6, 1; columns seeds); `large-o0.6-seed1.png`, `large-o1-seed1.png`. Evenly spaced striped bodies (red, blue, yellow bands) and inverted ones (yellow centre, blue round), with the yellow
outer kind in a compact clump; no shells.

## What it means

The second term does what it should for spacing, but concentric layering needs bodies big enough for layers to wrap round, and the long push that spaces bodies keeps them small. A shell probably needs
either fewer, larger bodies (a weaker or shorter-range push, or more particles per core) or something that makes the outside costly for inner kinds, as the solvent did for membranes (C332).
