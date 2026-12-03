# C351 · Polar facing: findings

Run: four arms in parallel, `OWN=… OWNL=… TAG=… node run.js` (about 3 minutes; deterministic; states to `/tmp/c351-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlog B-87. **Where it sits: exploratory.** Large pictures chosen after the sheet; the near-perfect numbers were checked against the pictures before being trusted.

## In short

**One-sided sensing gives clean geometric forms, set by where a particle senses.** With own kind sensed only **in front**, each kind gathered into small stars of particles all pointing at a shared centre
(inwardness 1.00 in every seed). Sensed only **behind**: the reverse, starbursts pointing out (−1.00). Sensed only **to the side**: each kind closed into **rings**, pentagons and hexagons of particles with
headings running round the ring, some nested two deep, and **every ring in every world turning the same way** (roundness +1.00 in all four seeds; `large-polar-side-s2.png`). The rings sit packed together as
rosettes of rings of different kinds, like a tissue of cells, several bodies per world. The two-lobed comparison made C347's filaments and bundles. All runs with one-sided sensing settled (1,122 to 2,154 steps),
where two-lobed facing never did.

The rings are the clearest closed form in the tangent so far: a boundary of one kind enclosing space, the shape C331 to C333 looked for as membranes and vesicles, here from a single relationship gene.

## Numbers (seeds 1 · 2 · 3 · 4)

| arm | clumps | inwardness | roundness | bodies | empty share | settled |
|---|---|---|---|---|---|---|
| two-lobed ends (C347) | 21 · 17 · 17 · 21 | 0.07 · −0.07 · −0.04 · 0.04 | −0.00 · −0.03 · −0.01 · −0.03 | 4 · 3 · 3 · 4 | 0.36 · 0.48 · 0.60 · 0.44 | 0 of 4 |
| polar front (0°) | 29 · 27 · 23 · 30 | 1.00 (all) | 0.00 | 4 · 3 · 3 · 4 | 0.28 · 0.52 · 0.40 · 0.32 | 4 of 4 |
| polar side (90°) | 31 · 25 · 30 · 29 | 0.00 | **1.00 (all)** | 4 · 3 · 3 · 4 | 0.36 · 0.40 · 0.44 · 0.24 | 4 of 4 |
| polar behind (180°) | 24 · 24 · 26 · 26 | −1.00 (all) | 0.00 | 4 · 3 · 3 · 4 | 0.48 · 0.44 · 0.48 · 0.36 | 4 of 4 |

Energy fell from step 300 to the end in all 16 runs. Full: `out-*.txt`.

## Against the predictions

- **Polar front: inwardness at least 0.5; behind: at most −0.5**: held (1.00; −1.00).
- **Polar side: |roundness| at least 0.4 with one sign in all four seeds**: held (+1.00 in all four).
- **Two-lobed ends: |inwardness| and |roundness| under 0.2**: held.
- **Energy falls**: held.

## What it means

Where a particle senses decides the geometry of what its kind builds: front makes centres, behind makes bursts, side makes rings, and the rings carry a handedness from the rule. One-sided sensing also settles
cleanly, unlike two-lobed facing. Rings of one kind packed among rings of others are the first cell-like units in the tangent: enclosed, bounded, repeated, with neighbours. Natural next questions: what is
inside a ring (can another kind be held there, as in the double rings), and what happens when each kind senses at its own angle (rings of one kind, stars of another), or with C346's cross pull also one-sided.
