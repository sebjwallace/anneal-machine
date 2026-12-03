# C293 · Disclosures

Written 2026-12-02. See the practice in [the backlog's README](../../../docs/backlog/README.md) and [the crutch
register](../../crutch-register.md).

## Crutches carried in

C290 and C291's substrate (fixed hierarchy, fully wired modules, bundles of 6 needing 3, all present, t 0.5, rivalry within
4 at β 1, most open gate) and self-balancing; C291's quarter set points.

## Crutches added

- **Module-level discomfort computed by the code** (the mean of a module's 16 cells' running averages minus their target),
  sent along the module's own bundles. Same kind as C291's region-level signal ("doing the thinking"), smaller: it travels
  through the wiring and no region-wide number exists, but no cell computes a module's average.
- **Gains, seeds, labels and spatial readings** (patchiness on the 16 × 16 grid of modules; joined pairs against
  distance-matched unjoined pairs, drawn once).

## Crutches removed

- **C291's region-wide broadcast signal** (replaced by module-level signals along the wiring).

## Weak spots and faults

- **The flood of quarter 0 ran but wasn't read:** readings stop at sweep 3,000, the moment the flood begins. The hypothesis
  said readings would be "as C292", which included the flood's response; that part of the code was left out. Nothing
  before sweep 3,000 is affected.
- **Two seeds.** The weak-gain calm (5.5 to 7.5 against 8.4 and 12.9) is consistent across four runs but small next to the
  seeds' own spread.
- **"Modules dark" is a mean over 1,000 sweeps under 0.3%;** without modulation about half the modules already count as dark
  (activity is carried by a minority of modules at any time), so the mosaic is read against that.
- **A stray term in the energy line** (`mean([0, 1, 2, 3].map(() => 0))`, always 0) is harmless but should be removed.
- **The signal is still unbounded above** (a module can be up to about 98 points too busy); saturation (B-43) was not tried.
