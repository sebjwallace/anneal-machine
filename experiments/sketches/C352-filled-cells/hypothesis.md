# C352 · Filled cells: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-87, B-72 (a cell-like body). **Where it sits: objective** (the owner's aim of a cell-like body: a wall around a core).

## Question

C351: a kind that senses its own kind to one side closes into rings, every ring turning the same way, and in a settled ring the sensing side points at the ring's centre. Can a second kind be held **inside**
the rings, giving filled cells: a wall of one kind around a core of another?

## Design

Two kinds, plain particles, personal space (−5 inside 0.035), all pairs, energy-derived forces and overdamped turning (C351's code), N 400, cap 3,000, seeds 1 to 4. Relationships:

- **wall–wall** (kind 0): +1 from 0.035 to 0.1, one-sided sensing at 90° (C351's rings);
- **core–core** (kind 1): +1 from 0.035 to 0.1, no angle (clumps);
- **wall–core**: +c from 0.035 to 0.1; the wall senses the core at angle ψ (one-sided); the core senses nothing.

New rule for combining two sides (declared now): a pair's angle factor is the average over the sides that sense it; a side without an angle gene does not count; if neither senses, the factor is 1. So wall–wall
is C351's average, and wall–core is decided by the wall alone (the core is pulled only where the wall senses it).

Arms: **inside** (ψ 90°, the side that faces the ring's centre; c 0.5; wall : core 3 : 1), **weak** (as inside, c 0.2), **all round** (no angle on wall–core; c 0.5), **outside** (ψ 270°; c 0.5), **more core**
(as inside, wall : core 1 : 1). 5 arms × 4 seeds = 20 runs.

## Arithmetic

- C351's rings held 5 to 6 particles at spacing about 0.03: radius about 0.03, room for one core particle; nested rings held more. A ring of n around a core needs radius above 0.035 (personal space): n about
  7 or more. So a core should **enlarge** its ring: core size sets ring size.
- 300 walls and 100 cores: about 30 to 40 rings if each holds 1 to 3 cores. 1 : 1 gives more core than rings can hold: leftover core clumps outside.
- All round: the core is pulled by wall particles from every side, so it can sit inside or coat a ring's outside; outside: the core coats the outside of rings.

## Readings

- **Rings**: wall-kind single-link clusters at 0.05 of at least 4 with roundness (as C351) at least 0.8.
- **Filled**: a ring with at least one core particle within 0.8 × its mean wall radius of its centre (circular-mean centre).
- Per run: rings; share of rings filled; mean core per filled ring; **share of all core particles inside rings**; mean wall radius of filled against empty rings. Settling; energy; pictures with fronts.

## Predictions

- Inside: at least 50 % of rings filled and at least 40 % of core particles inside rings, in at least 3 of 4 seeds.
- All round: a lower share of core inside rings than the inside arm, seed by seed, in at least 3 of 4 seeds.
- Outside: under 10 % of rings filled in every seed.
- More core: share of core inside rings under 40 % (leftover clumps) in at least 3 of 4.
- Filled rings are larger than empty ones (mean wall radius) in every seed of the inside arm that has both.
- Energy falls in every run.
