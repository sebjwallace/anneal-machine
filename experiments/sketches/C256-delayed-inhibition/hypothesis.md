# C256 · Delayed inhibition: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, agreed with the owner after a question about brain
rhythms (alpha, gamma and so on). In brains, fast rhythms are thought to come from loops between exciting and
inhibiting cells, where inhibition arrives with a delay, overshoots, lets go and repeats. Every competition in these
experiments so far acted at once, within a sweep, so nothing could produce a rhythm of its own except slow tiring. Here
inhibition is given a delay, and we watch whether the substrate makes its own rhythms. Nothing sets a frequency.

## The change

**Delayed inhibition**, added to this folder's own copy of the gated substrate (tested): every cell keeps an inhibition
level that follows the number of active cells within its reach (radius r, **all** of them, its own memory's cells
included, as feedback inhibition in a brain is not choosy), but with a lag: after each sweep it moves a fraction 1/τ of
the way towards that number. τ = 1 is immediate; larger τ builds and fades more slowly. A cell loses β times its
inhibition level from its drive.

## Setup

This folder's own copies of the lab code and the sheet. 100 local memories of 48 cells, gates within r = 6 (t 0.5),
temperature 0.25, no tiring, no cap. 600 sweeps, read after 100. 10 trials.

**Part A, one memory**, its corner third held. β = 0.25, 0.5, 1; τ = 1, 2, 4, 8; and no inhibition. Readings: share
of the memory's free cells on; rhythm (first autocorrelation peak: its lag, the period, and its height, the strength);
spill.

**Part B, four memories and a slow wave.** Rule fixed before running: B uses the (β, τ) from Part A with the strongest
rhythm (highest average peak). Four memories sharing no cells, corners held, with and without C253's slow wave
(bias 1 × sin(2π × sweep / 60)). Readings: each memory's own rhythm (period, strength); locking to the slow wave and
the gap between memories' points in it (C253's measures); and **nesting**: whether the fast rhythm's swings are larger
at some points of the slow wave than others (the largest of six phase bins' average swing, over the average of all six).

## What might happen (written down so surprises can be seen)

- With τ = 1, inhibition acts at once and should just damp activity, perhaps to a steady level, with no rhythm.
- With a longer delay, a memory could overshoot: come on, build inhibition, be shut off, let inhibition fade, come back:
  a rhythm whose period grows with τ. Or the noise may smear it out.
- Strong β with a long τ might shut everything off for good.
