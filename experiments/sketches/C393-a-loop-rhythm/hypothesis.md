# C393 · A loop rhythm: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-101. **Where it sits: exploratory.**

## Question

C392: on dense wiring with probabilistic cells, a pulse becomes a contained burst that reaches far units and ends. C377 showed a seek rule can make a one-way loop. Wire the seven red units of the composite tissue into a **one-way ring** (each unit's fibres seek the next unit round the body) and start a burst in one unit. Does activity travel round the ring **in order**, and **keep going** (a rhythm), with each lap taking the sum of the fibre delays?

## Design

1. **Grow the ring** (`grow.js`): C384's control arm (highway rules, matching contact, 20 connections per unit) with each unit's targets weighted by how close their angle round the body is to the source's angle plus one seventh of a turn (the next unit anticlockwise).
2. **Build the connectome** (`build.js`, C391's): dense local wiring (about 22 links per cell) plus the ring fibres (wall endings, weight = fibres on a pair, delay = length / 3 sp).
3. **Run** (`sim.js`, C392's probabilistic cells, threshold 4) for 600 steps from one unit, with the brake at β 0, 10, 20 (a brake keeps local spread small so activity moves between units mainly along the fibres). Control: C392's connectome (fibres to the opposite unit, not a ring).
Two tissues × 3 repeats.

## Readings

- **Unit events**: a unit "fires" when at least a third of its centre cells fire within 5 steps; the sequence of unit events over the run.
- **In order**: share of consecutive unit events that step to the next unit round the ring.
- **Laps**: completed passes round all seven units; **lap time** (steps).
- **Alive at the end**: any firing in the last 50 steps.

## Predictions

- Ring with brake β 10: activity goes round in order (at least 70% of steps to the next unit) for at least 2 laps in most runs, with lap time within 30% of the sum of the ring's fibre delays.
- Without a brake (β 0), local spread jumps between units out of order (in order under 50%).
- Control (opposite-unit fibres): no laps.
