# C407 · Migration by pulses: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-116 (with C406). **Where it sits: exploratory.**

## Question

C406: tips steering by the arrival delays from the modules' pulses reach named places by shortest paths. C403 and C404: on the particle world's physics, crawling cells cannot move through the body; the body's forces hold them (the owner's idea: a cell that receives its signal lets go of its relationships and becomes free). Can a group of cells, once free, migrate through the living tissue to a place named by pulse delays?

## Design

- **Tissue and physics**: tissue 2 on the particle world's physics, unchanged (C403), except where a cell is **free**: a pair with exactly one free cell feels only contact repulsion (the free cell has let go of the others); free cells keep all their forces among themselves, so the group can hold together.
- **Pulses** (C405 channels) on the live tissue: touching neighbours rebuilt every 10 steps; 6 sources (the module centres other than the migrating one), each on its own channel, periods and phases as C405. Each cell keeps its latest delay per source (time from the source's last beat to its firing).
- **Migrants**: module 27's 24 cells (centre and wall). **Target**: the place named by the delays of the connected cell furthest from the module (at least 3 touching neighbours).
- **Seeking**: each step, a migrant looks at its touching neighbours' latest delays and crawls (force 0.02, as C403) towards the one whose delays are closest to the target's, if closer than its own.
- **Arms** (3,000 steps): **free and seeking**; **held and seeking** (no letting go); **free, not seeking** (control: do free cells drift?).

## Readings
- Distance from the migrants' centre to the target place (its starting position), start and end; share of migrants within 3 spacings of the target cell's present position.
- Whether the group holds together (median distance from the group's centre).
- Disturbance to the rest of the tissue (median movement of non-migrants).
- Pictures and a video.

## Predictions
- **Free and seeking**: the group's distance to the target falls by at least 50%, the group mostly together.
- **Held and seeking**: under 15% (the body holds it, as in C404).
- **Free, not seeking**: under 15%.

## Part 2 (written after Part 1, before running Part 2)

Part 1: letting go completely does not free the group to migrate: within 100 steps (before the target was even named) the free migrants were **squeezed out of the tissue** (their neighbours' contact pushes no longer balanced by any pull) and sat outside it, out of reach of the pulses, so they could not seek (distance +12%). Held and seeking: held in place (+1%), as C404. One fix: migrants **loosen** their grip instead of letting go: forces between a migrant and a non-migrant other than contact repulsion are scaled to **0.3** (arm **loose**). Arms: **loose and seeking**, **loose, not seeking** (control). Predictions as before: loose and seeking: distance to target down at least 50%; loose, not seeking: under 15%.
