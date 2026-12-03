# B-34 · Random wiring with a thin layer of memories

Status: **parked**. Parked by: proposed by Claude at the owner's request (2 December 2026), from examples of how
structure in brains changes collective dynamics. Category: **structural**. Where it sits: **exploratory**.

## The question

Every sheet so far starts empty of connections and gets its structure from memories (or from growth rules, C274). **What
life does a sheet have when every cell is wired at random to some others, with no memories at all?** And then, when a
few memories are laid on top as a thin layer of structure, does that ongoing activity fall into them, visit them in turn,
or ignore them? How much structure does it take before the memories shape what the sheet does?

## Where the idea comes from

A randomly wired network of excitation and inhibition in balance isn't silent: it has an ongoing, irregular life of its
own, close to chaotic. Theory shows that adding a small, structured part on top of the random wiring (far fewer
connections than the random part) is enough to carve a few slow, steady directions out of that restless activity, which
the network then follows. Structure may matter less by how much of it there is than by its shape.

## What's known

F-02: the substrate's own life. C269 Part 3 glimpsed circulation in a narrow band; C277 made it robust with rivalry and
self-balancing, visiting 50 to 88 of 100 memories in 1,000 sweeps. But there, the memories are all the structure there
is. C223 used random wiring only as a starting point for codes. No sheet has had a random background of its own.

## A starting design (a sketch, not binding)

Part 1: no memories. Each cell gets k connections to random cells (within a reach, and in a second arm anywhere on the
sheet), with rivalry and self-balancing as in C277. Map k and the connections' strength in steps chosen beforehand; label
runs as C277 does (latched, dark, swinging, circulating, still) and describe what moves. Part 2: on the setting(s) that
had a life of their own, lay 5, 20 and 100 memories on top, at a few strengths relative to the random wiring. Readings:
how often each memory is lit, how long it stays, whether memories are visited in turn; a flashed cue (does it hold, and
does the background pull it away); a comparison with C277's sheet of memories alone.

## Builds on

C277's lab (with the per-cell offset), `run.js`, `make-viewer.js`; C223's random wiring. Copied into the new experiment's
own folder.

## Watch out for

Random wiring is likely to flood or die at most settings: that's the map, report it. Say what's given by hand (k, the
strengths). Map, don't tune.
