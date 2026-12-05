# C432 · Disclosures

## Crutches
- **New medium, standalone code** (not the engine): personal space, pull bonds and holding bonds, with the engine's integrator conventions (DT, friction, FORCE, SCALE, personal space). Carried in from `sandbox-bond-medium` (the owner's idea).
- **Added**: the switch from pull to hold at step 1,500 (hold after); the squeeze (a test load, outside the genome).
- **Removed**: the field forces of the engine (no cohesion terms at all here).

## Code that could be faulty or could have skewed the result
- **Bonds are fixed at the start** (nearest 6 and 4 random within 0.3, after 300 steps of packing): no partner change at all; this limits sorting and is the likely reason the core and shell stays weak.
- **Shell over core** is measured from the whole body's centre; a lopsided arrangement can read near 1.0.
- **The squeeze** pushes the left and right quarters inwards; with the body rounding back quickly, kept is small for every arm; a longer squeeze might show more difference.
- The video outlines all squeezed cells (half the body) in white during the squeeze.
- **Distant bonds within 0.3** only (FAR_RANGE): "distant" here means within about 8 cells.

## Fit with the main line (genome → expression engine → phenotype)
- The medium is not in the engine yet. Its genome is a type-pair table of bond strengths (pull or push) plus when holding bonds are made; both would fit as gene sections if the medium is adopted. Exploratory; the fit is a proposal, not yet code in the engine.
