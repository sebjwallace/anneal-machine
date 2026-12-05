# C451 · Strength by direction: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-05. The owner: so far fibers' length (set point), reach and direction have been varied; what about **strength that depends on direction**? Fibers in every direction, but those along one axis stiffer than the rest (like muscle or wood: fibers everywhere, stronger one way). **Where it sits: exploratory, on the main line** (an engine addition). One run each.

## Engine
`fibers.stiffnessByAxis = { axis, window, along, across }`: a fiber whose direction at formation lies within `window` (here 30°) of the axis, either way, gets stiffness `along`; every other fiber `across`. Genes without it are unchanged (checked).

## Design (fiber layout and number unchanged within each pair of arms; only stiffness by direction differs)
- **Swelling disc** (C444's: cells pushing each other apart, all 6 fibers to nearest cells): stiffness **uniform** (30), or **horizontal 60, other 10**. 3,000 steps.
- **Curling strip** (C443's: orange contracting over blue expanding, push ×8, all 6 fibers nearest, fixed): **uniform**; **along the strip 60, other 10**; **across 60, other 10**. 4,000 steps.
- **Wide band** (C450's 900-cell band: pushing fibers against attracting cells), with the reaching fibers in **random** directions: stiffness **uniform**, or **horizontal 60, other 10**. 3,000 steps.

## Readings
Disc: width over height; strip: total turn; band: knots and their arrangement; by eye.

## Expectations (loose)
- **Disc**: stiff horizontal fibers resist widening: an upright oval, like C444's directional layout, but milder (all fibers still exist).
- **Strip**: stiff along: less curl; stiff across: more curl, perhaps folds (C444's directional results, by strength instead of layout).
- **Band**: with stiff horizontal fibers among random ones, the knots line up along x (a row) rather than forming a 2D network: grain from strength alone.
