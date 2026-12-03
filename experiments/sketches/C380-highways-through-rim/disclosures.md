# C380 · Disclosures

## Crutches carried in
C377's wiring (types dealt by hand, pairs, 3 tips 120° apart, iteration limit 600, contact with any core). **Added**: cell ownership (core cells by cluster, middle cells to the nearest unit core within 3 sp, rest is rim); per-type tissue signals on the cell graph carried only by rim and that type's units (spread 0.5, loss 0.002, 3,000 rounds); in highways, steps only onto rim, own or sought units.

## Part 2
One change, after Part 1's tips tangled at the outer edge: tips steer by the direction of increase of the log signal (unit length) and are pushed from home by a unit vector fading to zero at 4 sp (Part 1: the raw level's gradient, with the home push scaled to match it). Part 1's outputs are kept in `part1/`.

## Places the code could be wrong
- `run.js` is C377's edited by text substitution (syntax checked). The baseline arm uses the same types as C377's reach-6 runs would (same seed), not a separate check.
- Outer-edge share counts trail points beyond 85% of the tissue's radius, including tips wandering there before connecting; tangled tips inflate it.
- Reading the signal uses every cell within 2.5 sp each step: slow but exact; cells carrying no signal are skipped.
