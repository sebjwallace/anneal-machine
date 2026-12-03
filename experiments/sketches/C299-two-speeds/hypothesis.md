# C299 · Two speeds: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-51, the second of the adaptive set
points thread (the owner's go-ahead: "the next natural experiment"). **Where it sits: exploratory.**

## The question

C298 found that a sheet left alone never settles: activity ignites, is regulated down, falls silent, and ignites again,
every 2,000 to 4,000 sweeps, with fixed set points too. With drift, set points follow that rhythm up and down, and at the
fastest drift silence nearly sealed itself. **What sets the pace of this rhythm, is it the whole sheet at once or regions,
and what do drifting set points do to it?** Two speeds are mapped: the regulator's (offset speed) and the set point's
(drift).

## The substrate and the run

C298's plain substrate: block gates only, local inhibition, temperature 0.2, tiring 0.05 / 0.9, self-balancing with each cell's
own target (initial 0.03), running average rate 0.01, offsets bounded ±10. **No input at all.** Settle 3,000 sweeps (no drift),
then **30,000 sweeps** with drift on.

**Offset speed 0.025, 0.05 (as before), 0.1** × **drift 0, 0.0003, 0.001, 0.003** (0.003 is new, faster than C298's fastest):
12 runs, the same seed.

## Readings

Whole-sheet activity each sweep, averaged in windows of 50 sweeps. A **burst** starts when a window's activity rises above
0.01 after at least one window below 0.002 (a silence), and ends at the next silence. For the 30,000 sweeps: number of bursts,
the intervals between their starts (mean, and spread as a coefficient of variation), mean silence and burst lengths, mean peak
activity. **Regional or global:** the sheet's four quarters (level-4 blocks), their window activities correlated pairwise
(mean correlation), and the share of bursts in which all four quarters take part (above 0.005 at some window). **Sealing:**
cells whose target ended below 0.001, and cells never on in the last 5,000 sweeps. Every 3,000 sweeps: activity, mean target,
mean offset.

## The arithmetic, done beforehand

- **The silent phase.** In silence a cell's offset falls at speed × target a sweep: 0.05 × 0.03 = 0.0015. In C298 a silent sheet
  ignited near offset −5.3, and after a burst offsets sat near −0.5 to −1. So a silence should last about 4.5 / 0.0015 = 3,000
  sweeps at speed 0.05, about 6,000 at 0.025 and 1,500 at 0.1. **The period should scale as 1 / (speed × target).**
- **The burst.** Once a module ignites its gate holds it; tiring (0.05 a sweep) and rising offsets end it. With faster speed,
  offsets rise faster and bursts should be shorter and perhaps smaller.
- **Drift and sealing.** In silence the average falls to 0 within a few hundred sweeps, and the target follows it at the drift
  rate. The total fall of the offset in a silence is then about speed × target₀ / drift (the target decays away): at speed
  0.05 and target 0.03, that's 5 at drift 0.0003 (just enough to reach ignition from −0.5), 1.5 at 0.001 and 0.5 at 0.003 (not
  enough). **So the arithmetic says the sheet should seal silent at drift 0.001 and 0.003.** But C298 at 0.001 did not seal; its
  targets were raised by bursts (to 0.05) and the average decays over about 100 sweeps, not at once, and single cells fire by
  chance well before ignition. So I expect sealing at 0.003 and I'm unsure at 0.001. A faster regulator (0.1) should resist
  sealing (the fall is twice as big); a slower one (0.025) should seal more easily.
- **Global or regional.** Modules only interact through local inhibition (reach 4 cells), so ignition in one place can't
  start another far away; the sheet's cells all share the same history in this run, so they would drift together and ignite
  near the same time. I expect quarters to be correlated but not locked: rhythm by common history, not by coupling.

## What counts as "something emerging" (set beforehand, in general terms)

A rhythm whose pace follows the speeds in some lawful way (or not); a drift speed where the sheet seals into silence, or
parts of it do and parts don't (a sheet that partly dies); quarters that fall out of step, or into step; irregular rhythm
(bursts of varying size and timing) against a regular one.

## What might happen

My guess: the period roughly halves as the offset speed doubles; drift lengthens silences (targets fall during them) and
makes the rhythm less regular; at drift 0.003 the sheet seals, quickly at speed 0.025 and perhaps only partly at 0.1. The
quarters burst roughly together at first and drift apart.
