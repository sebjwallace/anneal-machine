# C371 · Corollaries

## Established
- A region-shared signal, boosted by committed cells, switches each region **together** (90% within 7 to 118 steps) with no switch time set.
- With rings in the core and threshold 0.6, it matches the clock's integrity (0.87 to 0.89) and switches every region.
- At threshold 0.8 only thick regions switch; thin, interleaved layers never do, and a half-switched body tears.
- A region's ability to switch depends on its shape, and its shape depends on its neighbours' genes (a spot-island core breaks the green layer into strands that cannot switch).

## Corollaries
- The community effect gives a **size and shape test for free**: a region switches only if it is a real community (thick enough, not interleaved). That is a natural check on whether a region is ready to take a module.
- Composition order emerges: thick regions commit first, thin ones later. This is a timing structure no clock set.
- Gene choice and switch success interact: compartment makers keep neighbours whole, so the whole body can switch; island makers can stop the region next to them switching.

## Conjectures (untested)
- The threshold is the one remaining tuning knob. Tying it to the region (each cell compares its signal with the mean of its own-region neighbours, so only relative position matters) may remove it.
- A failure to switch could itself be a programme: a layer too thin to switch stays plain body, acting as a boundary tissue between textured regions.

## Predictions for next experiments
- With the switch tied to region-relative signal, switched share at least 0.95 in both plain and swapped bodies.
