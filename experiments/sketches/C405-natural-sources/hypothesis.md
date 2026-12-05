# C405 · Natural sources: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-111, B-118. **Where it sits: exploratory.**

## Question

The owner: C403 and C404 put pacemakers at arbitrary places on the tissue's edge. Are there natural places for pulses to start, and what do several sources look like spreading through the tissue at once, each in its own colour? Waves of one kind cancel where they meet: is there a kind that does not? Underneath: parts of the tissue talking to each other, a first step towards pulses as signals that could guide wiring or migration.

## Natural sources

The settled tissue has two kinds of repeated unit made by the genome: **7 modules** (each a centre surrounded by a wall) and **24 ring compartments** in the core. Their centres are natural places for sources: each is a distinct, genome-made place, and each unit can keep its own beat.
- Each source (all the centre cells of a module, or all the cells of a ring compartment) fires together on its own period, drawn at random between 60 and 120 steps, with a random start; no hand placement.

## Design

The settled tissue 2 (positions fixed: nothing moves in this experiment, so the physics is not run), touching neighbours within 1.5 × spacing, firing on one firing neighbour, rest 8 steps (C401). 3,000 steps.
- **Shared** (one kind of wave): every cell has one firing state; a firing cell takes the source of the neighbours that set it off (the majority). Waves from different sources cancel where they meet.
- **Channels** (waves that pass through each other): every cell has a separate firing state for each source, as if each source used its own signal; waves of different sources cross without cancelling; only a source's own waves meet and cancel.
- **Arms**: modules as sources (7) and ring compartments as sources (24), each shared and channels.

## Readings
- **Territory**: each cell's majority source among its firings in the last 500 steps; share of the connected tissue held by each source. Fastest source's share.
- **Reach** (channels): share of connected cells each source's waves reach.
- **A map in the arrival times** (channels): each cell's list of first-arrival times from every source; for each cell, the nearest other cell in that list (by arrival times); the cell is "located" if that nearest cell lies within 2 spacings of it.
- Videos with cells lit in their source's colour.

## Predictions
- **Shared**: the fastest source takes over most of the tissue (the classic result in excitable media: the highest-frequency pacemaker wins): its territory is at least 60% of the connected tissue with modules as sources; slower sources keep only their own patch.
- **Channels**: every source reaches at least 95% of the connected tissue; arrival times locate at least 80% of cells with modules as sources, and at least 95% with ring compartments.
