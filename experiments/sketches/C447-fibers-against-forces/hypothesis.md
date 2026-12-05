# C447 · Fibers against forces: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-05. The owner: fibers whose set point is shorter than the cells' distance (so fibers pull) while the forces between cells push; and the reverse: fibers that push out while the forces pull in. What does that imbalance look like at a larger scale? (Directional fibers next, in C448.) **Where it sits: exploratory, on the main line.** One run each, seconds per run.

## Earlier work
C436's expanding class had cells pushing apart against fibers, but those fibers' set point was the starting distance: they only resisted the push. Fibers that actively pull in (or push out) against the forces are new.

## Engine
`fibers.restScale`: a fiber's set point is restScale × the distance at formation (below 1 it pulls the pair closer; above 1 it pushes them apart). Genes without it are unchanged (checked).

## Design
One class (two identical kinds) of 400 cells in a packed disc; 6 fibers per cell laid out at the start (C443), no further fibers form; 3,000 steps.
- **Pulling fibers against pushing forces**: fibers at 0.7 of their starting length; cells push each other apart (strength 1.0, reaching 0.1). Fibers to nearest cells only, or half of them reaching up to 7 cells (random directions).
- **Pushing fibers against pulling forces**: fibers at 1.4 of their starting length; cells pull each other in (0.5, reaching 0.1). Nearest, or half reaching.
- **Each fiber kind alone** (no field forces), half reaching: the comparison.

## Readings
Size (mean distance from the centre) at the start and end; texture by eye (even, clustered, holes, wrinkled outline); still or moving at the end; pieces.

## Expectations (loose)
- **Pulling fibers, pushing forces**: nearest fibers can't shorten past personal space, so the push wins and the disc swells (as C436) but less; with reaching fibers, the far fibers contract the network while the near push holds cells apart: a **clustered** texture (cells gathered into knots joined by taut fibers, with gaps), or a wrinkled outline.
- **Pushing fibers, pulling forces**: fibers push neighbours out while attraction pulls the whole together: an **inflated, even** body with a firm, smooth outline, held at a size between the two.
- Alone: pulling fibers shrink the disc (reaching) or do little (nearest); pushing fibers swell it.
