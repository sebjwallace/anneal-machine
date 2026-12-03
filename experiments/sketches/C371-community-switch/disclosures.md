# C371 · Disclosures

## Crutches carried in
C370's: cell clock for divisions, asymmetric division for sub-kinds, λ from measured spacing, body share-out by 100 / N. **Removed**: the switch time (the clock now only stops growth). **Added**: the community signal: own-region share input with committed neighbours counting 1 + B (B 1), relaxation 0.02, own-region sharing 0.2, reach 0.04, threshold. Signal production starts at the last division, so the start is still tied to the growth clock.

## Part 2
One change, disclosed: threshold 0.8 to 0.6, after Part 1 showed the middle layers never reach 0.8. This is tuning a knob after seeing a result. Part 1's outputs are kept in `part1/`.

## Places the code could be wrong
- `run.js` is C370's file edited by text substitution (syntax checked; the signal loop is new code).
- The signal loop is a second all-pairs pass every step after the switch starts; it doubles run time but changes nothing else.
- Spread is measured from a region's first switch to its 90th-percentile switch; a region that never reaches 90% has none.
- Swapped layout: regions 0 and 3 again swap (the known fragile pair).
