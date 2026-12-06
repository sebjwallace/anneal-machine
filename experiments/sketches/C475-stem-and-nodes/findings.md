# C475 · Stem and nodes: findings

Date: 2026-12-05. The hypothesis, with Part 2, is in `hypothesis.md`; Part 1 is in `part1/`.

**Setup:**
- C474's growth at the heartbeat, with each firing cell's kick falling from 0.3 to 0.15 as it ages over `ageSpan` steps: 5,000, 10,000 or 20,000.
- Cells that never weaken (0.3) as the reference.
- Grow from 60 to 700 cells, two seeds.

**Outputs:**
- Video: `video-stem-and-nodes.mp4` (seed 1). Top row is Part 1, bottom row Part 2.
- `sheet-at-700.png` (Part 2) and `part1/sheet-at-700.png`.
- Numbers: `out-arms.txt`, `part1/out-arms.txt`, `out-all.txt`.

## What happened

**Part 1 (ageing only).** No stems with nodes. Every ageing arm grew **a weak (old) hub with 4 or 5 tendrils**: arms crossing rings round the hub were 4 to 5 at every ageSpan. The tendrils come out of the hub, which is the oldest, weakest region and keeps making new heartbeats. The reference grew long fingers with 1 to 3 arms (C468).

**Part 2 (ageing plus setting:** a fully aged cell can't divide). **Much the same.**
- Hubs with 3 to 5 tendrils.
- Some short side twigs and bulges along tendrils, more at ageSpan 5,000, but at no steady spacing.

The hub still forms, because it grows in the first few thousand steps while its cells are still young. Setting stops it sprouting later, not forming.

**Spacing.** Between new growing points the spacing was 4.6 to 6.4 hops, with a coefficient of variation of 0.59 to 0.77, far from regular. The one exception is 0.31 for ageSpan 5,000 seed 2, but that is only 8 values. It doesn't rise with ageSpan, and the arm count doesn't follow ageSpan either.

## Against the expectations
| expectation | result |
|---|---|
| **nodes at roughly even intervals along stems, spacing rising with ageSpan** | **not met** in Part 1 or Part 2 |
| **doubt: the old core keeps making the heartbeats, giving a hub with tendrils** | **met** |
| **Part 2's doubt: setting just gives a finger with branches at kinks** | partly: some twigs, mostly hub and tendrils |

## What this says
1. **Ageing doesn't turn the beat's reach into a spacing along a stem.** The tendrils are only one or two cells thin, and a thin chain carries the tip's beat back regardless of age: there's no room in it for a second heartbeat to hold its own. New heartbeats appear where the body is broad and weak, which is the hub.
2. **The reach is a spacing in two dimensions, not along a line.** Around the hub, the heartbeats keep their distance from each other, which gives 4 or 5 tendrils at fairly even angles. A body that's regular round a centre, not along an axis. That's a weak kind of regularity: a radial count.
3. **For nodes along a stem, the stem must be broad enough for a heartbeat to take hold off its tip:** a stem several cells wide, or a rule that thickens the old stem (as "busy cells pass strongly" did in C474).
