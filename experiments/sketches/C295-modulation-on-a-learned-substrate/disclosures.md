# C295 · Disclosures

Written 2026-12-02. See the practice in [the backlog's README](../../../docs/backlog/README.md) and [the crutch
register](../../crutch-register.md).

## Crutches carried in

C294's learning and its crutches: the partner search by the code, **the wipe between episodes during learning**, the world
encoder (things on scattered modules, shown by holding), deletion, the fixed hierarchy and fully wired modules, per-cell
bundles of 6. C293's module-level discomfort computed by the code.

## Crutches added

- **Modulation per cell along its own learned gates** (each cell's threshold shifted by the sum of its own sources'
  discomfort): the sources are the cell's own, but each module's discomfort is still computed by the code.
- **The tests and their sizes** (64 single cues, 32 two-cue pairs drawn once, 3,000 sweeps of rest), set beforehand.

## Crutches removed

None.

## Weak spots and faults

- **One seed per test.**
- **The regulator runs during recall tests** (C286 froze it); gain 0 here is therefore not C286's recall but its own
  baseline (20.3% / 0.1%, close to C294's 19.5% / 0.0%).
- **"Independent recall" for two cues is judged by eye against the counts** (2, 12, 18 for a quarter each), not tested
  statistically; with 32 pairs, a modest competition effect could hide.
- **Two cues use "2 of 4 modules lit"; single recall uses the share of partner modules lit;** the two readings differ.
