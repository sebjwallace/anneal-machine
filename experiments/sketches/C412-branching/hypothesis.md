# C412 · Branching: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-120 (towards patterns seen in nature). **Where it sits: exploratory.**

## Question

C411: growth at a smooth front gives round bodies; nothing amplifies bumps. In nature, branching (bacterial colonies, coral, snowflakes, lungs) comes from growth driven by something tips get more of. Here: birth fed by a **nutrient** that seeps in from far away and is eaten by cells. Do colonies branch when nutrient is scarce and stay round when it is plentiful (as bacterial colonies do)?

## Design (a new minimal model; no pulses)

- **Cells**: C411's type-blind physics (push below 1, mild attraction from 1 to 2), one type. Start: 19 cells in a small packed disc at the centre.
- **Nutrient**: a field on a square grid (one square per cell size) over a disc of radius 70, held at level **n₀** at its rim, spreading by diffusion (rate 1 per step); initially n₀ everywhere.
- **Eating and birth**: each cell eats from its square up to 0.05 per step (less if less is there); when it has eaten 1, it divides if it has room (fewer than 5 touching neighbours), the daughter placed half a cell away towards the most nutrient among the eight surrounding squares (with a little randomness); otherwise it keeps its store.
- **Arms**: n₀ = **1.0** (plentiful), **0.2**, **0.05** (scarce); seeds 1 and 2; until 1,500 cells or 30,000 steps.

## Readings
- **Compactness**: cells × the area each takes (0.866 × mean nearest spacing²) over the area of the disc reaching the furthest cell; about 0.8 to 0.9 for a round colony, low for branches.
- Growth time; pictures (cells coloured by birth order) and a video.

## Predictions
- **n₀ = 1.0**: round and compact (compactness at least 0.6).
- **n₀ = 0.05**: branched (compactness under 0.35), with fingers by eye.
- **n₀ = 0.2**: in between.

## Part 2 (written after Part 1, before running Part 2)

Part 1 grew an artefact: the daughter was placed towards the best of the **eight** surrounding grid squares, so growth followed the grid's four diagonals: every colony became an X (scarce nutrient) or a square (plentiful). The shapes are the grid's, not the biology's. One fix: the daughter goes in the direction of the **nutrient gradient** (central differences on the grid, so any angle), turned by a random angle of up to ±0.3 radians (random direction if the gradient is zero). Same arms and predictions.
