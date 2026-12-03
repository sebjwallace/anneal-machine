# B-35 · Modules inside modules

Status: **taken** (C281, 2 December 2026, three parts). Part 1, one pooled gate per cell: nothing spread in any arm.
Part 2, near and far gates: modules lit and held but never relayed. Part 3, links between modules bundled or scattered:
bundled links relayed (all or nothing: a poke fizzled or lit a third of the sheet) and scattered ones didn't; relay plus
rivalry left a spaced pattern of active modules. No band in any part. Open: a finer map where the bundled web turns
self-igniting (0.6 to 0.7), bundles that sometimes fail, and whether the hierarchy of bundles matters. Parked by: proposed by Claude at the owner's request (2 December 2026), from examples of how
structure in brains changes collective dynamics. Category: **architectural**. Where it sits: **exploratory**.

## The question

Across the arc, interesting behaviour lived in narrow bands (avalanches, circulation, spots, kinds), found only by mapping
(the theory note *living in the balance*). **Does wiring arranged as modules inside modules (dense clusters, grouped into
looser clusters, grouped again) make those bands wider?** With the same number of connections arranged flat for
comparison.

## Where the idea comes from

Brain wiring is modular at many scales: small clusters, inside areas, inside systems. In models, activity on flat wiring
sits on a knife-edge between dying out and spreading everywhere; on wiring of modules inside modules, that edge stretches
into a broad stretch of settings where activity of every size happens (sometimes called a Griffiths phase). Structure
there buys robustness of a regime, without anything fine-tuning it.

## What's known

C262 Part 2: avalanches of every size appeared only in a band around temperature 0.2 to 0.25 on a dense sheet (none at
300 memories). C269 Part 3 and C277: circulation in a narrow band of tiring without self-balancing, robust with it.
C275: self-balancing finds and holds bands by itself. B-22 asks how modules might form (wiring cost); this item asks what
modules do once they're there. Whether structure can widen a band, as self-balancing does for activity, is untested.

## A starting design (a sketch, not binding)

Build the wiring in levels: small blocks of cells wired densely within, blocks grouped in fours with sparser links,
groups grouped again, for three or four levels. Second arm: the same number of connections, laid flat (random within a
reach). Run both through the same maps, steps chosen beforehand: C262 Part 2's avalanche reading over temperature; C277's
circulation labels over tiring, without self-balancing. Readings: how wide the band is on each arm, and what activity
looks like within it (does it stay inside modules, jump between them).

## Builds on

C262 (lab, sheet and `temperature.js`), C269 Part 3 and C277 for circulation. Copied into the new experiment's own folder.

## Watch out for

Don't tune towards a power law; report whatever spread of sizes appears (B-09's warning). The module sizes and the link
densities at each level are given by hand; map a couple of choices. Compare arms at identical steps only.
