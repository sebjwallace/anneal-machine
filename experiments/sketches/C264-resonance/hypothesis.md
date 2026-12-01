# C264 · Resonance: design and what might happen

Written before any code was run. Date: 2026-12-01. The last of the physics list (the owner chose it after C263). No goal
beyond seeing what happens.

## The physics it borrows from

Anything with a natural rhythm (a swing, a wine glass, a bridge) answers most strongly when pushed at that same
rhythm: push a swing at the right moment each time and small pushes build big swings; push at the wrong rhythm and they
mostly cancel. Plot the response against the pushing rhythm and you get a peak at the natural one: a **resonance
curve**. A related thing happens with things that keep their own beat (a pendulum clock, fireflies): pushed near their
own rhythm they give it up and take the push's (**entrainment**), but only within a range around their own, wider for
stronger pushes.

## What already exists here

A memory whose cells tire blinks as one at a rhythm of its own, faster for faster tiring (C249: gated memory, rates 1,
2, 4 gave periods of about 73, 56, 47 sweeps). A background rhythm (a sine wave added to every cell's drive, C253)
locked tiring memories when weak and slow. Nothing yet has compared the pushing rhythm against the memory's own.

## The setup

No new mechanism. This folder's own copies of the lab and the sheet, set up as C253: 64 × 64 wrapping, 100 local memories
of 48, gates within r = 8 (t 0.5), temperature 0.25, no inhibition, no cap. One memory cued (16 cells from a corner
held). Tiring on every free cell (recovery 0.95), at two rates: **1 and 4** (two different natural rhythms).

**Natural rhythm first:** with no push, 1,200 sweeps (the first 200 not read), the memory's own period, from the peak of
the autocorrelation of its activity (share of its free cells on).

**Then the push:** bias = A × sin(2π × sweep / P) added to every free cell, at **A = 0.5 and 1** (weak), and P = 12, 18,
24, 32, 40, 48, 56, 64, 80, 96, 128, 192 sweeps. 6 trials each (the same memory, cue and random draws per trial across
pushes).

## Readings (over the 1,000 read sweeps)

- **response**: how strongly the memory's activity swings at the pushing rhythm (the size of its component at period P,
  as a share of full on-to-off swinging); the same measured with no push at each P is the floor;
- **its period** under the push (autocorrelation peak), against its own and against P: entrained if within 10% of P;
- how much it's on.

A resonance would be a response peak at P near the memory's own period, the peak moving with the tiring rate.
Entrainment would show as its period matching P over a range around its own, wider at A = 1.

## What might happen

A blinking memory is not a swing: it's a relaxation oscillator (it charges up tiredness, then snaps off, then recovers and
snaps back on), and those tend to entrain readily but don't show a sharp resonance peak. My guess: the response will
grow as P gets slower without a clear peak (slow pushes just switch it on and off each cycle), entrainment within a band
around its own period, and pushes faster than its own rhythm doing little. Another possibility is locking at simple
ratios (one blink every two pushes) when the push is fast, which shows as its period at twice P.
