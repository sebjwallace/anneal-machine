# C395 · Coupling sweep: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-101. **Where it sits: exploratory.**

## Question

C394: two rings sharing units, coupled at full strength, run away together (every unit firing at the refractory limit). The classic question about interacting rhythms is what happens as the coupling is turned up from nothing. Here: two **separate** rings (no shared units) joined by **one one-way bundle** of adjustable strength. Does the follower keep its own beat, get pulled onto the leader's beat (lock), or run away?

## Design

Tissue 2, its seven red units in angular order 29, 24, 27, 25, 30, 26, 28.
- **Ring P** (three units): 29 → 24 → 27 → 29. **Ring Q** (four units): 25 → 30 → 26 → 28 → 25. Each link grown by C394's rules (20 connections per source unit seeking its named target).
- **Bridges**, grown the same way between neighbouring units of the two rings: 27 → 25 (P to Q) and 25 → 27 (Q to P). Only one bridge is used in a run.
- **Strength**: the number of the bridge's 20 grown connections kept (evenly spread through the 20): **0, 2, 5, 10, 20**.
- Same cells and connectome rules as C394 (dense local wiring, arbors of 6, probabilistic cells, brake β 20, 1,000 steps).
- **Part 1 (each ring alone)**: P only, Q only, 3 repeats each, started with one burst in one unit (P in 29, Q in 25). Check each carries a single burst. The faster ring is the **leader**.
- **Part 2 (sweep)**: both rings plus the leader-to-follower bridge at each strength, 3 repeats each (15 runs), both rings started together as in Part 1. Then, at strength 20 only, the reverse bridge (slower to faster), 3 repeats, as a check.

## Readings

- Per ring: **in order**: share of that ring's consecutive unit events (events in its own units only) that step along it. **Period**: median interval between events of each unit.
- **Locking**: for each event of the follower's bridge-target unit, its phase within the leader's cycle (time since the bridge-source unit's last event over the leader's period); **phase locking** = length of the mean of these phases on a circle (0: no relation, 1: fixed phase).
- **Runaway alarm**: every unit's period ≤ 12.

## Predictions

- **Part 1**: each ring alone keeps going with a single burst (unit periods within 15% of its lap time, in order ≥ 60%) in at least 2 of 3 repeats. P (three units) is faster than Q.
- **Strength 0**: each ring keeps its own period (within 3 steps of alone); phase locking < 0.3. (Local wiring between neighbouring units of the two rings may already couple them a little; strength 0 measures that.)
- **Some middle strength (5 or 10)**: the follower's period equals the leader's (within 2 steps) and phase locking ≥ 0.7, while the leader keeps its own period.
- **No runaway at any strength**: the bridge is one-way, so the follower cannot feed activity back into the leader (C394's runaway needed two-way feedback through shared units).
- **Reverse bridge (slower driving faster)**: no locking (phase locking < 0.5); a slow driver cannot hold back a faster ring.
