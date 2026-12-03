# C290 · Disclosures

Written 2026-12-02. See the practice in [the backlog's README](../../../docs/backlog/README.md) and [the crutch
register](../../crutch-register.md).

## Crutches carried in

C281 and C282's substrate (fixed hierarchy, fully wired modules, bundles of 6 needing 3, t 0.5, rivalry within 4 at β 1,
most open gate) and C275's self-balancing (rate 0.01, speed 0.05, bound ±10). No learning, so none of the learning
crutches (module-level "lit" driving growth and pruning) apply here; module-level "lit" is used only as a reading.

## Crutches added

- **The gradient's shape and range** (0.01 to 0.1, up and back across the columns), and the uniform targets.
- **Strips of 8 columns** as the unit of reading.

## Crutches removed

None.

## Weak spots and faults

- **The comparison with uniform sheets is coarse:** each strip's mean target (for example 0.020 at strip 0) was compared
  with the nearest uniform run (0.01), not a uniform sheet at the strip's own target. The main claim (each strip near its
  own target) rests on the target, not on this comparison.
- **Traffic counts are small** (under 100 events), so its pattern is a sketch.
- **Correlations are of strip-level activity sampled every 10 sweeps**; faster coupling could be missed.
- **One seed per run, one wiring per presence level.**
