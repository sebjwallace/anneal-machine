# B-43 · Saturating signals

Status: **parked**. Parked by: C291 (2 December 2026). Category: **dynamical**. Where it sits: **exploratory**. Thread:
modulation (2nd).

## The question

C291's discomfort signal had no ceiling: it grew with discomfort and was added on top of a bounded, slow regulator, so
loops ran away. Real signals saturate. **With a signal that levels off (a region can only be so loud), do winner-take-all,
silence, switching and the chase survive, soften, become reversible, or give way to balance?**

## What's known

C291: lock-in at gains of 0.5 and up; the unbounded signal is the main design choice the results depend on (its
disclosures).

## A starting design (a sketch, not binding)

C291's run with the signal passed through a saturating curve (for example, signal = cap × tanh(S / cap)), cap mapped (a
few values chosen beforehand), at C291's gains. Same readings.

## Builds on

C291's `lab/` and `run.js`.

## Watch out for

Say how the curve was chosen; map the cap, don't tune it towards balance.
