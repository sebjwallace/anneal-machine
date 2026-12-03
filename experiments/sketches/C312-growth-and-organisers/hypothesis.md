# C312 · Growth and organisers together: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-66 (inserted after C311; the owner's go-ahead).
**Where it sits: exploratory.**

## The question

C311: on a growing sheet, spots were added at the growing edge, ordered along the growth direction but free across it (field correlation between
seeds at best 0.24). C307: organisers along region boundaries pinned spots (0.83). **With growth along x and organisers only along horizontal
boundaries (across y), are spots pinned in both directions?**

## The model

C311 Part B's growing sheet (64 tall, growing at the right edge from 16 to 64 columns, new columns copying the edge, then 20,000 steps), its
Schnakenberg chemistry and seeds. **Horizontal organisers**: C307's gradient B (made along the top edge, decay length 16, ±20% noise per cell),
thresholds into three bands, and its organiser D made by cells at the band boundaries (decay length 4), computed on the full sheet with C307's
draws; a cell reads the D of its place. The activator is raised by 0.2 × D (capped at 0.2), as C307. No vertical organisers (no gradient A).

Arms (5 seeds each): **fixed sheet with D** (no growth: organisers across only); **growing (a column every 500 steps) with D**; **growing (every 2,000)
with D**. References from C311: growing without D (0.24 and 0.05) and the fixed free sheet (−0.04).

## Readings

As C311 Part B: spots, field correlation between seeds (overall and by thirds along x), spots in the same place (within 3 cells). Pictures: five seeds per arm.

## The arithmetic, done beforehand

- **Fixed sheet with D**: spots line up in rows along the two horizontal boundaries (C307's rows), their y fixed, but their x positions along each row free
  (nothing anchors x): correlation modest, perhaps 0.2 to 0.4, spots in the same place maybe 30% to 50%.
- **Growing with D**: each new column of tissue appears at the edge; the organisers favour spots at the boundaries' rows; so a new spot appears at the edge on
  a boundary row, at the spacing from the last spot in that row: x set by growth, y by the organisers. **I expect correlation well above C311's, perhaps 0.5
  to 0.8**, with the middle growth speed doing at least as well as the slow one (C311's pattern) or better.
- The cores between boundary rows (bands about 21 cells tall, spacing 12) have room for one row of spots each, anchored only by the rows beside them.

## What counts as "something emerging" (set beforehand, in general terms)

Spots reproducible in both directions when growth and organisers combine (or not), against each alone.

## What might happen

As above.
