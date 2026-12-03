# C364 · Lateral inhibition: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-81 (state), B-89. **Where it sits: exploratory.**

## Question

Back to basics: plain particles and the genome, plus one new ingredient, an **internal state**. In biology, neighbouring cells that start equal become different by **lateral inhibition** (Notch–Delta): a cell
leaning towards a fate tells its neighbours "not you", and a regular scatter of distinct cells emerges with no signal from above. Does it work in our world, and does it make new structure when the state also
decides which relationships a particle expresses?

## Design

**State rule** (Collier and others' Notch–Delta model, one variable): each particle has u from 0 to 1 (how far it is towards fate A). Its inhibition Ī is the weighted mean of its neighbours' u within reach L (weight
falling linearly to zero at L). Each step u moves towards f(Ī) = 1 / (1 + (10 Ī)⁴) at rate 0.05 per step. Start: u = 0.1 plus noise ±0.01 (seeded). A particle "is A" when u > 0.5.
Arithmetic: the uniform state u* ≈ 0.155 is unstable (slope of f there about −3, steeper than −1), so small differences grow.

**Part A, fixed positions**: 400 particles on a 20 × 20 grid (spacing 0.05) jittered by up to ±0.01; states only; reach L = 0.075 (first ring of neighbours), 0.125 (second), 0.2 (third); 1,000 steps; seeds 1 to 4.

**Part B, states and forces**: 400 particles at random positions, personal space (linear −5 inside 0.035), C319's motion, 3,000 steps; state rule with L 0.075, updated every step from current neighbours; a pair's
force blends three relationships by the two states: A–A push −0.5 over 0.035 to 0.15; A–B pull +0.5 over 0.035 to 0.08; B–B pull +0.2 over 0.035 to 0.06 (weights u_i u_j, u_i(1 − u_j) + u_j(1 − u_i), (1 − u_i)(1 − u_j)).
Arms: **coupled** (states evolve as above) and **control** (states fixed from the start: the same number of A as the coupled run ends with, chosen at random). Seeds 1 to 4.

## Readings

- Fraction of A.
- **Regularity of A**: coefficient of variation (CV) of each A's distance to its nearest A; the same for the same number of particles picked at random from the same positions (mean of 20 picks); **regularity ratio** =
  random CV / A's CV (above 1: more regular than chance).
- Mean nearest A–A distance; **A neighbours**: share of A particles with another A within 1.2 × the grid spacing (Part A; 0 for a perfect salt-and-pepper pattern).
- Part B: also clusters (single-link 0.05) and A per cluster; pictures coloured by u.

## Predictions

- Part A: fraction of A between 0.1 and 0.35 at every reach; regularity ratio at least 2 at L 0.075 in every seed; mean A–A distance grows with L; A neighbours under 0.1 at L 0.075.
- Part B: coupled more regular than control (higher regularity ratio) in at least 3 of 4 seeds; by eye, evenly spaced A particles each with B gathered round them (rosettes) in the coupled arm.
