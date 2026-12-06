# C476 · Domains of rhythm: hypothesis

Date: 2026-12-05. Backlogs B-127 and B-128. The owner agreed to a shift of direction: from rhythm as what drives growth to rhythm as what divides a tissue into parts. This tests the principle, not details.

## Why
Today's growth experiments (C468 to C475) tied growth to the strongest heartbeat. The strongest wins wherever its waves reach (winner takes all), so the forms were novel but arbitrary and never repeated.

Modular structure needs many similar units, each holding its own patch. The pieces seen today:
- with weak passing on, several heartbeats coexist (C472, C473);
- seams lie where waves meet (C469);
- the beat can act as an identity (C471);
- waves can change cell types (C466).

The guess: **a broad tissue whose cells pass the beat on weakly splits into domains, each with its own heartbeat, tiling the tissue**: units, with seams as their borders. If so, domain size should be set by how far a beat carries, which is an intrinsic length. That gives regular sizes with irregular shapes.

## The setup
- **A broad tissue,** a disc of 600 cells, with C462 cohesion. No growth and no type changes.
- **Charge** as C463: gain, drain through touching cells, firing at 1, a rest of 40 steps, and a kick to touching cells.
- **Gain:**
  - 0.01, as before: only cells with 5 or fewer neighbours (rim cells) can fire on their own.
  - 0.013: inside cells, with 6 neighbours, can also fire on their own, just (their charge levels off at 1.08). Any cell not reached by a wave in time becomes a heartbeat.
- **A tiny spread in gain** between cells (±2%, fixed per cell, set by seed) breaks perfect symmetry, as real cells differ.
- **Kick** 0.08, 0.12 or 0.2.
- 20,000 steps, two seeds.

**Tracking domains.** Each firing is given the source that started its wave:
- a cell firing on its own starts its own source;
- a cell fired by kicks takes the source of the last cell that kicked it.

A cell's **domain**, over a 2,000-step window, is the source it fired for most often.

**Measures:**
- the number of domains (with 10 or more cells) and their sizes;
- **stability:** the share of cells whose domain is the same as in the window before;
- **seams:** the cells next to cells of another domain;
- whether domain size changes with the kick.

## Expectations
- **Gain 0.01:** sources are all on the rim. With a strong kick (0.2), one source drives the whole disc (one domain), as in C463 to C466. With weak kicks, a few rim sources, and the domains are wedges from the rim, not a tiling.
- **Gain 0.013, weak kick:** sources appear inside too. The disc **tiles into several domains of similar size,** fewer and bigger as the kick rises. The seams between them are where waves meet.
- **Stability:** a domain's source is the fastest cell in its patch, so it should hold: stable domains, with some drift at the seams.

## Doubts
- **Churn:** sources may come and go, so domains never settle.
- **Spirals:** weak conduction in a broad tissue can make spiral waves, a rotating wave that drives everything around it. That would give one rotating domain, not a tiling.

## Part 2 (written after Part 1, before Part 2 ran)
**What Part 1 found:**
- A broad tissue does split into domains of rhythm, but every source is on the rim. Even at gain 0.013 there were almost no sources inside (0 to 4 early, 0 to 1 later). The domains are wedges reaching in from the rim, not tiles.
- **Strong kick (0.2):** the domains merge into one by step 10,000 (winner takes all).
- **Weak kick (0.08):** 11 to 15 domains at first, coarsening to 6 or 7 that keep changing (only 20% to 69% of cells keep their domain between windows). With gain 0.01, part of the centre never fires.
- **Kick 0.12:** in one seed out of four, a stable partition of 5 domains held unchanged (gain 0.013, seed 2). Others merged or churned.
- Domain sizes are very uneven (10 to 330 cells), and the domain edges follow the packed lattice's 60° lines.
- Part 1 is kept in `part1/`.

**Why the rim wins:** a cell's charge drains through every touching cell, so rim cells (fewer neighbours) fill fastest. They are always the first heartbeats, and the inside never gets the chance to be a source. A tiling needs every place to have an equal chance.

**The one change:** the drain no longer depends on the number of neighbours. Every cell leaks at 0.012 × charge, the same as an inside cell before. With gain 0.013, every cell, rim or inside, levels off at 1.08 and can fire on its own. Only the ±2% spread in gain decides which cells are fastest. Everything else is as in Part 1. Gain 0.01 is dropped, since no cell could fire at it.

**Expectations:**
- Sources appear all over the tissue, at the locally fastest cells.
- **Weak kicks:** many small domains, more even in size, tiling the tissue.
- **Strong kicks:** fewer, bigger domains, or one.
- Domain size set by the kick.
- Stability may still be the problem: coarsening (the fastest source slowly taking over its neighbours' territory) or churn.

## Part 2, a follow-up sweep (written after Part 2's first runs, before the sweep ran)
**What Part 2 found:**
- With a flat leak, every arm gives a **stable tiling:** 12 to 19 domains, with sources inside as well as on the rim, unchanged from step 2,000 on.
- The partition is **identical for every kick** (0.06 to 0.2) within a seed.
- **My reading:** all cells rise together and sit close to the threshold when a wave reaches them, so any kick fires them. The domains are then set by which cells are fastest (the gain spread) and by how fast a wave travels, not by the kick.

**Sweep:** the gain spread at 0.5%, 1%, 4% and 8% (with 2% done), kick 0.12, two seeds. No other change. If domain size is set by the spread, fewer and larger domains should come with a smaller spread, since a small advantage leaves more time for a wave to reach far.
