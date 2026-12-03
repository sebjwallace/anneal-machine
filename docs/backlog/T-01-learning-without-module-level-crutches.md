# T-01 · Learning without module-level crutches

Kind: **technical**. Status: **done in part** (C294, 2 December 2026: with per-cell growth and per-gate pruning, pair
learning held as well as before; the wipe between episodes turned out to carry real weight and stays, disclosed; C289's
order learning not yet made local; the partner search is still the code's). See T-02. Raised by: the disclosures practice (2 December 2026), after C289. **To do
before building further on the learning results** (before B-47 in the modulation thread).

## The problem

Every learning result from C283 to C289 rests on crutches of the "doing the thinking" kind (see [the crutch
register](../../experiments/crutch-register.md), the substrate line):

- **Module-level "lit"** (12 of 16 cells on at once), computed by the experiment code, decides which routes grow and which
  are pruned (C283 to C288). No cell knows it.
- **Growth's source chosen by the code** among co-lit modules (C285 to C288).
- **Module onsets** computed by the code drive the succession rule (C289), applied at the end of each episode.
- **The sheet wiped clean between episodes** by hand (C283 to C286, C289).

Not affected: C281, C282, C290, C291 (no learning). C291's region-level signal is its own crutch (see B-46).

## What's needed

Learning rules that cells or gates apply themselves, from what they can see: a gate whose members just came on, a cell's
own recent activity, a bundle's own use. Then a rerun of the core results (C283's balance, C285 and C286's pair learning,
C289's order) to see whether they hold. If they do, the learning thread stands on its own; if not, the results so far are
partly the crutch's.

## Starting points

The bundle is already one thing (6 links from one source module, onto one gate): its gate can tell whether its source
module's cells were on and whether its own cell then came on. A per-gate rule ("my members were on, my cell didn't come on:
I weaken") is local and close to what the module-level rule approximates. Episodes could run continuously with rest
between, replacing the wipe.

## Watch out for

Keep the old results for comparison; disclose any new crutch the local rules need.
