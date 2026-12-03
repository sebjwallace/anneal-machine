# C300 · Corollaries

## Established ground (one seed, a plain substrate with no input)

- With each cell's normal drawn only from its own history, a region planted dead beside a living one stays dead (849 of 1,024
  cells sealed).
- With half its normal from the 5 × 5-module neighbourhood, the region revives from its border to about four modules in and stops;
  the border then holds (rings 5 to 8 silent for the last 20,000 sweeps).
- With all of its normal from the neighbourhood, the whole region revives.
- The living part keeps its level in every case.
- Any sharing removed the patchwork sealing under C299's partial-death settings (493 sealed to 0); under fast drift, half sharing
  reduced sealing (3,195 to 486) and full sharing removed it but ran the sheet three times livelier.

## Corollaries (follow from the above)

- How far life reaches into a dead region is set by how much of a cell's normal comes from others: a front with a range, not a
  yes or no.
- A stable border between living and dead is a possible state of a substrate with shared, drifting normals; the substrate can hold
  two regimes side by side without anything wired to separate them.
- Revival is easier than harm: sharing lifts the dead more than it lowers the living, because firing needs some expectation but not
  a high one.

## Conjectures (untested inferences)

- *Untested:* the front's range is set by where the halved pull from the neighbourhood, weakening ring by ring, stops being enough for
  the offsets to reach the firing point before the targets settle; so the range should grow with sharing, regulator speed and
  neighbourhood size, and shrink with drift.
- *Untested:* the stable border is a kind of memory in space: where a region died is kept as a line, which a brief input across it
  could move, and the substrate could hold several such regions.
- *Untested:* wholly shared normals with fast drift drift upwards because bursts raise whole neighbourhoods' expectations at once;
  sharing removes death but loosens the anchor.
- *Untested:* in brains, something like this (neighbours keeping each other's expectations up) could be why silenced tissue
  next to active tissue recovers from its edges.

## Predictions tied to backlog items

- **B-52** (on a learning substrate): with shared normals, a thing not shown for a long time would not seal while its neighbours stay
  active; forgetting would depend on where a thing's modules sit, not only on use.
- **A follow-up on fronts**: a dead region surrounded by living ones (not in a corner) would revive further at w = 0.5, since pulls
  come from all sides.
- **Sharing through wiring** (rather than distance) would let normals spread along learned routes: what a thing's associates expect
  would set what it expects.

## Limits

One seed; one neighbourhood size; three values of sharing; a corner region; the planting left offsets near firing; no input or
learning.
