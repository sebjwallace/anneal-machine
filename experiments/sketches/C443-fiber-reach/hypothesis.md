# C443 · Fiber reach: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-05. The owner: keep the number of fibers per cell the same, but let some of them reach beyond the immediate neighbours, up to a maximum radius: two dials, **reach** (how far) and **spread** (how many of a cell's fibers go beyond the nearest). What does that do to the material, and to expanding and contracting tissues together? **Where it sits: exploratory, on the main line** (an engine addition). One run each (deterministic start), seconds per run.

## Engine
`fibers.layout = { count, spread, reach }`: before the first step each cell lays out `count` fibers, round((1 − spread) × count) to its nearest cells and the rest to cells chosen at random between the touching distance and `reach`. Fibers hold the distance they were made at and never break. Genes without a layout are unchanged (checked). In these arms **no further fibers form** after the start (formRate 0), so the layout is the whole fiber set.

## Design
- **Curling strip** (C440's 3 : 3 strip at push ×8: orange contracting on top, blue expanding below): fibers as before (contact fibers forming throughout: the reference, 116° in C440); layout with 6 fibers per cell: spread **0** (all nearest), and spread **1/6, 3/6, 5/6** (1, 3 or 5 of the 6 reaching further) at reach **0.12** (about 3 cells) and **0.25** (about 7 cells). 4,000 steps.
- **Swelling core in a ring** (C438's ring at push ×4): layout spread **0, 3/6, 5/6** at reach 0.25. 3,000 steps.

## Readings
Strip: total turn (C439's reading); ring: blue (core) spread and orange fibers' length relative to formation (C437's reading); by eye.

## Expectations (loose)
- Fibers reaching further make the tissue **stiffer** (the sandbox's distant holding bonds made a stiff, springy plate): the strip curls **less** as spread and reach grow; the core swells less and the ring stretches less.
- But stress is **shared** over longer distances, so any bend is **more even** along the strip (less hooked at the ends).

## Part 2 (added after Part 1's runs, before Part 2 was run)

**A flaw in Part 1's layout**: a cell's far fibers land on other cells regardless of how many those already have, so cells can end with more than `count` fibers, and the more spread, the more fibers in total (ring: 1,254 at spread 0, 1,902 at 3/6, 2,255 at 5/6). That breaks the owner's condition (the same number of fibers, only placed differently), so Part 1's comparison is confounded by fiber number. Part 1's logs are kept in `part1/`.

**The one fix**: in the engine's layout, a fiber is only added if both cells still have fewer than `count` fibers (the same cap for every arm). Everything else unchanged; all arms rerun.
