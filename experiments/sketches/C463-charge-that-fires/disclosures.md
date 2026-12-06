# C463 · Disclosures

## Crutches
- Carried in: C462's reference tissue (uniform short cohesion, scaled 0.25), packed starts with a small jitter.
- Added: a charge per cell, updated in the sim's hook (gain, drain per touching cell, threshold, rest, kick); firing's extra force between a firing cell and its touching cells, equal and opposite, for 15 steps.
- Removed: none.

## Possibly faulty or misleading
- **Video bug, fixed**: in Part 1 the firing window only counted down when firing acted on the body, so in the none arms every cell stayed marked as firing (the video showed them all white). It affected only the video's flash, not the dynamics (charge, firing and forces). The countdown now runs in every arm; the none arms were rerun and match Part 1 exactly; the pull and push arms count down once per step either way, so their results are unchanged.
- "Fired on its own" means not kicked in the 5 steps before firing; a cell kicked earlier and then reaching threshold counts as on its own.
- Neighbours are rebuilt every 5 steps, so a cell's drain uses a neighbour count up to 4 steps old.
- The shape's "neighbours" figure in the logs is taken at whatever moment the 500-step window ends; during a pull wave it reads high (cells pulled together), between waves lower.
- The disc in the pull arms packs to about 12 neighbours within 0.05, closer than the tissue's usual packing: the firing pull (0.2) pushes cells into personal space for a while.
- Push arms' gas spreads beyond the video's view.

## Fit with the main line (genome → expression engine → phenotype)
The charge is a cell state with numbers held in the gene (`charge` section), updated and acted on through the expression engine's hook, as the earlier pulses were. Not yet in the engine itself; it would fit as a state the engine updates each step.
