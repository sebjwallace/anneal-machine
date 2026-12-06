# C490 · Forces within each unit: hypothesis

Date: 2026-12-06. The owner said go, after C489.

## Why
C489:
- **Commitment worked.** A cell fixes its kind once the beat has given the same reading 8 times running. Kinds stop bubbling (0.04 switches per cell per 10,000 steps against 2.4), and units and form stay as C486.
- **The body-wide force table failed.** It sorted the whole body by kind into one crushed disc and pushed the cores out. In checkpoint 19 the whole body was one unit, so sorting the whole body was the plan. Here the units come from the beat, and a body-wide table overrides them. Its pulls also ran away as density rose.

So the physics comes back with a **per-unit job**: forces only between cells of the same unit. Each unit is pulled into a ball. The body's form should then come from those balls packing against each other: lobes from forces, not growth tricks.

## The world: C489's commit arm
C486's growing body:
- 40 to 600 cells, even paces, hold-off reach R 0.3, waves fade after 8 relays;
- growth at the region's last wave end;
- kind from the beat's delay, **committed** after 8 identical readings;
- C486's strong stickiness by kind on every pair (core–core 0.7, core–middle 0.3, core–rim 0, others 0.25).

## The change: pulls within each unit
- **Same unit:** two cells belong to the same unit if they last fired in the same wave (the same pacemaker source). Each cycle a territory fires as one wave, so this tracks the units the beat makes.
- **Pulls:** smooth exponential pulls (the engine's shape) between same-unit cells, by kind, with C489's ladder of reach (core 0.06, middle 0.1, rim 0.16):
  - core–core 1, core–middle 0.5, middle–middle 0.3, middle–rim 0.2, rim–rim 0.2;
  - **core–rim 0** (no pushes, C489's lesson);
  - strength 0.05 (C489's), and computed only within units.
- **Pulls act only between cells not already touching** (distance over 0.05). They gather a unit's cells into contact but never press touching cells together, so the summed pull can't crush the body (C489's runaway). Personal space still pushes below 0.035.
- **Arm "apart":** also, rim cells of *different* units push each other gently: −0.1, hard-edged, from 0.035 to 0.1. Neighbouring units' rims then lean away from each other, which could open creases between units.

## Arms (two seeds each)
- **commit:** C489's commit arm (control).
- **within:** commit plus pulls within each unit.
- **apart:** within, plus rims of different units pushing apart.

## Measures (as C489)
- Units and cells per unit.
- Core compactness.
- **Mean contacts** (crush check: should stay near 6 to 7).
- **Solidity** (body area over convex hull area; lower means more lobed).
- Elongation, kind switches, share committed; lobes by eye; sheets and a video coloured by kind.

## Expectations
- **within:** each unit a compact ball (core inside, ring, rim outside it), units bulging at the surface, solidity below commit's (0.83 to 0.85), contacts 6 to 8.
- **apart:** clearer creases between units: lobes, one per unit, solidity lower again.
- **Risks:**
  - Same-unit membership flickers at unit edges, where two units' waves meet, so edge cells switch which unit pulls them.
  - Pulls may round off the body rather than lobing it, if units pack tightly.
  - The rim push may tear the body apart at unit seams.
