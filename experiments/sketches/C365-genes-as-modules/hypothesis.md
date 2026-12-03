# C365 · Genes as modules: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-88, B-89 (and the owner's new idea: programming the genome). **Where it sits: objective.**

## Question

The owner: a structure we like can be encoded as a **gene** and placed in a genome; genes can be **composed**, one inside another, even the **same one at different scales** (self-similarity). Programming the
genome. First test: package a body plan as a module, and run **a small copy of it inside itself**. Does the small copy come out with the same plan?

## Design

**Module format** (`modules/*.json`): name; kinds (4); count per kind; reaches; the pair table (strength per pair); force shape (exponential, depth matched, C356); personal space (strength 5, radius 0.035); steps (3,000);
the length scale it was found at (1: a unit world). Two modules from C357: `body-t4` (table 4: blue core, green and red rings, yellow cap) and `body-t2` (table 2: a four-layer onion, sometimes with a side lobe).

**Scaling rule**: to run a module at scale λ, every length (reaches, personal-space radius, starting spread) is multiplied by λ and every force by λ; in the module's own units nothing changes (x' = λx, F' = λF gives
the same motion relative to its size). Counts unchanged (400).

**Levels**: level 1 is the module at λ 1 (C357, start 1), frozen, passive. Level 2 is the same module at a smaller λ, its 400 particles starting at random inside a space, run for 3,000 steps. Arms:
- **free**: λ 0.25, in open space (no level 1; started at random within a square of side 0.25, not wrapped): does scaling itself preserve the plan?
- **inside core**: confined to level 1's core compartment (C361 Part 2's closed regions: nearest parent of the core kind, within 0.02); λ chosen so the module's natural radius fills 80 % of the compartment's radius.
- **inside body**: confined to the whole level-1 body (within 0.02 of any parent); λ for 80 % of the body's radius.

Two modules × three arms × starts 1 and 2 = 12 runs.

## Readings

Level 2's layer order: each kind's mean distance from the level-2 particles' centre; **self-similarity** = Spearman between level 2's kind radii and level 1's; the cap kind (largest offset, C357) at each level.

## Predictions

- Free: Spearman at least 0.8 in every run (the scaling rule preserves the plan).
- Inside body: at least 0.8 in at least 3 of 4 runs.
- Inside core: at least 0.8 in at least 2 of 4 runs (a tight compartment may distort the plan).
- Where level 1 has a cap (offset at least 0.5), level 2 has the same cap kind in at least half the runs.
