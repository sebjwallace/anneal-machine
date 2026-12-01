# C263 · Conserved activity: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration from the physics list (the owner chose it after C262).
No goal beyond seeing what happens.

## The physics it borrows from

Some quantities can't be made or destroyed, only moved: charge, mass, energy. A system where the thing that changes is
conserved behaves differently from one where it can appear and vanish freely. In a mixture of oil and water, for
instance, oil can't turn into water; it has to travel, so patches grow slower and by different routes than in a magnet,
where any spot can flip on its own. Whether the conserved thing can jump anywhere or only move to neighbours also
matters.

## The change

So far a cell comes on or goes off by its own drive, so the amount of activity is free. Caps (C246, C247) limited how
much could be on, but within the cap any cell could come on anywhere at once. Here **activity is conserved**: a fixed
number of tokens, a cell is on only while it holds one, and the only move is a token passing from an on cell to an off
cell. A move is chosen like a sweep's choice but between two cells: take a random token's cell a and a candidate cell b,
switch a off, work out both cells' drives (most open gate's margin, minus inhibition from non-partners within r), and
put the token on b with probability σ((drive b − drive a) / temperature), otherwise back on a. One sweep is one move
attempt per free token. Held (cued) cells keep their tokens and don't count among the free ones.

**Two kinds of movement:**

- **local**: b is a random cell within r of a (the token can only travel to neighbours);
- **global**: b is any cell on the sheet (the token can jump; this is close to a fixed-count cap).

**Three amounts:** 16, 64 and 256 free tokens (X's free cells number 32, so 16 can only half-complete it).

**Baseline:** the ordinary sheet (activity not conserved), starting from the same scattered cells.

## Setup

This folder's own copies of the lab and C255 to C262's sheet: 64 × 64 wrapping, 100 local memories of 48 in patches
of radius 8, gates within r = 4 (t 0.5), local inhibition between non-partners (β 1), temperature 0.25. Free tokens
start scattered at random across the sheet. 200 sweeps. 16 trials.

**Scenario 1, one cue.** X cued (16 cells from a corner). Readings at sweeps 10, 50 and 200: X's recall (its free
cells on); the share of free tokens within X's patch (radius 8 of its centre); strain on the whole sheet.

**Scenario 2, two cues far apart.** X and Y (centres at least 24 apart) both cued (16 each). Readings at 200: each one's
recall; how unevenly they're served (the bigger recall minus the smaller, per trial, averaged); the share of tokens near
either.

## What might happen

Global: tokens flow to wherever a cue makes drive high, so X completes as far as tokens allow, and elsewhere goes dark.
With two cues and too few tokens, it could split evenly or let one memory take all (whichever is ahead pulls harder,
rich get richer). Local: tokens have to walk to X, so completion is slow and drawn only from the surrounding area. The
neighbourhood around a recalled memory would empty out, a kind of shadow, and far-off tokens may never arrive,
getting stuck in small self-holding fragments (as C262's pokes left behind). With 256 tokens, more than the sheet's
memories can comfortably hold, the surplus has to sit somewhere, so I'd expect strain to rise, because tokens are
forced onto cells that are refused.
