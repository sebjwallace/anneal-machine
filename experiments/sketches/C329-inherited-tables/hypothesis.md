# C329 · Inherited tables: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-75, after C327. **Where it sits: exploratory.**

## Question

The owner's distributed search, inside the simulation: if each particle carries its own table (its genotype), children inherit their parent's with a small change, and burnout does the
selecting, does the population evolve towards tables that make lasting bodies? What do the surviving tables look like, and what bodies do they make?

## Design

- C327's model (heat as strain, H 3, cool 0.3, gentle births, random child kinds, open plane), with **each particle carrying its own 4 × 4 table**. A pair's pull is the average of the
  two particles' tables' entries for each other (i's entry for j's kind, j's entry for i's kind), applied equally and oppositely: pairs stay balanced.
- **Start**: 60 particles, each with its own random symmetric table (entries −1 to 1 plus bias 0.15).
- **Inheritance**: a child's table is its parent's with every entry nudged by a small random amount (normal, size 0.05), kept symmetric, clipped to ±1.
- **6,000 steps** (about 20 generations at the fastest spawning rate), cap 1,500, seeds 1 to 4. Control: the same, without mutation (children copy exactly).

## Arithmetic

- With 60 distinct tables at the start and burnout removing misfits, lineages whose tables let their members settle (and so spawn) multiply; those whose members stay strained die out. A
  lineage spawning every 300 steps doubles in 300 steps; one losing members dies out in a few hundred. So within 2,000 to 3,000 steps a few lineages should dominate.
- Mutation 0.05 per generation over 20 generations: a random walk of about 0.22 per entry: enough to drift, not enough to scramble.

## Readings

1. Population over time; births, deaths.
2. **Diversity**: the mean difference between living particles' tables (average absolute difference per entry over random pairs), over time.
3. **Lineages**: how many of the 60 founders still have descendants, over time.
4. **What was selected**: the living tables' mean self-pull and mean cross-pull at the end against the founders'.
5. Pictures over time and the final body.

## Predictions

- Diversity falls by at least half within 3,000 steps (a few lineages take over).
- Founders with descendants at the end: under 10 of 60 in every seed.
- The selected tables differ from the founders in a consistent direction across seeds (for example lower self-pull).
- The population levels off below the cap in at least 2 of 4 seeds (selection finds bodies that limit themselves), more often than C327's 2 of 6 random tables at bias 0.15.
- Without mutation: diversity still falls (selection among founders) but levels off rather than continuing to change.
