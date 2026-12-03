# C289 · Disclosures

Written 2026-12-02. Crutches carried in, added and removed, and weak spots in the code. See the practice in
[the backlog's README](../../../docs/backlog/README.md) and [the crutch register](../../crutch-register.md).

## Crutches carried in

From C283 to C288: module-level "lit" computed by the code driving learning; growth's source chosen by the code; the sheet
cleared between episodes; the world encoder (things on scattered modules, shown by holding); deletion; the fixed hierarchy
and fully wired modules; bundles of 6 needing 3; self-balancing's settings.

## Crutches added

- **Module onsets computed by the code** (the sweep a module reaches 12 of 16 cells on, having been below) drive the
  succession rule's growth and pruning. Same kind as module-level "lit": no cell knows it.
- **The succession rule's window (8 sweeps)**, the step length (6 sweeps), episode length (40), sequences of 4, the target
  0.05 (from arithmetic).
- **Succession's decisions are applied at the end of each episode,** from the episode's recorded onsets, not as they
  happen. Routes therefore can't change within an episode; a rule applied during the episode could behave differently.

## Crutches removed

- **Growth by co-activity alone** (C285 to C288) is replaced, in two arms, by growth by succession.

## Weak spots and faults

- **Rest was first read every 10 sweeps,** too coarse for relay that runs a chain in 0 to 2 sweeps; found from the recall
  timings after the run, and checked with per-sweep readings (`CHECK=1`). The check reran learning deterministically and
  matched the first run's learning and recall output exactly.
- **Recall's ordering measure needs strictly later onsets**, so things lighting in the same sweep as their predecessor
  (common: the whole chain within 0 to 2 sweeps) count as "not after". The "C after B" and "D after C" figures understate
  how often the later things came on at all.
- **Waking at rest is read at 2 of 4 modules lit,** while relay from a module needs it fully lit; partial waking may be
  what stops replay. Not separated.
- **One seed per arm.**
