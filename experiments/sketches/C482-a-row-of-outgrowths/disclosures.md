# C482 · Disclosures

## Crutches carried in
Everything in C481's disclosures:
- a snapshot tissue scaled into the engine;
- the settling pull on loose cells;
- parked cells for growth;
- daughters take the parent's kind and module;
- growth at the end of a module's wave;
- C480's charge per role.

## Crutches added
- **Module forces:** C374's role program as hard-edged triangles from one spacing to 2.5 or 3 spacings, at scale 0.05.
  - The scale was chosen from a pilot at 800 cells (0.25 gave 31 signal neighbours; 0.1 gave 19; 0.05 gave 16).
  - The pilot did not check density as the tissue grew. That was the mistake: by 1,400 cells the forces had squeezed the body (contact neighbours 20 to 37 against 6).
- **Cap 1,400 cells, 25,000 steps.** The controls (one beat, random) ran with seed 1 only: the machine has two cores and each run took about 10 to 15 minutes.

## Possibly faulty code or measures
- **A first pilot found a code slip:** the cell cap was set after the engine's cell count had been read, so nothing could grow. Fixed before the runs.
- **Own beats** on a squeezed tissue: with 20 to 37 contacts, kicks add up differently, so "pacing" counts are not comparable between arms with and without module forces.
- **Born-cell clusters** (`out-detail.txt`) join every born cell that touches another, so lobes around the surface merge into one or two clusters. Outgrowths are judged by eye.
- **The video** scales each panel to its own furthest cell (the factor is shown).

## Fit with the main line (genome → expression engine → phenotype)
- It fits as C481: the tissue moves and grows in the engine, and the forces, charge and growth are per-kind settings.
- It does not fit: the layout is loaded from C375, and module forces at a fixed strength don't suit a growing body.
