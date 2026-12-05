# C452 · Disclosures

## Crutches
- **Engine**: `fibers.gradient = { of, from, to }` (stiffness, set point or grain direction varying linearly along x); genes without it unchanged (checked). The push gradient uses existing engine sections (state and blend, as C442), with the hook setting blue cells' state to their starting position along the strip.
- **Carried in**: C443's strip (nearest fibers, fixed) made 66 columns long; C445's sim with a curvature profile added.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **One run per arm**; the grain gradient uses random reaching partners.
- **The push gradient strip has half the total push** of the uniform strip (it ramps from 0 to the uniform value), so its lower total turn is partly just less push.
- **The profile** uses 6-column stretches; a stretch of a fold can cancel within it.
- **Gradients are fixed by the starting position** (a cell keeps the value it started with).
- The axis is set by hand, as are the gradients' ends.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: gradients are gene values in the engine's fiber section; the push gradient uses the engine's state and blend sections. A real genome would draw a gradient from something in the tissue (a source and a decaying signal, or pulse timing); here it is set by position.
