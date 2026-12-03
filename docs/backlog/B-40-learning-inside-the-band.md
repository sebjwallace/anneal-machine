# B-40 · Learning inside the band

Status: **done** (C286: self-balancing at the world's own level held relay down and kept learning clean over 2,400
episodes and at fast growth; recall weaker but far more selective). Earlier: **partly done** (C285 used a bare, quiet start with co-activity growth: learning worked while the substrate was
quiet and faded as relay returned. Still open: keeping it quiet while it learns, such as growth that slows as activity
rises or self-balancing). Parked by: C284 (2 December 2026). Category: **developmental** (and parametrical). Where it sits:
**in between**.

## The question

C284: use-driven pruning (a route withers when its sender lit and its receiver didn't) left no trace of a world's
pairings, because at C283's balance most of what lit was relay, and a route that relays answers itself. **If the substrate
sits on the quiet side of its band, where a lit module seldom sets off others, does most of what lights come from the
world, and do partner routes then survive above chance?**

## What's known

C282: the every-size band at p 0.2 to 0.4; below it, activity stays home. C283: growth against pruning settles at the
band's upper edge (about 0.45 to 0.5 at slow growth). C284: at about 0.45, 8 shown modules lit about 43; partner routes
at chance.

## A starting design (a sketch, not binding)

C284's world, control and readings, with growth slower (s mapped down from 0.005 in even halvings, chosen beforehand),
and a second arm where growth slows as activity rises (a module sprouts less when many modules lit in the episode). Read
modules lit per episode alongside enrichment and recall.

## Builds on

C284's `lab/` and `run.js`.

## Watch out for

Slower growth means slower turnover: run long enough for slots to turn over several times. Keep the control. Partner
counts are small; consider more episodes or more things per module.
