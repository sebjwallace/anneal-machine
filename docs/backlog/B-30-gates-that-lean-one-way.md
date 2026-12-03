# B-30 · Gates that lean one way

Status: **parked**. Parked by: proposed by Claude at the owner's request (2 December 2026), from examples of how
structure in brains changes collective dynamics. Category: **structural**. Where it sits: **exploratory**.

## The question

Every gate on the sheet so far has been even-handed: a member's gate holds its fellow members within a reach, the same
distance in every direction. **What happens when gates lean one way, holding more of the members ahead of a cell than
behind it?** Does a released memory travel instead of latching or going dark (C269)? Does the circulation of C277 take on
a direction? Or does the lean just pile activity up at one edge?

## Where the idea comes from

In the fly's head-direction system, a ring of cells holds a bump of activity in place; when the connections are made
slightly lopsided (one side pushed harder than the other), the bump moves around the ring instead of staying put.
Lopsided wiring turns a state that holds into a state that moves. More generally, connections that aren't the same both
ways can make a network briefly amplify a pattern and let it fade, rather than settle into it. Neither has been tried
here: no hypothesis in the project mentions a lean or one-way lopsidedness in the sheet's gates.

## What's known

C245: on a sheet, reach decides between flood, completion that travels outwards from a held cue, and a floor. C255:
travelling completion stays clean with rivalry. C269: a released memory latches (untired) or goes dark (tired); a lone
memory is a timer. C277: with rivalry and self-balancing, memories circulate with no cue, with no known order (B-26).
The AMP direction has all bonds directed, but the lab sheet's gates have stayed even-handed.

## A starting design (a sketch, not binding)

Each member's gate holds fellow members within the reach, but its window is shifted by s cells along one direction (or
members ahead count fully and those behind count at a share). Map s (or the share) in even steps chosen beforehand, from
0 (today's) to about half the reach. Three settings, one at a time: a single memory flashed and released (C269's setup);
a chain of overlapping memories with the lean running along it (with B-08); C277's circulating sheet with every memory
leaning the same way, then each memory leaning a random way. Readings: the centre of the lit cells over time (does it
move, how fast, does it wrap or stop), its shape, and run labels fixed beforehand (latched, dark, travelling, still).

## Builds on

C269 (lab and sheet, Part 3's `map.js`) and C277 (lab with the per-cell offset, `run.js`, `make-viewer.js`), copied into
the new experiment's own folder.

## Watch out for

Gates belong to a memory's own members, so activity can only move within that memory's cells: on a lone memory, a lean
may show up as a pile at one edge rather than travel. Say which it is. Travel across the sheet probably needs memories
that overlap (the chain). Map, don't tune; held cues drive rhythm (C269), so flash and release.
