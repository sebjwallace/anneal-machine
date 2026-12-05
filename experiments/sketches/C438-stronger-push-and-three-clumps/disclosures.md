# C438 · Disclosures

## Crutches
- **Carried in**: C437's sim (built on C436's), engine fibers, packed hexagonal start; a new layout (three clumps by thirds of x).
- **Added**: none beyond the layout and push values.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **One run per arm**: the start and fiber formation are deterministic, so seeds would be identical (C437).
- **The first launch failed** on gene file names (`ring-1.0.json` written, `ring-1` asked for); renamed, rerun, no other change.
- **The ×8 core's restlessness** may be partly numerical (strong forces with the engine's time step), not only physical; not separated.
- **"Orange fiber length"** in the three-clump arms measures the contracting clump, which compresses itself (0.90); it does not measure the grey band's bending, which is judged by eye.
- In the three-clump layout the colours are: orange = kind 0 (contracting), blue = kind 1 (expanding), grey = kind 2 (neutral).

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: catalogue genes (field forces by pair) with the engine's fibers; layouts are initial conditions.
