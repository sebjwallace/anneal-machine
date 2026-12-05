# C431 · Disclosures

## Crutches
- **Carried in**: C430's elastic gene (engine bonds section, never break); pulses through the hook (relay, rest, a pacemaker at the left end).
- **Added**: a `contract` section run through the **hook, which rewrites the rest lengths in the engine's bond map** (the bond map was passed read only for drawing in C430; here it is written). A per-cell contraction level; a bond's change is the average of its two cells'.
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **New bonds formed during a change are changed again.** A bond's base rest length is recorded when the hook first sees it, which is after it formed at the current (already squeezed or swollen) distance; the hook then applies the change on top. In Part 2 this lets the swelling side swell again and again as cells move apart and form new bonds, which matches the loosening seen. It is a flaw in the hook, found after the runs; not fixed here (one fix per experiment was used on the swelling itself).
- **The halves are not layers**: cells were placed at random in the strip and settled, so "top" and "bottom" (above or below the median at the end of settling) are ragged, interleaved near the middle.
- **The strip has a narrow neck near its middle** in seed 1 (random placement), visible in the video.
- **The turn reading** compares the directions of the two end tenths; it is small and noisy for a nearly straight strip; the start values (+0.6°, +5.1°) are the strips' own unevenness.
- Personal radius and contraction: squeezing past the personal radius is fought by the personal push (likely the reason for Part 1); not checked directly.

## Fit with the main line (genome → expression engine → phenotype)
- The tissue is a catalogue gene with the engine's bonds section. Changing a bond's rest length from the hook is not yet an engine feature; if kept, it would belong in the engine's bonds section (a per-cell contraction that sets the rest length of its bonds), with the formation flaw above fixed. Exploratory; fits the main line only partly.
