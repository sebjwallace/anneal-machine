# C354 · Growth: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-72 (phases), revisited. **Where it sits: objective** (the owner's growth idea: global structures settle and fix, then seed the
next generation, which still feels them).

## Question

The owner: long-range founders lay out a global structure; each particle, when its own motion settles, **freezes** and **spawns children**; frozen parents no longer move but children still feel them through their
relationship. Not phases on a clock: growth in response to each particle settling. C322 and C323 tried clocked phases (C323 stopped as too slow). Does settle-freeze-spawn grow layered, global-to-local forms,
with generations overlapping in time?

## Design

Plain particles, no angles, personal space (−5 inside 0.03), C319's motion, wrapped unit box, all pairs (frozen pairs skipped). Three kinds, one per **generation**: founders (g0), children (g1), grandchildren (g2).

- **Start**: 20 founders at random, at rest.
- **Freeze**: a particle freezes when it is at least 60 steps old and its mean speed over its last 30 steps is under 10 % of its own peak speed since birth (each particle against itself, so no calibration).
  Frozen particles never move again and still exert their forces on moving ones.
- **Spawn**: on freezing, a g0 spawns 4 g1 and a g1 spawns 4 g2, each placed 0.035 from the parent at a random angle, at rest. g2 does not spawn. Total at most 20 + 80 + 320 = 420.
- **End**: when nothing moves, or at 4,000 steps.
- **Genes**: per pair of generations, a strength and a band (triangular force, C346). Ranges shrink with generation: a pair's band lies within the younger member's reach (g0 0.3, g1 0.15, g2 0.075).

Genomes:
- **layered** (hand-set, aiming at global to local): g0–g0 push −0.3 over 0.03 to 0.3 (founders spread evenly); g0–g1 pull +0.5 over 0.03 to 0.15 (children stay near parents); g1–g1 push −0.3 over 0.03 to 0.1
  (children spread round their parent); g1–g2 pull +0.5 over 0.03 to 0.075; g2–g2 push −0.3 over 0.03 to 0.06; g0–g2 push −0.3 over 0.03 to 0.075 (grandchildren kept off founders). Others none.
- **clumping** (hand-set): every pair pulls +0.5 over 0.03 to the younger member's reach.
- **shells** (hand-set): g0–g0 push as layered; g0–g1 push −0.5 over 0.03 to 0.06 and pull +0.5 over 0.06 to 0.15 (two terms: children held at a ring distance); g1–g1 push −0.2 over 0.03 to 0.06; g1–g2 the
  same two-term ring at half scale (push to 0.03 to 0.04, pull 0.04 to 0.075); g2–g2 push −0.2 over 0.03 to 0.05.
- **random 1 to 6**: every pair, strength ± log-uniform 0.05 to 1, band start uniform 0.03 to half the reach, end uniform up to the reach (at least 0.02 wide).

One start per genome (seed 1). 9 runs.

## Arithmetic

- Freezing is local, so the first founders to settle spawn first; their children start moving while other founders are still settling: generations should overlap.
- Layered: founders spread to about 0.2 apart (20 in a unit box); children ring their parents at about 0.05 to 0.08; grandchildren ring children closer still: nearest-neighbour spacing should fall with generation.
- Clumping: every newborn sticks to what is there: growth outward from early settlers, branching (as diffusion-limited aggregation).
- Shells: children held at a ring distance from founders, grandchildren at a ring distance from children: rings of rings.

## Readings

Per run: births and freezes per generation; time of first and last freeze per generation (overlap: first g1 freeze before last g0 freeze); nearest-neighbour spacing within each generation at the end; steps;
pictures coloured by generation; a strip of snapshots (steps 100, 300, 700, 1,500 and the end).

## Predictions

- All three generations born (at least 50 % of the possible 420 particles) in at least 7 of 9 runs.
- Overlap (first g1 freeze before last g0 freeze) in at least 6 of 9.
- Layered: spacing falls with generation (g0 > g1 > g2), g0 spacing at least 0.12.
- Each run under 3 minutes.
