# C410 · Birth by pulses: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-120. **Where it sits: exploratory.**

## Question

The owner: bring in cell birth, with a condition for when cells are born. In the pulse paradigm (C408, C409) pulses already move cells; here pulses also **decide birth**: a cell divides once it has been reached by enough pulses of a given type. What happens to the growing tissue: its shape, and the balance between types?

## Design

C409's model (type-blind physics, one pulse channel per type, all cells relay, random starts at 2.5 × 10⁻⁴ per cell per step on its own type's channel; movement table **self**: each type crawls towards its own type's pulses), starting from **60 cells** (20 per type) at random in a small packed disc and growing to a cap of **600**.
- **Birth**: a cell counts the waves of its **trigger type** that reach it; at 6 it divides (a daughter of the same type placed half a cell away in a random direction) and its count resets. No birth once the tissue holds 600 cells. 2,000 steps after the cap is reached (at most 15,000 steps in all).
- **Arms** (seeds 1 and 2):
  - **own**: each type's trigger is its own type's pulses.
  - **cycle**: A triggered by B's pulses, B by C's, C by A's.
  - **random**: each cell divides at random, at a fixed rate chosen so growth takes about as long as in own (no pulse condition).

## Readings
- **Balance**: each type's share of the cells at the end (and over time).
- **Shape**: sorting (C408), clumps, pieces, and pictures; growth time.
- A video of the own arm.

## Predictions
- **own**: one type takes over (at least 60% of the cells): a type with more cells starts more waves, so its cells divide faster: the rich get richer.
- **cycle**: no type above 50%: each type's growth depends on another's pulses.
- **random**: shares stay near a third (each between 25% and 42%).
- In every arm the tissue grows in one piece and sorts (as C408's self table): sorting at least 0.5.
