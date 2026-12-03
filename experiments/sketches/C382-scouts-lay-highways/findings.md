# C382 · Scouts lay the highways: findings

Control and scouts arms on C381's two composite tissues; 20 connections from each of the 7 inner-layer units. Part 1 as designed; Part 2 (disclosed) changed how the best scout is chosen.

## Readings

| Tissue · arm | On a layer unit | Angle error | Median path (sp) | Median steps | On trace | Bundling (sp) | Total steps (scouts + connections) |
|---|---|---|---|---|---|---|---|
| 1 · control | 85% | 28° | 42.5 | 44 | — | 1.50 | 9,093 |
| 1 · scouts, Part 1 | 78% | 132° | 8.5 | 16 | 90% | 0.88 | 13,025 |
| 1 · scouts, Part 2 | 88% | 28° | 51.0 | 100 | 78% | 1.18 | 16,744 |
| 2 · control | 66% | 14° | 37.0 | 71 | — | 1.26 | 8,328 |
| 2 · scouts, Part 1 | 96% | 112° | 16.5 | 26 | 62% | 1.25 | 13,838 |
| 2 · scouts, Part 2 | 93% | 14° | 33.0 | 64 | 85% | 1.55 | 16,665 |

## Part 1 and Part 2
Part 1 chose, for each unit, the scout with the **shortest** path to **any** layer unit. Short paths end at the unit next door, so every connection followed its scout to a neighbour (angle error 112 to 132°): the trace was efficient and wrong. Part 2 chose the scout that reached the target nearest to opposite, then the shortest among those. Findings below are Part 2.

## Predictions (Part 2)

- **Connections' median path at least 20% shorter than control's: no** (51 against 42.5 in tissue 1, longer; 33 against 37 in tissue 2, 11% shorter). **At least as accurate: yes** (same angle error; on a layer unit 88% and 93% against 85% and 66%).
- **At least 80% of connection path on the trace: 1 of 2** (78%, 85%).
- **Total search cost lower than control's: no** (about 16,700 against 8,300 to 9,100): the 84 scouts cost more than they save for 140 connections, and connections did not arrive faster (100 and 64 median steps against 44 and 71).
- **Bundling at most half of control's: no** (1.18 and 1.55 against 1.50 and 1.26).

## By eye
- **The control already bundles**: each unit's 20 connections read the same signal through the same ground, so they share one route and arrive together. The signal spreading through the tissue had already found a route for all of them.
- **The scouts' traces are wiggly**: scouts explore with a lot of noise, and the best one is still a meandering path; the connections faithfully copy its wiggles (tissue 1's traces), which makes their paths longer.
- With scouts, connections are more reliable at reaching the layer (93% against 66% in tissue 2): the trace carries them past places where the control's connections bumped into wrong units.
