# C409 · Response tables: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-120. **Where it sits: exploratory.**

## Question

C408: with type-blind physics, when each type moves towards its own type's pulses (every cell relaying), the three types sort completely into a three-lobed clover. In this paradigm the genome is a **response table**: for each type, whether it moves towards (+1), away from (−1) or ignores (0) each type's pulses. What shapes do other tables make?

## Design

C408 Part 2's model (600 cells, three types A, B, C at random, type-blind physics, one channel per type, all cells relay, crawl 0.5 for 10 steps), with a general response table: a cell of type T reached by a wave of type K crawls towards where it came from (+1) or away (−1), or ignores it (0). 4,000 steps, seeds 1 and 2.
- **self**: each type towards its own (C408's clover; the reference).
- **flee**: as self, and B moves away from A's pulses.
- **chase**: A towards its own and towards B's; B towards its own and away from A's; C ignores everything.
- **cycle**: A towards B's, B towards C's, C towards A's; nothing towards its own.
- **cycle + self**: cycle plus each towards its own.
- **random**: 12 tables drawn at random (each entry −1, 0 or +1 equally), one seed each.

## Readings
- **Sorting** (C408's; 0 chance, 1 complete), **clumps** per type, **pieces**.
- **Domain motion**: each type's centre relative to the tissue's centre; the distance it travels over the last 1,000 steps (sampled every 100), summed over types.
- **Separation**: distance between type centres (A–B, B–C, A–C).
- Pictures (end states), videos of chase and cycle.

## Predictions
- **flee**: B's centre ends further from A's than from C's (B pushed to the far side of A).
- **chase**: the domains keep moving: domain motion at least 3 times self's.
- **cycle**: no settled sorting (below 0.5) and domains moving (at least 3 times self's).
- **cycle + self**: sorts (at least 0.5) and keeps moving (at least 3 times self's): a turning clover.
- **random**: at least three visibly different kinds of outcome among the 12 (by eye).
