# B-44 · Modulation that moves set points

Status: **parked**. Parked by: C291 (2 December 2026). Category: **dynamical**. Where it sits: **exploratory**. Thread:
modulation (3rd).

## The question

C291's signals shifted the receivers' thresholds directly, which the receivers' own regulation then had to fight. In the
owner's picture, subsystems have set points they move towards. **What if a region's discomfort shifts the other regions'
set points (their targets) instead, so that the receivers regulate towards a new comfort rather than fighting a push?**

## What's known

C291 (thresholds shifted: lock-in); C286 and C290 (the target as a dial between quiet and lively; regions hold their own
targets).

## A starting design (a sketch, not binding)

C291's run with the signal added to each receiving cell's target (bounded to stay positive) rather than its threshold;
the same couplings, signals and a mapped gain.

## Builds on

C291's `lab/` and `run.js`; C290 for the target as a setting across space.

## Watch out for

Set-point shifts act through the slow regulator, so effects will be slower: run long enough.
