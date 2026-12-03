# C381 · Wiring the composite tissue: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-96, B-102. **Where it sits: exploratory.**

## Question

The owner: use one of the "everything together" tissues, frozen, as the ground for wiring experiments: more complex and organic, with room for local and long-range wiring. Here, on that tissue, two tasks at once: **local** wiring inside the core's honeycomb, and **long-range** wiring across the body, where each unit of the inner red layer seeks the unit on the opposite side (like the fibres that join the two sides of a brain, the commissures). And the C380 question: do highways (closed units, signals through the ground, tips pointing inwards) keep long-range wiring off the outer edge?

## Design

- **Tissue**: the try's final state (`try-everything-together/out/s1.json`, `s2.json`), 1,600 cells, fixed. Spacing sp = mean nearest-neighbour distance.
- **Units**: clusters of cells of the same region and sub-kind linked within 1.1 sp, at least 6 cells: in the core (rings compartments; adjacent rings of the same sub-kind merge into one unit) and the inner red layer's light cell centres (filled-cells' minority sub-kind). Every other cell is **ground**.
- **Local task**: each core unit sends 3 tips that seek any other core unit (C376's free wiring among core units).
- **Long-range task**: each red unit sends 3 tips that seek the red unit opposite it: targets weighted by exp(−(angle error)² / 0.5²), where angle error is the difference between a target's angle round the body's centre and the source's angle plus 180°. (The angle is given; a real tissue would read it from two gradients.)
- **Baseline**: straight-line signals (reach 6 sp), any ground, 3 tips 120° apart (C376 to C379).
- **Highways**: per-source signals spread on the cell graph through ground cells and the source's possible targets (spread 0.5, loss 0.002, 3,000 rounds); tips steer by the log signal's direction with a fading push from home (C380 Part 2); tips may step only onto ground, their own unit or a possible target; tips leave pointing **inwards** (towards the body's centre, at −40°, 0° and +40°).
- Contact with any unit connects. Iteration limit 600 steps. Two tissues: 4 runs.

## Readings

- Local: connected share, target rank 1 to 3 share.
- Long-range: connected share, share landing on a red unit, **median angle error** (from opposite), **outer-edge share** of path (beyond 85% of the body's radius), **core-crossing share** (path points inside the core's radius), median path length.

## Predictions

- Local: at least 90% connect, at least 70% to ranks 1 to 3, in both arms.
- Long-range highways: outer-edge share at most half of baseline's; at least 60% of long-range tips land on a red unit, median angle error under 45°.
- Baseline long-range tips mostly bump into core units on the way across (under 50% land on red units).
- Highways' long-range paths go round the core (core-crossing share under 20%), as the core is closed to them.
