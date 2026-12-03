# C286 · Learning with self-balancing: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. The owner's choice after C285. Gap G-01,
frontiers F-01 (a substrate that keeps its own balance) and F-03 (a balance for structure).

**Where it sits: in between.** It tests C285's main conjecture: that self-balancing can act as the brake learning needs.
It isn't tuned towards learning; it maps the regulator's target and keeps the no-pairs control.

## The question

C285: growth that links modules lit together, with use-driven pruning, learned a world's pairings from a quiet start, but
learned routes add relay, relay gets linked too, and the substrate drifts into the lively state where the world's signal
is lost (fast at s = 0.1, creeping at s = 0.02). **If each cell also regulates its own sensitivity towards a modest
level of activity (C275's self-balancing), do echoes get damped while the world's showings still get through, so that
learning holds over a longer run and at fast growth?**

## The change (only this)

C275's self-balancing, unchanged in form: each cell keeps a running average of how often it's on (rate 0.01 per sweep)
and moves its offset by speed × (average − target), within ±10; the offset is subtracted from its drive. **Speed 0.05**
(C277's working setting). Offsets and averages are the cells' own and carry across episodes (the substrate is rebuilt
each episode as routes change, so they are copied into it). Everything else is C285's.

## The arithmetic, done beforehand

- **The world's own level.** Each thing is one of the two shown in about 1 in 32 episodes; its 4 modules are held and,
  being fully wired, stay lit until the episode ends. So with no relay, a cell is on in about 1 in 32 of all sweeps:
  **about 0.03**. Relay raises that; the mean share of cells on over sweeps would grow with the echo.
- **Target 0.03 is the world's own level.** Cells lit only by the world average about the target and their offsets
  stay near zero; cells often lit by echoes as well run above it and become harder to light. A held module isn't
  affected while held (held cells don't decide), and a fully lit module's block gate has a margin of +7.5, far above
  any plausible offset, so the world's showings should still get through; echo arrives through bundle gates with a
  margin of +3 at best, so a rising offset of a few units should stop it.
- **The risk at the start.** At first, cells are on less than the target between their showings, so offsets drift
  down (cells easier to light): at speed 0.05 and an average 0.03 below target, about 0.0015 per sweep, so −1 to −2 over
  the first thousand sweeps. A bundle gate at rest (margin −3) would then sit at about −1.5, still quiet at temperature
  0.2 (chance per sweep about 0.0006). Lower than that, noise starts lighting cells and growth would link noise. A target
  set too high would push offsets down further.
- **So the target is mapped:** 0.03 (the world's level) in every arm, and, at s = 0.1 in the pairs arm, 0.015 and 0.06
  on either side.

## Arms (chosen beforehand)

Self-balancing **off** and **on (target 0.03)**, × pairs and no pairs (control), × **s = 0.02 and 0.1**: 8 runs. Plus
targets **0.015 and 0.06** at s = 0.1, pairs: 2 runs. **2,400 episodes** each (twice C285's), bare start, C285's world,
seeds and readings. The off runs repeat C285 over a longer run.

## Readings

As C285, every 200 episodes: share of slots full, modules lit per episode, failed share of tried bundles; plus the mean
offset and the share of cells on over sweeps. At 1,200 and at 2,400 episodes: routes by class (same thing, partner,
other) observed and expected by chance, and recall of partners against other things on the frozen wiring (offsets as
they stand).

## What counts as "something emerging" (set beforehand, in general terms)

With self-balancing on: modules lit per episode held near the shown 8 while routes grow; partner routes and recall at
2,400 episodes as strong as or stronger than at 1,200 (learning holding), where with it off they fade; learning holding
at s = 0.1 where C285 lost it. Also any failure, described: the world damped along with the echo (shown modules failing
to hold, partner recall falling), or noise woken (cells lighting on their own, growth linking noise).

## What was given by hand

C285's crutches; the regulator's rate (0.01), speed (0.05), bound (±10) and targets; 2,400 episodes.

## What might happen

My guess: with self-balancing at 0.03, relay stays much lower than without, and partner learning holds or strengthens at
2,400 episodes, at both growth rates; at 0.06, offsets drift down and noise or relay wins; at 0.015 the regulator may
also damp recall itself (recall is relay along learned routes, so a brake on relay is a brake on recall too). That last
tension is the open question: whether there's a target where echo is held down and recall still works. I'd put a clear
gain over self-balancing off, at s = 0.1, at about even odds.
