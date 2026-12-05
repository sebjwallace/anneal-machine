# C408 · Pulses instead of charges: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog: new paradigm (the owner's). **Where it sits: exploratory.**

## Question

The particle world so far organises by type-specific attraction and repulsion over long ranges (like charges). The owner: a different paradigm. Particles all mildly attract each other at short range, with a push for personal space, and **no forces by type**. Types are scattered at random. Cells of each type send out pulses; pulses make cells move. Can pulses alone, through cell movement, organise the tissue, and what shapes emerge?

## Design (a new minimal model)

- **Physics, type-blind**: cell size 1; repulsion below 1 (strength 1), mild attraction from 1 to 2 (peak 0.05) between every pair; overdamped motion. 600 cells, three types (200 each) scattered at random over a packed disc; settled for 300 steps before pulses start.
- **Pulses** (C405's channels): each type has its own channel; waves of different types pass through each other. A cell fires on one firing touching neighbour (closer than 1.4), rests 8 steps. Random starts: each cell begins a wave on its own type's channel at 2.5 × 10⁻⁴ per step (about one wave per type every 20 steps).
- **Relay**, two ways: **all** (every cell passes on every type's waves) and **own** (only cells of a wave's type pass it on: a wave travels only through connected cells of its type).
- **Movement**: a cell of type T, when a wave of its own type reaches it, steps towards where the wave came from (the neighbours that fired just before it): a force of 0.1 for 5 steps. (The response table here: each type drawn to its own pulses; other types' pulses ignored.)
- **Arms** (4,000 steps after settling, seeds 1 and 2): **own**, **all**, **scrambled** (all, with each cell's direction turned by its own fixed random angle), **no pulses**.

## Readings
- **Sorting**: share of a cell's touching neighbours of its own type, scaled so 0 is chance (1/3) and 1 is all own type.
- **Clumps**: connected groups (of at least 3) of one type, per type.
- **Shape**: the whole tissue's spread and outline (by eye).
- Pictures and videos, each type and its pulses in its own colour.

## Predictions
- **own**: sorting rises to at least 0.4; clumps per type fall to 5 or fewer.
- **all**: sorting rises, less than own (at least 0.2): a wave started anywhere reaches every cell, so the pull points to random places, but places with more cells of a type start more waves (a slow pull towards crowds).
- **scrambled, no pulses**: sorting stays below 0.1.
- The tissue stays in one piece in every arm (the type-blind attraction holds it).

## Part 2 (written after Part 1, before running Part 2)

Part 1: nothing changed in any arm (sorting stayed within 0.01 of the start). The crawl was too weak for the packed tissue: each wave moved a cell about 0.05 of its size against its neighbours' push, so cells could not squeeze past each other (cells moved under one cell size in 4,000 steps, in every arm; crawl events: own 5,700, all 60,500). One fix: a crawl comparable to the personal-space push: **force 0.5 for 10 steps** (Part 1: 0.1 for 5). Same arms and predictions.
