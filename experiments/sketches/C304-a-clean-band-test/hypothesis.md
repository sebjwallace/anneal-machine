# C304 · A clean band test: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-53 and B-54 follow-up (the owner's go-ahead).
**Where it sits: exploratory** (a measurement, on the wirings already grown).

## The question

C302's pokes were swamped by the substrate lighting itself; C303's damage test shared random numbers between the two runs, so a nudge
could spread through the noise itself (a slightly different chance meeting the same random number) as well as along the wiring. **Do the
grown wirings carry a nudge in the way C282's partial bundles did, sometimes dying, sometimes spreading far, at every size (the band), or
do they die out (ordered) or spread everywhere (chaotic)?**

## The wirings

Regrown exactly (the same code and seeds; C303's run.js reproduced C302's reach-8 run exactly): the **fixed-target** wirings of C302 at
reach 8, 16, 32 and reach 16 without pruning, and the **energy** wirings of C303 Part 2 (low, middle and high supply at reach 8; middle at
reach 16). No input; 50,000 sweeps each.

## The test (replacing C303's)

From the running sheet at four moments (sweeps 48,500, 49,000, 49,500 and 50,000; state and offsets as they stand), 16 trials each, 64
in all: one module that is off, chosen at random, is switched on (not held); then two copies run 30 sweeps, with and without the nudge, at
**temperature 0** (each cell on if its drive is above zero, off otherwise; the order of updates the same in both). With no noise in the
test, a difference can only travel through the substrate's own interactions. **Damage** is the number of cells outside the nudged module
that differ at any sweep.

**Two channels.** The same 64 trials again with every long link removed (block gates and local inhibition only): how far a nudge travels
through modules and inhibition alone. The difference between the two is what the grown wiring carries.

**In the band** (C282's mark, set before): damage sizes across 6 or more doubling bins with no gaps. Also read: trials with no damage,
trials with damage over 1,000 cells.

## The arithmetic, done beforehand

- At temperature 0 a module lights a neighbour through a bundle only if 3 of the bundle's sources are on and the receiving cell's drive
  (margin, offset, inhibition, tiredness) is above zero; offsets near zero or below (most runs: mean −1.2 to 0.5) make that possible.
- Fixed target, reach 8: 2,047 working bundles, about 8 per module (two per cell in a few cells): a nudged module should relay to its
  bundled neighbours, which relay on: I expect large spreads, maybe all-or-nothing as C281/C282 found with every bundle present.
- Energy arms: few working bundles (21 to 378): most nudges should stay home or travel a step; at high supply (378) more. C282's band came
  with bundles present about 20% to 40% of the time; the energy wirings' sparse bundling might sit near it.
- Without long links, a nudge travels only by inhibition (it switches neighbours off, which can release others): small, local damage.

## What counts as "something emerging" (set beforehand, in general terms)

A grown wiring whose damage spans the band (every size), against others that die out or spread everywhere; and whether the energy budget
or the fixed target puts wiring nearer the band.

## What might happen

My guess: fixed target, reach 8 and 16: big spreads, all or nothing; reach 32 and no pruning: spreads everywhere (chaotic); energy, low and
middle: mostly dying out (ordered); energy, high: the closest to the band. Inhibition alone: small damage everywhere.
