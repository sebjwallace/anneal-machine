# C361 · Compartments: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-88, B-72, B-89. **Where it sits: objective** (the owner's design: a frozen body becomes compartments; children live in their own small worlds).

## Question

C359: children seeded next to frozen parents, held by a soft pull, patterned their regions, but some wandered out and the parents kept acting. The owner: when the body freezes, its parents become **passive** walls;
children are spawned at the **same positions and count** as the parents, are **of different kinds**, and are **bounded** to their parent's region; children in different regions **do not interact**: each region is
its own small world. What do the compartments make?

## Design

- **Phase one**: C357's four-kind exponential body (tables 2 and 4, start 1, 3,000 steps), then every parent freezes and becomes passive (no forces).
- **Compartments**: region k is all the space whose nearest frozen parent is of kind k (so the green ring's compartment is exactly where the green parents sit). A child of region k may move only within it: a step
  that would take it to a point whose nearest parent is of another kind is refused (the child stays and its velocity is set to zero).
- **Children**: one per parent, at the parent's exact position; within each region, children cycle through **three child kinds** (equal mix). Each region has **its own child table** (3 × 3, symmetric, −1 to 1
  plus 0.3, drawn from the body table's seed and the region), so each compartment runs its own rules.
- **Child forces** (only between children of the same region): personal space linear −5 inside 0.01, plus by arm: **hard** (triangle over 0.01 to 0.04, C337), **smooth** (exponential, reach 0.04, depth matched,
  C356), **control** (personal space only). C319's motion; 2,000 steps.

3 arms × 2 tables = 6 runs.

## Arithmetic

- Parents sit about 0.013 apart (C357's packing); children at the same density with personal space 0.01 will spread to fill their compartment evenly.
- Hard: within each compartment, kinds that attract form spots or bands, kinds that repel separate; small compartments (the cap, a ring a few particles thick) constrain patterns to their shape.
- Smooth: each compartment sorts into a few large domains (its own small body plan, shaped by the compartment).
- Control: an even fill (the compartment's shape, uniformly).

## Readings

Per compartment (8 per table: 4 regions × 2 tables): children (count), whether any left (should be 0 by construction), **own-kind share** of close child neighbours (within 0.02; 1/3 for random mixing), **domains**
(own-kind single-link clusters at 0.02 of at least 3, per child kind), nearest spacing variation (control: low). Pictures: parents as faint boundary marks, children bright by kind.

## Predictions

- No child outside its compartment at the end (every run).
- Hard: own-kind share at least 0.5 in at least 6 of 8 compartments.
- Smooth: own-kind share higher than hard in at least 6 of 8 compartments, with at most 2 domains per child kind on average.
- Control: own-kind share within 0.1 of 1/3 in at least 6 of 8 compartments.
- Under 5 minutes per run.

## Part 2 (written after Part 1, before Part 2 was run)

Part 1's compartments were not closed at the body's edge: "nearest parent is of kind k" also holds in the empty space outside the body, so the outer regions' children (yellow, red) leaked out into the world as loose
spots (`part1/sheet.png`), while the reading reported none outside. A fault in the design. The inner compartments behaved as intended: in the blue core, one child kind lined the compartment's wall and another gathered
at its centre. Part 2 closes the compartments: a point belongs to region k only if its nearest parent is of kind k **and** lies within 0.02 (about 1.5 × the parents' spacing); a step to any other point is refused.
Nothing else changes. Predictions (Part 1's, plus):
- No child further than 0.02 from a parent of its region at the end (every run).
- In the compartments that hold a closed region (the core), at least one child kind lines the wall (its mean distance from the compartment's centre at least 1.3 × another kind's) in both tables under hard and smooth.
