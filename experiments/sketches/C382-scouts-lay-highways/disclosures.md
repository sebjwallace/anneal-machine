# C382 · Disclosures

## Crutches carried in
C381's (frozen composite tissue, units, given angles, highway rules, iteration limit 600). **Added**: 12 scouts per unit with noise ±40° and launch spread ±90°; the best scout's trace on cells within 1.5 sp, valued by progress along the path; connections steer up the trace where at least two trace cells are within 2.5 sp, otherwise by C381's signal.

## Part 2
One change, after Part 1's traces led to neighbouring units: the best scout is the one whose target is nearest to opposite (target weight), then the shortest (Part 1: the shortest to any layer unit). Part 1's outputs and picture are in `part1/`.

## Places the code could be wrong
- Bundling compares points at the same fraction of two paths' lengths; paths of different lengths line up only roughly.
- Total steps count scouts and connections alike; computing the signal (3,000 rounds per unit) is not counted in either arm (both use it).
- Connections still use the C381 signal when off the trace, so the scouts arm is trace plus signal, not trace alone.
