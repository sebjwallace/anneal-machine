# C357 · The same plan every time: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-88. **Where it sits: objective** (a body plan: what a genome makes the same way every time).

## Question

C356: with smooth (exponential) forces and kinds on a ladder of reach, each world gathered into one or two bodies layered by kind (core, rings, sometimes a cap on one side). The owner recognised it as his
experiment from a year ago. Is it a **body plan**: does the same table (genome) give the same arrangement from different starting positions? And do more kinds give more layers or parts?

## Design

C356's exponential arm unchanged (plain particles, personal space −5 inside 0.035, all pairs, no cut-off, depth matched to the triangle, pair reach the geometric mean of the kinds' reaches, cap 3,000).

- **Four kinds** (reaches 0.3, 0.15, 0.075, 0.04; 100 each): C342's tables 1 to 4 (as C356); each table from **starts 1 to 4** (start 1 is C356's). 16 runs.
- **Six kinds** (reaches 0.3, 0.2, 0.13, 0.09, 0.06, 0.04; 60 each, 360 particles): tables drawn the same way (−1 to 1 plus 0.3, symmetric) from seeds 1 to 4; starts 1 to 4. 16 runs.

## Readings

The **main body**: largest single-link cluster at 0.05; its centre by circular mean. For each kind, over its members in the main body: **radius** (mean distance from the centre) and **offset** (length of the mean
vector from the centre to its members, divided by the main body's mean radius: about 0 for a centred layer or ring, high for a cap on one side).

- **Layer order**: kinds sorted by radius.
- **Repeatability** per table: mean Spearman correlation of the kinds' radii between every pair of starts (1 identical order, 0 unrelated); count of starts sharing the most common order.
- **Cap**: the kind with the largest offset, if that offset is at least 0.5; same cap kind across starts?
- Main body's share of all particles; close neighbours per particle (within 0.045; C356's cores looked over-packed).

## Predictions

- Four kinds: repeatability (mean Spearman) at least 0.8 in at least 3 of 4 tables; the same full order in at least 3 of 4 starts in at least 2 of 4 tables.
- Where a cap appears in at least 2 starts of a table, it is the same kind each time.
- Six kinds: mean Spearman at least 0.6 in at least 3 of 4 tables.
- Main body holds at least 60 % of particles in at least 12 of 16 four-kind runs.
