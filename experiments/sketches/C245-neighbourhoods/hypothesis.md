# C245 · Neighbourhoods: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, agreed with the owner: give the substrate a shape,
so cells mostly connect to their neighbours, and watch how its behaviour changes as the neighbourhood radius grows from
very local to everything. No result is being sought.

## The change

Every substrate so far had no geometry: any cell could connect to any other. Here the cells sit on a **sheet**, 64 × 64
(4,096 cells), wrapping round at the edges so no cell sits at a border. A cell can only connect to cells within a
**radius r** of it. Everything else follows from that one change.

## Setup

This folder's own copies of the lab code: the seeded random generator and C244's gated substrate (`lab/`), used here as
one place holding one column of all 4,096 cells, so nothing excludes anything (exclusion set to 0). A sheet layout is
new (`sheet.js`).

- **Memories**: M memories of 48 cells each, stored by hand. Each cell of a memory gets one gate for it, holding the
  memory's other cells **within radius r** (C244's gates, opening at t = 0.5 with the same margin rule). A cell with no
  fellow member within r gets no gate for that memory: within this memory, it can't be called.
- **Two shapes of memory**: **scattered** (48 cells anywhere on the sheet) and **local** (48 cells within 8 cells of a
  centre point, a patch).
- **Radius r** = 1.5, 2, 3, 4, 6, 8, 12, 16, 24, and 46 (the whole sheet). **Load** M = 50 and 200.
- Temperature 0.25 (a fixed number, since gate sizes change a great deal with r), one cell at a time, as before.

No competition between cells is included: with one column and no exclusion there is nothing for a misfit to be refused
by, so strain can't be read here. That is a declared limit.

## Readings (50 trials per setting)

1. **Pieces**: how many separate connected pieces each memory falls into, counting a pair within r as connected, and
   the share of a memory's cells with no fellow member within r.
2. **Completion from a local cue**: the third of a memory's cells nearest to one of its cells, held for 60 sweeps. Read
   the share of the rest of the memory that comes on, separately for its near half and far half (by distance from the
   cue), and how many sweeps it takes to reach half and nine tenths of the final recall.
3. **Completion from a scattered cue**: a random third of the memory's cells, held 60 sweeps: share recalled.
4. **Spill**: cells on that belong to no memory being cued, per cell of the memory (activity spreading beyond it).

## What might happen (written down so surprises can be seen)

- Scattered memories should fall apart at small r: with 48 cells spread over 4,096, a cell has on average about one
  fellow member within r = 5. Below that, most of each memory is unreachable. Local memories should stay in one piece
  from about r = 3.
- With local memories and a small r, completion may have to travel step by step across the patch, so recall might take
  longer far from the cue than near it. As r grows, the whole memory could come on at once.
- Spill could grow with r and load, since larger neighbourhoods mean more memories sharing cells within reach. I don't
  know which way it goes.
