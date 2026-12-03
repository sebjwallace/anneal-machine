# C337 · Ranges: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-78, the owner's idea. **Where it sits: exploratory.**

## The idea

So far every pair of kinds has shared one range (0.1); only the strength and sign of the pull differed. The owner: a relationship between kinds is not just strength but also **range**: some pulls or pushes act
only up close, others reach far. Single particles first; shape assemblies later if something interesting appears.

## The model

C319's particles (friction half-life 0.04, dt 0.02, force scale 10, wrapped box, no noise), **1,000 particles, 4 kinds**, mutual tables. Each pair of kinds has a strength a (−1 to 1) and a **range R**. The
force: inside 0.03, a universal push (as before, the same for every pair: particles keep their size); from 0.03 to R, a triangular pull (a > 0) or push (a < 0) peaking halfway, zero at R. Forces scaled as
C319 (× 0.1, so a pair's strength means the same at any range).

**Arms** (decided now), seeds 1 to 4:
1. **One range**: every R 0.1; strengths random (C319's mutual world): the control.
2. **Ranges per pair**: the same strengths; each pair's R drawn from 0.05 to 0.2 (symmetric).
3. **Short together, long apart** (a reference built on purpose): each kind pulls its own kind strongly at short range (a +1, R 0.06) and pushes other kinds weakly at long range (a −0.5, R 0.2).
12 runs, cap 3,000 steps.

## Arithmetic

- Arm 3's logic is the physics of short-range attraction with long-range repulsion: a cluster of one kind gathers by its short pull, while every other kind's cluster keeps its distance by the long push, so
  clusters stay separate, of limited size, and spaced about 0.2 apart: a mosaic. In a 1 × 1 box, roughly 25 such sites; 1,000 particles gives about 40 per cluster.
- Arm 2: long-range pairs act like a mean field (many neighbours, weak each); short-range pairs act only on contact. I expect structure at two scales: tight contacts set by the short-range pairs, the spacing
  of bodies set by the long-range ones.
- Cost: range up to 0.2 means about 125 neighbours per particle; 3,000 steps in 10 to 30 seconds a run.

## Readings

1. Steps to settle.
2. Clusters (linked under 0.045, at least 5): count, sizes, and how even their sizes are (coefficient of variation).
3. **Spacing**: distance from each cluster's centre to its nearest neighbouring cluster; how even (coefficient of variation).
4. Pictures.

## Predictions

- Arm 3: a mosaic of separate one-kind clusters, even in size (variation under 0.5) and evenly spaced (spacing variation under 0.3) in at least 3 of 4 seeds.
- Arm 2 differs visibly from arm 1 in every seed (by eye), with more even spacing than arm 1 in at least 3 of 4.
- All arms settle in at least 9 of 12 runs.
