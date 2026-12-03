# C394 · Rhythms interacting: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-101. **Where it sits: exploratory.**

## Question

C393: a one-way ring of seven units keeps a rhythm (tissue 2, about 55 steps a lap). The owner: what happens when rhythms interact? Add a **second ring** that shares units with the first: three of the seven units (about a third of a turn apart) wired into a triangle running the **other way** round. Each ring alone should keep its own beat; together they meet at the three shared units, where a unit that has just fired cannot fire again for 8 steps. Do the two rhythms coexist, lock to a common beat, or does one take over?

## Design

Tissue 2 only (tissue 1's ring does not sustain, C393). Ring A: C393's fibres (each red unit to the next anticlockwise). Ring B: three units, at ring positions 0, 5 and 3, wired clockwise (0 → 5 → 3 → 0), grown by the same rules (`grow.js`, each B unit's 20 connections seeking its named target). Connectome with dense local wiring and fibre arbors of 6 (C393 Part 2's `build.js`).
- Arms: **A only**, **B only**, **A + B**, all with brake β 20, starting in unit position 0 (shared). 3 repeats × 1,000 steps.
- A video of one A + B run.

## Readings

- Unit events (C393's definition). For each ring, **in order**: share of consecutive events that step along that ring.
- **Periods**: median interval between a unit's events; for A alone, B alone, and in A + B at shared and unshared units.
- Alive at the end.

## Predictions

- Each ring alone keeps going (alive at the end, at least 3 laps); B's period is shorter than A's.
- A + B: activity keeps going in all repeats.
- The rings **interfere**: in A + B, the shared units' intervals are not simply A's period or B's period; at least one ring's in-order share falls by at least 20 points from its share alone.
