# C437 · Stretching a membrane: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. The owner: two **separate clumps** (not interwoven) side by side, joined by fibers; if one clump (cells pushing each other apart, held by fibers) expands, does it **stretch** the other, like a membrane round it? **Where it sits: exploratory, on the main line** (particle world plus the engine's fibers). 400 cells, seconds per run.

## Design
- **Blue**: cells push each other apart (reaching 0.1) and are fully fibered (C436's expanding class). **Orange**: cells pull together (the usual cohesion), fibered among themselves. No forces between orange and blue; fibers between them wherever they touch at the start (100%). Fibers form at once in a packed hexagonal start and never break.
- **Layouts / arms** (seeds 1 and 2; 3,000 steps; no outside load):
  - **side**: a blue clump and an orange clump side by side (left half blue, right half orange).
  - **ring**: blue core (the inner 160 cells) inside an orange ring (the outer 240).
  - **ring, sparse**: the same, but orange has fibers at only 25% among itself (a weak membrane).
  - **ring, still**: the same as ring, but blue pulls together instead of pushing apart (the core does not swell): the comparison.

## Readings
- Blue's spread (mean distance from its centre) at the start and end; **orange's stretch**: mean length of orange–orange fibers relative to the length they formed at (1 = unstretched); orange pieces (does the membrane tear?); by eye.

## Expectations (loose)
- **ring**: the core swells and the ring stretches thin round it (orange fibers stretched by at least 10%), like a membrane round a balloon, without tearing.
- **ring, sparse**: the weak ring stretches more and may split, the core bulging through.
- **side**: the blue clump swells and bends or stretches the orange clump along their shared edge; orange less stretched than in the ring.
- **ring, still**: nothing swells; orange unstretched.
