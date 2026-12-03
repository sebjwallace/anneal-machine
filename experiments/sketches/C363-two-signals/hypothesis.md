# C363 · Two signals: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-89, B-88. **Where it sits: objective** (a body with a front and a back, from expression).

## Question

C362: children reading one signal (the core's field) made structure that follows the body, but round: one signal gives only "centre to edge". A **second signal** from a parent kind that sits to one side should give a
second axis, so expression can tell **front from back** and break the round symmetry.

## Design

C362's code and phase one (C357's body, tables 2 and 4, start 1, frozen, passive; children at the parents' positions, bounded to the body). Signals: **A** from the core kind (as C362); **B** from the **cap kind**,
the non-core parent kind whose members' mean position lies furthest from the body's centre (offset, C357's reading), chosen by the body. Both are fields Σ e^(−d / 0.05), normalised by their largest value at a parent.
The body's **axis** u points from the body's centre towards the cap kind's mean position.

Arms:
- **graded** (control, C362 exactly): one kind; pull +1 over 0.01 to R, push −0.5 over R to 2R, R = 0.015 + 0.03 × (1 − s̄A).
- **graded two**: as graded, but the pull's reach is also scaled by B: pull over 0.01 to R × (1 + s̄B), push to 2R × (1 + s̄B) (clusters larger on the cap side).
- **flag two**: four kinds, expressed every step from both signals: (A above 1/2, B above 1/2) kind 0; (A above, B below) kind 1; (A below, B above) kind 2; (A below, B below) kind 3; one shared 4 × 4 table (−1 to 1 plus
  0.3, hard-edged over 0.01 to 0.04).

3 arms × 2 tables = 6 runs.

## Readings

Each child's position along the axis, p = (child − centre) · u / the body's mean radius. **Graded arms**: Spearman correlation between a child's local cluster size (single-link 0.015) and p (front-back gradient).
**Flag two**: mean p of the high-B kinds (0, 2) minus mean p of the low-B kinds (1, 3) (front-back separation). The cap kind's offset (must be clearly off-centre for an axis to exist). Pictures.

## Predictions

- The cap kind's offset at least 0.5 in both tables (an axis exists).
- Graded two: Spearman(cluster size, p) at least 0.3 in both tables; graded (control): |Spearman| at most 0.15 in both.
- Flag two: front-back separation at least 0.5 in both tables.
- By eye: graded two and flag two lopsided along the axis (one side differs from the other), not round.
