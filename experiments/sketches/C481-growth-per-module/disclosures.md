# C481 · Disclosures

## Crutches carried in
- C375's tissue as a snapshot scaled into the engine's units (median nearest-neighbour distance 0.037). Roles are labels the cells keep: no module forces hold modules together during growth; every pair is equally cohesive.
- C480's charge per role (rim below threshold), conduction per role.
- Growth by parking unborn cells out of reach (the engine has a fixed number of cells), as in C468. Cap 800 cells.
- Daughters take the parent's kind and module.

## Crutches added
- **Part 2: a settling pull.** During the 500 settling steps only, loose cells (fewer than 3 in contact) are pulled towards the centre at 0.03 so the halo joins the body. Pilot 1, which pulled every cell, squeezed the body (mean neighbours 38) and was not used. The pull is off for the whole run.
- **Growth goes to the end of a module's wave**, not to the pacemaker (which has no room in the middle of its module). This is a different rule from C468's pacemaker arm, closer to its wave-end arm.

## Possibly faulty code or measures
- **Own beats** count firings with no kick in the 5 steps before. On a moving tissue, a cell whose neighbours moved away can fire on its own once, so small counts (under 40) may not be real pacemakers.
- **The outgrowth-peak reading** (24 sectors around the starting centre) didn't match what the pictures show: long fingers fill one or two sectors, lobes several. Outgrowths are counted by eye in the findings.
- **Births per module** are credited to the dividing cell's start module, not to the module whose wave chose it. `out-detail.txt` gives both.
- Signal reach 0.085 gives mean neighbours 15.5 and 16.1, a little above C480's 12.5.

## Fit with the main line (genome → expression engine → phenotype)
- It fits better than C479 and C480: the tissue moves and grows in the expression engine, and the charge per role, conduction per role and growth rule are all per-kind settings a genome could carry.
- It does not fit fully: the starting layout is loaded from C375's separate run, the charge and growth run in the engine's external hook, and growth uses parked cells.
