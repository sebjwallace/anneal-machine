# C255 · Travelling completion and competition: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, the owner's: completion that travels across the
sheet (C245) has met competition only as a cap applied after each sweep (C246, which stopped the leak and the front
together). It hasn't met competition as dynamics between memories: cells of one memory pushing off nearby cells of
another. What do travelling fronts do then, alone and when two meet?

## The change

**Local inhibition**, added to this folder's own copy of the gated substrate (tested): a cell loses β for every cell
that is on within the same radius r and is **not its partner** (not in any of its gates, and not holding it in theirs).
Cells that belong together don't inhibit each other; cells that don't, do. Strain comes back with it: a free cell whose
gate is open (called) but which is off with a rival on nearby (refused).

## Setup

This folder's own copies of the lab code and the sheet. 100 local memories of 48 cells; gates within r (t 0.5);
temperature 0.25; no tiring, no cap, no rhythm. r = 4 and 6 (C245's travelling band for local memories). Inhibition
β = 0 (none), 0.5, 1 and 2. 60 sweeps per trial, 20 trials.

**Part A, one front**: one memory, its corner third held (C245). Recall of the rest, near half and far half; sweeps to
nine tenths of the final recall; spill (cells on outside the memory, in memory-sizes); strain.

**Part B, two fronts meeting**: two memories whose patches overlap (centres 5 to 10 apart), each cued from its corner
furthest from the other, at the same moment, so their completions travel towards each other. For each: recall of its
far half (the side facing the other); in the stretch between them (cells of either memory within 8 of the other's
centre), the share held by each; strain, and where it sits: the average distance of strained cells from the point
halfway between the two centres, against that of all cells on.

## What might happen (written down so surprises can be seen)

- One front: inhibition from other memories' cells may trim the spill (C245's leak at r = 4) without stopping the front,
  since the memory's own cells don't inhibit each other. Or it may slow the front.
- Two fronts: they may stop where they meet with strain along the line, one may push into the other, or they may mix.
