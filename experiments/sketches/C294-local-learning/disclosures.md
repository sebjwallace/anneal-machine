# C294 · Disclosures

Written 2026-12-02. See the practice in [the backlog's README](../../../docs/backlog/README.md) and [the crutch
register](../../crutch-register.md).

## Crutches carried in

C286's substrate (fixed hierarchy, fully wired modules), self-balancing, C284's world encoder (things on scattered modules,
shown by holding), deletion, and (in the wiped arms) the sheet wiped between episodes.

## Crutches added

- **The search for a partner:** when a cell sprouts, the code picks a random source cell among those that are on in the
  slot's region with their block gate open. Smaller than the module-level reading it replaces, but still the code finding
  something a cell can't.
- **Per-cell bundles** (each cell's own 6-cell gates) replace per-module bundles; windows (8 sweeps), chances (0.1 to
  prune, 0.002 per sweep to sprout) and the block-gate condition (8 of 15) chosen beforehand.

## Crutches removed

- **Module-level "lit" driving learning** (C283 to C288): gone; learning reads only each cell's own state and each gate's
  own count. Module-level "lit" remains only as a reading.
- **Growth's source chosen among co-lit modules by the code** (C285 to C288): replaced by the partner search above.
- **The wipe between episodes:** removed in two arms. Learning held without it in structure but not in recall; the wipe
  remains a crutch for recall-level learning.

## Weak spots and faults

- **One seed per run.**
- **C289's order learning wasn't rerun** with local rules; its module-onset crutch remains for now.
- **The pruning loop copies the set of live gates every sweep** (`[...live]`); correct but slow. Fine at this scale.
- **Episodes are fixed at 60 sweeps** (C286's stopped when quiet); the comparison with C286 is close, not exact.
