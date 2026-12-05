# C444 · Disclosures

## Crutches
- **Engine**: `fibers.layout` gains `axis` and `window` (far fibers only within `window` of the axis, either way; any direction if none qualify). Genes without them are unchanged (checked).
- **Carried in**: C443's layout (6 per cell, capped), C440's strip, C436's expanding class.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **Random far partners vary between runs**: C443's random arms (33°, 97°) and this run's (53°, 82°) differ by about 20° with the same settings; one run per arm here. Along and across differ from random by more than that, but single values carry that uncertainty.
- **The disc video colours two kinds** that are identical (both expanding); the colours mean nothing there, and the video's title line ("orange contracts, blue expands") is wrong for the disc panels.
- **Window 20°** either way along the axis; cells near the strip's ends have few candidates along the axis within reach and may fall back to any direction.
- The "folds" in the across arms are by eye; the total-turn reading adds turns of both signs, so it understates a serpentine.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: axis and window are gene values in the engine's fiber layout, alongside count, spread, reach, density and stiffness. A real genome would need the axis to come from something in the tissue (a gradient, a pulse direction) rather than the world's x and y; here it is set by hand.
