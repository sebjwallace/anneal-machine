# C383 · The best scout as prototype: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-96, B-98. **Where it sits: exploratory.**

## Question

The owner, on C382: scouts should be ordinary connections sent ahead; the best one becomes the **prototype** and the rest follow it. Done ahead of time, it can only match or beat what the connections would have done alone, and makes them consistent. C382 made scouts noisier and wider-spread than connections, so the best scout still wandered more than an ordinary connection. Two questions:
1. With scouts **identical** to connections, is the prototype route at least as good as the connections' own, and are followers consistent?
2. Where targets signal only **nearby** (connections cannot sense far targets and must wander), does scouting pay: do followers of the best scout reach targets that lone connections miss?

## Design

C382's run (frozen composite tissues, long-range task, 7 inner-layer units, highway rules, iteration limit 600 per tip, 20 connections per unit), with:
- **Scouts identical to connections**: 12 per unit, noise ±10°, launched evenly over −40° to +40° inwards. Best scout: the target nearest opposite, then the shortest path (C382 Part 2's rule). Its path becomes the prototype trace; connections follow it where on it, the signal otherwise.
- **A sensing limit** for every tip: a cell's signal counts only if above 0.001.
- **Signal reach**: long (loss 0.002 per round, C381/C382) and **short** (loss 0.05 per round: the signal falls below the sensing limit a few units away).
- Arms: control and scouts × long and short reach × two tissues: 8 runs.

## Readings

C382's, plus **reached opposite**: share of connections landing on a layer unit within 45° of opposite; and **steps per success**: total steps (scouts plus connections) divided by connections that reached opposite.

## Predictions

- Long reach: scouts' connections reach opposite at least as often as control's, with median path no longer than control's (the prototype is the best of 12 ordinary connections).
- Short reach: control reaches opposite in under 40% of connections; scouts at least 70%.
- Short reach: scouts' steps per success lower than control's (scouting pays when finding is hard).
- Long reach: scouts' steps per success higher than control's (finding is easy; scouting is overhead).
