# C274 · Connections that grow: design and what might happen

Written before any code was run. Date: 2026-12-01. Backlog B-21, the owner's choice after C273, in which the most
striking architecture appeared in the wiring (connections sorting into two networks threaded through one space). Activity
and memory are still set aside: **what shapes of wiring emerge when connections grow by simple local rules, and do cells
become different kinds by how they're connected** (the agreed meaning of architecture: regions or parts that differ in
kind)? No outcome is aimed at. Wiring cost (B-22) stays parked.

This folder's own copy of the random generator; nothing else from the lab is needed.

## The growth

A 64 × 64 wrapping sheet of cells with no connections. Connections are added one at a time until there are 8 per cell
on average (32,768): each time, a random cell picks a partner within reach R (not itself, not one it already connects
to) and connects to it. How the partner is picked is the rule:

- **rich get richer** (strength α): a candidate's chance is in proportion to (connections it already receives + 1)^α.
  α = 0 is plain random (the control); higher α favours cells that are already popular more and more steeply.
- **limited supply** (cap C): a cell can receive at most C connections; once full, it can't be picked. None, or 32 (four
  times the average).

**Mapped (chosen beforehand):** α = 0, 0.5, 1, 1.5, 2; reach R = 4, 16, or the whole sheet; cap none or 32. 3 sheets
each. Connections run from the picking cell to the picked one; for paths and clustering they're treated as two-way.

## Readings

- **Inequality**: the most connections any cell receives; the share of all connections received by the top 1% of cells;
  cells receiving none.
- **Hubs**: cells receiving at least four times the average (32+); how many; whether they're evenly spaced (the
  strongest repeat in the map of hubs and its prominence, as before) — hubs at regular spacing would be wiring that
  differs in kind *and* lays out in space.
- **Hubs linking to hubs**: the share of connections from hubs that go to other hubs, against what their numbers alone
  would give (a "rich club" if higher).
- **Overall shape**: how clustered (share of a cell's partners that connect to each other, sampled) and how far apart
  cells are in steps (sampled), each against the plain random control at the same reach.

## What counts as "something emerging" (set beforehand, in general terms)

Cells splitting into kinds by their wiring (a clear group of hubs against the rest, not just a smooth spread); hubs laid
out regularly in space; hubs preferring (or avoiding) each other; whole regions differing in how they're wired; anything
else organised, described as seen.

## A viewer

Maps of how many connections each cell receives, for α 0, 1 and 2 at reach 4, α 2 at reach 4 with the cap, and α 2 at
reach 16 (chosen beforehand).

## What might happen

Across the whole sheet, rich get richer is known to give a few huge hubs and a long tail (α 1), or one cell taking almost
everything (α above 1). Limited to a local reach, a hub can only grow from its neighbourhood, so I'd expect many local
hubs, perhaps spaced out because neighbouring would-be hubs compete for the same pickers: a pattern like C271's spots,
but in wiring. The cap should spread popularity among more cells; with α high it might produce a flat layer of full cells
around each hub (a different kind again). Whether any of this gives regions that differ in kind rather than a smooth
spread of popularity, I don't know.
