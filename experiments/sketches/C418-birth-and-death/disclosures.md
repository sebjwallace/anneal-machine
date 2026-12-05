# C418 · Disclosures

## Crutches carried in
C416's one-kind gene and engine route; C411's room rule for birth (fewer than 5 touching neighbours). **Added**: birth after 4 waves with room, death after a lifespan in waves (or randomly), waves started at random living cells every 20 steps on average; parking of unborn and dead cells through the engine's hook (box world of side 8, park spots 0.08 apart, held in place each step).

## Places the code could be wrong
- Parking: parked cells are reset to their spot each step and their forces zeroed; their velocity is not reset (the engine does not pass it), so they jitter slightly at their spot. They are beyond every force's reach of each other and of the tissue.
- The ring index uses the colony's centroid and its 98th-percentile radius; a small thick ring reads low (seed 1 of lifespan 12 reads 0.14 though hollow by eye).
- Two seeds per arm; the two lifespan-12 seeds went to different regimes.

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene expressed by the engine. Birth and death are **not** engine features: they are emulated through the hook by parking cells, a workaround. To fit, the engine needs a variable number of cells (birth, death); the signal section (proposed extension) would carry the birth and lifespan rules.
