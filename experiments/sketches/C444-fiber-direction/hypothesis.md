# C444 · Fiber direction: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-05. The owner, after C443: instead of reaching fibers going out in random directions, make them favour a direction (horizontal, vertical, or another). **Where it sits: exploratory, on the main line** (an engine addition). One run each, seconds per run.

## Engine
`fibers.layout` gains optional `axis` and `window`: a cell's far fibers only go to cells whose direction from it lies within `window` of the axis, either way along it (if none qualify, any direction). Here window = 20°. Nearest fibers are unaffected. Genes without an axis are unchanged (checked).

## Design
- **Curling strip** (C440's 3 : 3 at push ×8; the strip lies along x): far fibers **random** (C443), **along** the strip (axis 0°) and **across** it (axis 90°), at two settings: 3 of 6 reaching up to 7 cells (C443: 33°) and 1 of 6 up to 3 cells (C443: 97°). 4,000 steps.
- **Swelling disc** (C436's expanding class alone: cells push each other apart, held by fibers, in a packed disc): fibers all nearest; 3 of 6 reaching up to 7 cells in **random** directions; 3 of 6 reaching **horizontally**. 3,000 steps.

## Readings
Strip: total turn; disc: final width over height (1 = round) and spread; by eye.

## Expectations (loose)
- **along** the strip: long fibers in each layer hold the layers' lengths, so the swelling layer can't lengthen: the stiffest, least curl (below random).
- **across** the strip: long fibers run through the thickness, tying the layers together without resisting lengthening: more curl than random, close to nearest-only.
- **disc, horizontal**: the disc swells less across x than along y: taller than wide (width over height at most 0.85); random and nearest stay round.
