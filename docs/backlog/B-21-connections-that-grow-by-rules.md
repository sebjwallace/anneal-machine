# B-21 · Connections that grow by simple rules

Status: **done** for rich-get-richer and a cap (C274: a strong pull splits cells into receivers and pure senders at short reach, a few giants at wide reach; no spatial pattern). Growing towards a signal and competition with pruning are still untried (see B-24). Parked by: the owner's architectural direction (after C272), alongside C273.

## The question

Leaving activity aside, what shapes of wiring (hubs, clusters joined by a few long links, tidy maps) emerge when
connections between cells grow by simple local rules: new links preferring cells that already have many; links growing
towards a signal released by other cells; links competing for a limited supply so only some survive?

## What's known

Nothing yet in this project. The owner's agreed definition of architecture: regions that differ in kind from each other,
not just in place (C271's spots were a pattern, not an architecture). In network science, "rich get richer" growth gives
hubs; competition for a limited supply refines wiring into maps.

## A starting design (a sketch, not binding)

A 64 × 64 sheet of cells with no connections; links added one at a time under each rule (and mixtures), with a reach
limit; read the spread of links per cell (hubs?), clustering, path lengths, whether regions of different wiring appear.
Map each rule's strength in even steps, chosen beforehand.

## Builds on

The sheet and lab from C273 (or C271); no activity needed.

## Watch out for

Map, don't tune; say how wide any band is where structure appears. Keep "architecture" to the agreed meaning.
