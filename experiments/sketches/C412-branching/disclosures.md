# C412 · Disclosures

## Crutches carried in
C411's type-blind physics (push below 1, attraction 1 to 2, peak 0.05), room for birth. **New**: a nutrient field on a square grid over a disc of radius 70 (rim held at n₀, diffusion 5 sub-steps of 0.2 per step), eating up to 0.05 per step, birth after eating 1. No pulses in this experiment.

## Fixes (one, Part 2)
- Daughter direction from the nutrient gradient (central differences, any angle, ±0.3 radians noise) instead of the best of 8 grid neighbours, after Part 1 grew the grid's diagonals. Written into the hypothesis before Part 2 ran.

## Places the code could be wrong
- The nutrient grid is square, and gradients use the four axis neighbours, so some four-fold bias remains (seen by eye).
- Compactness uses the mean nearest spacing for the area per cell and the furthest cell for the colony's size; it is low for both thin branches and a few long arms.
- Two seeds per level.

## Fit with the main line (genome → expression engine → phenotype)
Added 4 December 2026 at the owner's request.
- **Not on the main line.** A new minimal model with its own physics and an environmental nutrient field on a grid; the engine has no environment fields or birth. Treat as a toy: the mechanism (growth fed by something tips get more of) would need an environment layer and birth in the engine to fit.
