# C310 · A pacemaker: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-65 (inserted after C309; the owner's go-ahead).
**Where it sits: exploratory.**

## The question

C309: coupled noisy clocks, started at random, formed waves of their own, and a front froze them into curved, branching stripes. In embryos
the clocks are kept in step by the tissue's growing end, which sends waves of the rhythm along the body, so segments come out straight. **Part
A: does a pacemaker at one edge straighten the stripes despite noise? Part B: within the cascade's regions, can a pacemaker and a front
segment one band and leave the others alone: a first body plan?**

## Part A (C309's model, 5 seeds)

Phase clocks (period 200 steps, ±5% noise per cell), random start, coupling to four neighbours. **Pacemaker**: the column of cells at the right
edge ticks at **10% above** the mean frequency, exactly, and isn't pulled by its neighbours (it drives, it doesn't listen). Faster oscillators
lead in coupled chains, so its rhythm should spread leftwards as waves. **Warm-up 3,000 steps** before the front starts (longer than C309's
500, for the waves to cross the sheet). Then the front moves from the left edge rightwards at 0.05 cells a step, towards the pacemaker.

Arms: **coupled, no pacemaker** (C309's arm with the longer warm-up); **pacemaker, K 0.02**; **pacemaker, K 0.05**; **pacemaker, K 0.02,
exact clocks** (no noise: the clean reference for what a pacemaker gives).

## Part B (the body plan)

C307's level 0 (9 regions from the two gradients, the same seeds and noise). Clocks only in the **middle horizontal band** (band 1 of
gradient B: the "trunk"), with the pacemaker the trunk's cells at the right edge, pacemaker K 0.02 (or the better of A's arms, if the
pacemaker works there; I'll take K 0.02 unless it fails and K 0.05 doesn't, chosen by Part A's straightness, a rule set here). Cells outside the
trunk have no clock: their identity is their region only. Trunk cells' identity is their region and their stripe's half (A or B). Read:
agreement of these identities across seeds; stripes in the trunk; and a picture.

## Readings

As C309: stripes per row, widths, straightness (per column, the share with the majority identity), agreement between seeds. Also the **phase
pattern at the moment the front starts** (straightness of the unfrozen phase map: are the waves straight before the front reads them?).

## The arithmetic, done beforehand

- **Pacemaker waves.** With coupling K and nearest neighbours, a phase lead spreads like diffusion with coefficient about K; across 64 cells
  that takes about 64² / K steps for diffusion alone, which is 200,000 at K 0.02: far too slow. But a faster pacemaker entrains by sending a
  front of entrainment that moves at a steady speed set by the frequency difference and K (a few tenths of a cell per period at these values, as
  I'd estimate it: maybe 0.002 to 0.005 cells a step). In 3,000 steps that is 6 to 15 cells. **So I expect the pacemaker to straighten only
  the stripes near the right edge**, unless entrainment is faster than my estimate, and K 0.05 to reach further. Honest uncertainty: I'm not sure
  of the entrainment speed.
- **Exact clocks with a pacemaker.** Exact clocks started at random don't share a phase; the pacemaker still has to entrain them: the same reach
  problem, without the noise.
- **Stripe width with waves.** If waves travel leftwards at speed c while the front moves right at v, the front meets a new wave every period ×
  c / (c + v): stripes narrower than 5 cells where waves are fast.
- **Part B.** If the pacemaker reaches only part of the trunk, the trunk's stripes will be straight near its right end and fingerprint-like to the
  left; regions outside the trunk are reproducible as before (96.6%).

## What counts as "something emerging" (set beforehand, in general terms)

Straight stripes despite noise (or not); how far a pacemaker's order reaches; a segmented band among unsegmented regions.

## What might happen

My guess: partial straightening near the pacemaker, more with stronger coupling; a body plan with a trunk segmented near its tail end and
disordered further forward.
