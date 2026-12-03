# C321 · Drifting pulls (the particle tangent, continued): design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-70 (the particle tangent). **Where it sits: a tangent.**

## What the owner remembered

In his particle world of a year ago, the table of attraction and repulsion between kinds wasn't fixed: noise was added to the weights so they gradually wandered
between −1 and 1. Relationships between kinds shifted over time, which added dynamics. He wants to see it, for ideas: of everything so far, particle life has been the
most playful and given the most interesting structures.

## The model

C319's particles unchanged (particle-life force, range 0.1, friction half-life 0.04, dt 0.02, wrapped box, no noise on motion), 6 kinds, **1,000 particles** (C319: 1,500;
fewer to afford longer runs), **5,000 steps**.

**Drift**: every step, every entry of the table takes a random step of size σ (normal, mean 0), reflected at ±1. Two kinds of table:
- **mutual, kept mutual**: the table starts symmetric and each pair's two entries receive the *same* step, so it stays symmetric (at every moment there is a shared energy, but
  the energy itself keeps changing).
- **lopsided**: every entry drifts independently.

Mapped: σ 0 (C319's static case), 0.008, 0.024, 0.064 per step. Seeds 1 and 2. 16 runs.

## Arithmetic

- A random walk with step σ spreads by σ√t. Over 500 steps (about the time a structure takes to form here): σ 0.008 → 0.18; 0.024 → 0.54; 0.064 → 1.4 (the table is
  shuffled within a structure's lifetime). So 0.008 is slow (structures form, then shift), 0.024 medium (they reshape while forming), 0.064 fast (no table lasts long
  enough to build on).
- Particles cross the force range in about 70 steps (C319), so the fastest drift changes the table by about 0.5 every 70 steps: faster than particles can respond. I expect
  the fast arm to blur towards the **average** table, which for random entries is near zero: a weakly structured gas.
- Runs: 1,000 particles × 5,000 steps; C319's heaviest runs did 1,500 × 3,000 in about a minute; these should take about a minute each.

## Readings

1. **Mean speed** over time; late (steps 2,500 to 5,000) against peak. Static mutual tables settle (C319); does drift keep them moving?
2. **Structure** every 250 steps: share of particles in clusters (linked under 0.04, at least 10), number of clusters, largest cluster.
3. **Variety**: each 250-step window's signature (share clustered, log number of clusters, log largest cluster, log mean speed), standardised across all runs; variety = mean
   distance between the signatures of the late windows (steps 2,500 to 5,000) of one run. Static worlds that settle should repeat themselves (low variety); does drift make
   a world keep passing through different states?
4. Films (seed 1, every arm) and the live page, with a drift slider.

## Predictions

- **Mutual, kept mutual**: with any drift, no longer settles (late speed above 5% of peak, against C319's under 1.1%); structures form, dissolve and re-form as the shared
  energy shifts. Variety rises with σ up to 0.024.
- **Lopsided**: moving already; drift adds variety (variety at 0.008 and 0.024 above static).
- **Fast drift (0.064)**: structure falls in both (share clustered below the static arm's), the blur towards the average table.
- So a sweet spot in drift rate: slow enough for structures to form, fast enough to keep them changing: the most variety at 0.008 or 0.024, not at the extremes.

## Loops

Fixed step counts.
