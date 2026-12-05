# C437 · Disclosures

## Crutches
- **Carried in**: C436's sim, genes and engine fibers (density and stiffness by pair, formed at once in a packed hexagonal start).
- **Added**: layouts (side by side; core and ring) as initial conditions.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **Seeds 1 and 2 are identical**: the start is a fixed hexagonal grid and the layouts place kinds by position, and fibers form at rate 1 (no random draws), so nothing in a run depends on the seed. Effectively one run per arm.
- **A first launch failed** (a sed edit to a comment line removed the `frames` declaration); fixed and rerun; no other change.
- **Orange fiber stretch** averages over all orange–orange fibers, including those in the ring's outer layers that are hardly stretched; the inner edge is stretched more than the average says.
- The comparison (ring, still) has blue pulling together, so its core shrinks as well as not swelling.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: catalogue genes (field forces by pair) with the engine's fibers; layouts are initial conditions, not yet grown.
