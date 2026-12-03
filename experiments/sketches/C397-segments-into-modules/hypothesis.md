# C397 · Segments into modules: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-107. **Where it sits: exploratory.**

## Question

C396: a coupled clock and a front lay down regular segments (frozen first half of the cycle, then second half), of length speed × period. So far the segments are only colours: cells do nothing with them. Make each segment a module: the frozen **first half becomes core**, the **second half border**, and the roles change how cells stick (differential adhesion, as in C375's role program, here only by adhesion). Does the strand become a chain of modules, one core per tick, separated by borders?

## Design

C396's model and settings (strand 6 wide, tail speed 0.02, front about 8.5 cells behind the tail), plus **roles** once a cell freezes:
- core–core adhesion 0.4, border–border 0.2, core–border 0.05 (unfrozen cells and any pair with an unfrozen cell: C396's 0.2). Repulsion unchanged.
- Arms: **roles on**, periods 300 and 600, coupling 0.05; **roles off** (C396's runs, rerun); **roles on, no coupling** (period 300, K 0): can sorting rescue a ragged clock? Seeds 1, 2. 1,500 extra steps after growth stops, as C396.

## Readings (stripes or modules between 20 and 85 cells along, as C396's trimmed reading)
- **Core modules**: connected patches of core cells (at least 3 cells); count against ticks in the window (65 / (speed × period): about 10.8 and 5.4).
- **Sorting**: share of each frozen cell's 6 nearest frozen neighbours with its own role.
- **Gaps**: whether the strand opens at borders (strand pieces: connected groups of all cells).
- Pictures, and a video of one growth.

## Predictions
- Roles on, coupled: one core module per tick (count within 1 of the expected, both periods); sorting higher than roles off by at least 0.05.
- Boundaries between core and border straighten (by eye); the strand stays in one piece (weak but nonzero core–border adhesion).
- Roles on, no coupling: sorting rises over roles off, but modules still do not match the ticks (count off by more than 2): sorting cleans boundaries, it cannot repair a broken clock.
