# C324 · Disclosures

## Model

A new force law (mine, from the owner's idea): sites spaced evenly round a particle's orientation, each with its own sensitivity to each kind; a smooth lobe per site; the pair's
strength the average of both particles' sensitivities towards each other; pairs balanced. 400 particles (the owner asked for just enough).

## Two faults found and Part 2

Part 1 applied only the straight-line part of a direction-dependent force and an unmatched turning rule: no shared energy, so no guarantee of settling. Its sites were wide (one
holds several partners). Its fixed 8-hundredths bond distance assumed a spacing the particles didn't keep. Part 2 (written before it ran): one energy per pair with its exact
forces and turning, narrow sites, adaptive bond distance. Part 1's outputs are kept.

## Still faulty

Part 2 did not settle: most likely the simple explicit time-step with steep angular forces (a numerical, not a physical, cause), plus a cap too short even for the control. Not yet
fixed: stopped here to check in with the owner. The turning gain (400 in Part 2) was set by a rough scale argument, not mapped.

## Readings

The chain-like share counts particles with exactly two bonded neighbours, which misses rods a few particles thick. Readings on unsettled runs describe a moving snapshot.

## Part 3 (at the owner's go-ahead)

Overdamped, capped turning and an energy reading, written into hypothesis.md before running. During Part 3 a second fault was found and fixed: the pull energy came from a coarse
lookup table (rounded to the nearest of 2,000 steps), so forces and energy disagreed by up to about 12% in the sideways part; the table was made fine (20,000) and interpolated, checked
against finite differences (`/tmp/gradcheck.js`, a throwaway check), and Part 3 re-run; the first Part 3 output was overwritten. Part 2's results used the coarse table. Energy still
rose; the remaining cause, explicit steps with steep sideways forces at very short spacing, is not fixed.
