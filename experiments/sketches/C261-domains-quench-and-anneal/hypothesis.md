# C261 · Domains: quench and anneal: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration from the physics list (the owner chose heat first,
then heat with plasticity; domains was next). No goal beyond seeing what happens.

## The physics it borrows from

Cool a magnet suddenly from hot (a **quench**) and it doesn't line up all one way: patches (domains) line up locally,
each a different way, with walls between them. Over time the walls move and small domains are swallowed by big ones
(**coarsening**), with the wall length shrinking as a power of time; or, in a disordered material, the walls get stuck
and it freezes with walls left in (**pinning**, a glass). Cool it slowly instead (an **anneal**) and it ends with fewer,
bigger domains and fewer walls. The project's name comes from that second one.

## The setup

No new mechanism. This folder's own copies of the lab and the sheet: 64 × 64 wrapping, local memories of 48 cells in
patches of radius 8, gates within r = 4 (t 0.5), local inhibition between non-partners (β 1), as C255 to C260. No cues
at all: the sheet starts with **half its cells on at random** (a jumble), then runs 1024 sweeps.

The analogue of a wall here is strain: a cell called by its own memory but refused by a rival nearby that is on. The
analogue of a domain is an area held by memories that don't conflict.

**Two densities:** 100 memories (C255's sheet; most cells in one memory or none) and 300 (most cells in several).

**Four schedules (temperature over the 1024 sweeps):**

1. quench cold: 0.1 throughout;
2. quench: 0.25 throughout (the usual temperature);
3. quench warm: 0.5 throughout;
4. anneal: from 1.0 down to 0.1 in a straight line over the 1024 sweeps.

8 trials each (the same memories and starting jumble for every schedule in a trial).

## Readings (at sweeps 1, 4, 16, 64, 256 and 1024)

- **cells on**;
- **strain** (strained cells: free, off, a gate open, a rival on within r): the walls;
- **memories holding**: at least a quarter of their cells on (C255 to C260 recall at r = 4 sits near 27%, so half would
  rarely be met), and at least half on;
- **largest territory**: the largest group of holding memories joined by sharing cells (a holder sharing a cell with
  another holder joins its group), in memories;
- **switches** per sweep (still moving, or frozen).

Coarsening would look like strain falling steadily through the log-spaced times and territories growing; pinning like
strain flattening early with switching stopped; a warm quench may never settle (switching stays high). The anneal against
the cold quench, both ending at 0.1, is the classic comparison.

## What might happen

My guess: a cold quench freezes almost at once, with lots of strain left in, because memories are fixed in place on the
sheet (disorder) and a cell can only move by a whole memory's gates opening or closing. The anneal ends with less strain
and more memories holding. Whether there is any coarsening at all, with territories growing, I don't know: memories don't
move, so a territory can only grow by a neighbouring memory switching over to a compatible one. At 300 memories the
choices per area are greater, so more room for walls to move, or more conflict, either way.
