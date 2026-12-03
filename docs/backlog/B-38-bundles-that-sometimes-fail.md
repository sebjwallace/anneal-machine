# B-38 · Bundles that sometimes fail

Status: **done** (C282, 2 December 2026: with each bundle present with chance p, a band of every-size avalanches from
p = 0.2 to 0.4, the same at two temperatures; rivalry stretched it. Follow-ups in C282's findings and corollaries). Parked by: C281 Part 3 (2 December 2026). Category: **structural** (and parametrical). Where it sits:
**exploratory**.

## The question

In C281 Part 3 a bundle of 6 links needing 3 relays almost certainly once its source module is lit, so activity either
stays in the poked module or runs everywhere it can reach: all or nothing. In brain models, the stretched edge between
dying out and spreading comes from links between modules that are weak or unreliable, so activity sometimes crosses and
sometimes doesn't. **What happens when relay along a bundle becomes chancy: do avalanches of every size appear, and
over how wide a stretch of settings?**

## What's known

C281 Parts 1 to 3: scattered links never relay; bundles of 6 always do. Nothing between has been tried.

## A starting design (a sketch, not binding)

C281 Part 3's arm N with the bundle made less certain, one way at a time, each mapped in even steps chosen beforehand:
fewer links per bundle (6, 5, 4, 3, 2), or the bundle gate needing a larger share of its members, or each bundle link
present only with some chance. Readings and band as C281; the same with the scattered arm (O) as a comparison.

## Builds on

C281's `lab/`, `run-part3.js`, `band.js`.

## Watch out for

Map, don't tune; don't adjust towards a broad spread. Watch that resting excitability changes with the bundle gate's size
(a small gate lights from noise more easily): do the arithmetic before running.
