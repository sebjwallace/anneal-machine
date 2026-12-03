# C349 · Random genomes: findings

Run: eight processes of four worlds each, `WORLDS=… TAG=b… node run.js` (about 4 minutes; deterministic; states to `/tmp/c349-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlogs B-86, B-87. **Where it sits: exploratory** (a survey). Large pictures chosen after the sheet.

## In short

**The variety is large; my class reading missed nearly all of it.** Down the 32 worlds of `sheet.png`, unselected and untuned, appear: **spirals and vortices** (world 14's green coils, world 18's blue pinwheels,
world 10's swirls), **concentric layered bodies** (world 6: a green core inside a red ring, others ringed by a second kind), **banded capsules** (world 1: short rods of red and blue stripes),
**starbursts** (world 2: yellow particles pointing outward from a centre), **wavy chains and arcs** (worlds 19, 25), **woven and twisted bodies** (worlds 15, 22), **rosettes with radial headings** (world 20), and
textured gases (worlds 26, 30, 32). Half the worlds (16) showed strong heading order. Many worlds mix several of these at once: a few structured bodies in a sea of loose particles.

**One mechanism stands out, new to the tangent: handedness.** The spirals come from one-sided (polar, B-87) facing at an angle near the side: world 14's spiral kind has own-kind facing one-sided at 99°, world 18's
at 249°. A particle that senses its own kind mostly to one side, not both, places each neighbour a little round from the last: the chain curls, and closes into a ring or a spiral, all turning the same way. Two-lobed
angles (C347, C348) cannot do this; one-sided angles at oblique values can.

## Numbers

Classes from the declared reading: spread 28 of 32 (16 tagged ordered), bodies 4 (worlds 15, 22, 27, 29), one body 0, gas 0. Energy fell from step 300 to the end in 31 of 32 (world 15 settled by step 362, before
the second reading). 9 of 32 settled. Per world, with its full genome: `out-b*.txt`, `results-b*.json`.

## Against the predictions

- **At least 3 of 4 classes, none above 60 %**: failed by the reading (spread 88 %). The reading is the failure, not the worlds: the empty share (5 × 5) is near 0 whenever loose particles scatter across the
  world, which most genomes leave, so structured bodies in a sparse sea count as "spread". By eye there are at least six distinct kinds of form.
- **Structure in 25 % to 75 % of worlds**: failed by the reading (12.5 %); by eye most worlds hold structured bodies.
- **Ordered tag in at least 4 worlds**: held (16).
- **Energy falls in at least 30 of 32**: held (31; the other settled before it could be compared).

## What it means

Random genomes express a wide range of forms, including ones no hand-picked setting gave: spirals, rings with cores, banded capsules, starbursts. Polar (one-sided) orientation at oblique angles adds handedness,
which is how spirals arise. Loose particles are common: many genomes use only some of their particles in structure. A better survey reading would count structured particles (in bodies) against loose ones,
and describe each body by its shape and heading pattern rather than the whole world by its empty space.
