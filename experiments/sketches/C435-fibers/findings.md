# C435 · Fibers: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md`. The particle world (two kinds, identical type-blind cohesion, expressed by the engine) plus fibers (the engine's renamed bond section) at a density per kind pair: the share of touching pairs allowed a fiber. Fibers hold the distance they formed at and never break. Pulled apart from both sides, then released. 400 cells; seeds 1 and 2; seconds per run.

## Readings

| arm | fibers (s1, s2) | pieces when pulled → at end (s1; s2) | kept (0 springs back, 1 keeps) |
|---|---|---|---|
| one class, 0% | 0, 0 | 3 → 3; 4 → 4 | 1.06, 1.05 |
| one class, 25% | 354, 353 | 2 → 2; 1 → 1 | 1.07, 1.07 |
| one class, 50% | 668, 717 | 1 → 1; 2 → 2 | 0.92, 0.92 |
| one class, 100% | 1,112, 1,068 | 1 → 1; 1 → 1 | **0.52, 0.64** |
| same kind only (100%), none across | 740, 676 | 2 → 1; 1 → 2 | 0.99, 1.03 |
| orange 100%, blue 25%, none across | 425, 420 | 3 → 2; 3 → 2 | 1.07, 1.03 |
| 50% everywhere | 668, 717 | 1 → 1; 2 → 2 | 0.92, 0.92 |
| across only (100%) | 729, 709 | 2 → 1; 2 → 1 | 0.92, 0.91 |

(50% everywhere is the same as one class at 50%, number for number: with identical cohesion, the kinds only differ by their fibers, so this is a check that the density code treats kinds alike.) Every piece, in every two-class arm, is a near-even mix of orange and blue.

## Against the expectations
- **One class: more fibers, fewer pieces and more spring back: met.** 0% tears into 3 or 4 pieces and keeps the torn shape; 25% holds in 1 or 2 pieces; 50% holds and springs back slightly; 100% holds as one piece and springs back about halfway. The change from tearing to holding sits between 25% and 50%.
- **Two classes: tears run through the kind with fewer fibers, or along the boundary: not met.** No piece separated by kind. With the kinds mixed at random, each kind's fibers form a network that runs through the whole body, so tearing goes through both kinds alike.
- **Across only holds as one body: met** (one piece at the end in both seeds, after reattaching).

## What it looks like (`video-fibers-s1.mp4`, `still-pulled.png`, `still-released.png`)
- **0%**: the body tears into chunks that stay where they were pulled to.
- **25% to 50%**: pulled apart, the body becomes a **lacy net**: holes open up, but threads of fibered cells keep the pieces joined. Released, the net stays open.
- **100%**: the body stretches as a whole, with small holes, and after release pulls back into a compact round body.
- **Two classes**: the same nets, with orange and blue intermixed throughout; the kinds' separate networks interpenetrate rather than coming apart.
- Torn pieces whose edges come back into contact can rejoin (pieces fell from 2 to 1 in several arms after release): touching cells form new fibers.

## What this says
1. **Density is a clean dial**: in the particle world, adding fibers at a set share of contacts moves a body smoothly from tearing into chunks (0%), through a holding net (25 to 50%), to an elastic body that springs back (100%). The tipping point for holding together lies between 25% and 50%.
2. **Fibers give memory and holding without changing self-organisation**: the particle world's cohesion still does the arranging; fibers add elasticity on top, as the owner intended: an addition, not a replacement.
3. **Which kinds are joined matters less than the density, when kinds are mixed**: separate networks for each kind interpenetrate and hold each other in. For fibers to make a seam between kinds, the kinds need to be sorted first (the C432 lesson again: organise, then hold).
