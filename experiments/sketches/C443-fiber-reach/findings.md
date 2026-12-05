# C443 · Fiber reach: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md` (Part 1, and Part 2 added before its runs). Fibers laid out at the start, 6 per cell (never more, from Part 2), a share (spread) reaching beyond the nearest cells up to a maximum (reach); no further fibers form. One run each.

## Part 1 (flawed: cells could exceed 6 fibers)
Logs in `part1/`. Spread raised the total number of fibers (ring: 1,254, 1,902, 2,255 for spread 0, 3/6, 5/6), so the comparison mixed placement with number. Totals for the strips: 116° (as before), 148° (spread 0), 103°, 73°, 64° (1, 3, 5 of 6 to 3 cells), 88°, 40°, 19° (to 7 cells).

## Part 2 (the one fix: no cell above 6 fibers)

**Curling strip** (orange contracting over blue expanding, push ×8): total turn

| fibers | reach up to 3 cells | reach up to 7 cells |
|---|---|---|
| as before (forming on contact) | 116° | |
| all 6 to nearest, fixed | 115° | |
| 1 of 6 reaching further | 97° | 112° |
| 3 of 6 | 45° | 33° |
| 5 of 6 | 26° | 18° |

**Swelling core in a ring** (push ×4; fibers in total 1,163, 1,128, 1,128: now nearly equal):

| fibers | core spread | ring fibers' length (1 = unstretched) | mixing at the boundary |
|---|---|---|---|
| all 6 to nearest | 0.249 | 1.071 | 0.117 |
| 3 of 6 reach up to 7 cells | 0.206 | 1.035 | 0.179 |
| 5 of 6 | 0.196 | 1.019 | 0.183 |

## What it looks like (`video-fiber-reach-strip.mp4`, `video-fiber-reach-ring.mp4`, `still-strip-end.png`, `still-ring-end.png`; long fibers drawn purple)
- **Reaching fibers stiffen the material.** The more of a cell's fibers reach out, the less the strip curls, down to a nearly flat bar at 5 of 6; the swelling core swells less and the ring round it stretches less. Same number of fibers, very different stiffness.
- **The bend spreads out.** With few reaching fibers (1 of 6 to 3 cells, 3 of 6 to 3 cells) the strip no longer curls only at its ends into hooks: it bends in a gentle wave along its whole length, with dips in the middle. Long fibers carry the stress along the strip.
- **The swelling layer loses its order.** With reaching fibers, the blue layer's neat lattice becomes an irregular, matted tangle: each cell is held by far partners as well as near ones, so it can't settle into an even spacing.
- **Layers knit across their boundary.** In the ring, reaching fibers tie orange and blue cells across the boundary, which becomes ragged and mixed (0.12 → 0.18).

## Against the expectations
- **Reaching fibers make the tissue stiffer (less curl, less swelling, less stretch): met**, strongly (115° → 18°; core 0.25 → 0.20; ring stretch 7% → 2%), with the number of fibers held equal.
- **The bend becomes more even along the strip: met** at low spread (a wave along the strip rather than end hooks); at high spread there is too little bend to tell.
- An exception: 1 of 6 reaching to 7 cells bent almost as much as all-nearest (112° against 115°).

## What this says
1. **Where fibers go matters as much as how many there are.** With the count fixed, spreading fibers further turns a soft, curlable tissue into a stiff one: reach and spread are a stiffness dial.
2. **Long fibers carry stress along the tissue**, so bending is shared along its length instead of gathering at free ends: the first even bending in this line of work.
3. Long fibers also **knit layers together** and **disorder** a swelling layer: the price of stiffness is less tidy organisation, and layers bleed into each other at their boundary.
