# C482 · A row of outgrowths? Hypothesis

Date: 2026-12-06. The owner said run it, after C481.

## Why
C481: growth at the end of each module's wave gives one outgrowth per independent pacemaker, but on C375's 400-cell tissue only 2 of 7 or 8 modules stayed independent, so the body grew two outgrowths, not a row. C481's corollaries named two likely limits:
- **too few modules big enough to hold their own beat.** On C480's fixed 800-cell tissue, most modules kept their own beat.
- **nothing holds modules together while the body moves and grows.** Roles were labels only; every pair of cells was equally cohesive.

So, two changes, tested separately:
- **the 800-cell tissue** (13 and 9 modules);
- **module forces during growth:** C374's role program in the engine.

## Setup (C481 Part 2, except as stated)
- C375's 800-cell tissue, seeds 1 and 2, scaled into the engine (median nearest-neighbour distance 0.037). Kinds 0 core, 1 middle, 2 rim.
- C481's settling pull on loose cells (first 500 steps only).
- C480's charge per role. Signal reach 0.085, contact 0.05.
- C481's growth rule: each own beat grows one cell at the end of its module's wave. Daughters take the parent's kind and module.
- **Cap 1,400 cells** (600 births).

**Module forces** (arm `mod`). C374's role program is added on top of C462's cohesion, which stays on every pair:
- core–core +1, core–middle +0.5, core–rim −0.5, middle–middle +0.6, middle–rim +0.3, rim–rim +0.6;
- scaled by 0.25 (so a core pulling a core matches the cohesion's strength);
- each a hard-edged triangle from one C375 spacing (0.046 in engine units, 1.25 nearest-neighbour distances) to C374's reaches, 2.5 or 3 spacings (0.115 or 0.138).

The rim pushing cores is what keeps rim between modules. Born cells feel the same forces, by their kind.

**Pilot (looked at before the run, 2,000 steps, seed 1, rim 0.25).** At scale 0.25, the module forces squeezed the tissue: mean signal neighbours went to 31 (against 15 without), because many pulls reaching 2.5 to 3 spacings add up. Since the rim's relay was set for about 13 neighbours, the beat would change too. At 0.1: 19. **At 0.05: 16, close to the arm without forces. The run uses 0.05**, with core sets still intact (0.96). A first pilot also found a code slip (the cell cap set after it was read, so nothing grew); fixed.

## Arms
- `c0.25` (two seeds): rim 0.25, no module forces. C481's best arm on the bigger tissue.
- `c0.25-mod` (two seeds): rim 0.25, with module forces.
- `c1-mod`: one beat, with module forces. Control: expect one finger. (Seed 1 only: the machine has two cores and each run takes about 15 minutes.)
- `random-mod`: random place, with module forces. Control: expect round. (Seed 1 only.)
- 25,000 steps.

## Measures
As C481:
- own beats per module, and the number of modules pacing (over 100 own beats);
- births per module, and the module each born cell last fired for;
- outgrowths counted by eye on the end sheet;
- elongation.

Added: **modules intact at the end**, the share of each start module's core cells that still touch another core cell of the same module.

## Expectations
- `c0.25` (bigger tissue only): more pacemakers than C481's 2. Perhaps 3 to 5, with as many outgrowths.
- `c0.25-mod`: modules stay separate as the tissue moves, and more of them pace (5 or more). This is a row of outgrowths spaced around the body: the target and, if it holds in both seeds, the milestone.
- `c1-mod`: one finger. `random-mod`: round, perhaps lumpy from the module forces.
- **Risks:**
  - Module forces may sort the tissue (cores clumping, rim pushed out) rather than keep modules in place.
  - Growth may be so slow per module that 30,000 steps show only buds.
  - Core born cells joining the wrong module may fuse modules.
