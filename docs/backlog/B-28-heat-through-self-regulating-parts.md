# B-28 · Heat through self-regulating parts

Status: **parked**. Parked by: the owner's homeostatic picture, after C277 (1 December 2026).

## The question

In the owner's picture ([regulators and heat](../theories/regulators-and-heat.md)), a part out of its stasis is heat, and
the heat spreads to the parts it's connected to, which react to get back to their own stasis, until the whole settles.
On a substrate that keeps its own balance (C277's circulating sheet), **what does a disturbance do?** Knock one region out
of balance (flood it or silence it, briefly) and watch: does it spread to neighbours and fade as each part returns to its
set point, ripple outwards, get absorbed locally, or tip the whole substrate into something new?

## What's known

C275: after a whole-sheet wipe or flood, a self-balancing sheet with rivalry came back to its balance (within a few
hundred sweeps). C277: a sheet of memories with rivalry and fast self-balancing circulates with no cue. Nobody has yet
disturbed part of a balanced substrate and watched how far, how fast and in what shape the disturbance travels.

## A starting design (a sketch, not binding)

C277's circulating sheet (rivalry 0.5, target 0.2, speed 0.05). After it settles, flood or silence a patch (radius 4, 8,
12) for a few sweeps; record activity and offsets over time by distance from the patch; read how far the disturbance
reaches, how long each ring takes to return, and whether the circulation afterwards is the same or different. A viewer.

## Builds on

C277's lab, `run.js` and `make-viewer.js`.

## Watch out for

Pure exploration: describe the shape of the response, don't aim for one. Compare with the same disturbance without
self-balancing.
