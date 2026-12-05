# C419 · Settling: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-121, B-120. **Where it sits: exploratory.** On the main line (C417's route).

## Question

The owner: what if some cells stop reacting to the pulses? If everything stays reactive, everything keeps moving; if cells settle and stop reacting, form settles there while other parts keep moving: a balance between settled and unsettled. C417 found exactly that problem: pulse-made groups (state from wave timing, a push between states) never separate, because a moving cell keeps changing its state. If cells stop listening after a while, their state is fixed: they carry their group with them, and the push should separate the groups along the lines the waves drew.

## Design

C417 Part 2 exactly (one-kind tissue, type-blind cohesion, a blend push between states, engine-expressed, world radius 2.0, tissue started in a disc of radius 1.05; state from wave timing: first half of the cycle 1, second half 0), plus **settling**: a cell stops reacting (its state stays where it is) once it has heard a set number of waves. Settled cells still pass waves on (the tissue still conducts). 6,000 pulse steps.
- **Arms** (target: a central pacemaker every 30 steps; spiral: C416's rotating wave), seeds 1 and 2:
  - **all settle**: every cell settles after hearing 60 waves (target: about step 1,800; spiral, period about 14: about step 840).
  - **some settle**: each cell settles after its own number of waves, drawn between 30 and 300 (settled and unsettled cells side by side for much of the run).
  - **never settle**: C417's runs (the reference; not rerun).

## Readings
- **Pieces** (separate groups of at least 5 cells), **grouping** (share of neighbours in the same state), share settled at the end.
- Pictures and videos.

## Predictions
- **all settle**: the groups separate: target at least 3 pieces (rings or arcs), spiral at least 2 pieces (strips).
- **some settle**: fewer pieces than all settle, more than never (C417: 1).
- Grouping at least C417's (0.90) in every arm.
