# C312 · Growth and organisers together: findings

Run: `node run.js` (about 27 seconds). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-66.
**Where it sits: exploratory. Nothing was changed after the run, and no checks were added.**

## In short

**Together, growth and horizontal organisers made the most orderly spots yet, but not the same spots each time. Organisers fixed the rows: in
every seed the spots sit in five rows at the same heights, on and between the boundaries. Slow growth made the rows strikingly regular, a clean
lattice. But where along each row the spots fell still differed from seed to seed: field correlation between seeds 0.37 (slow growth) and 0.33
(middle), against 0.20 with organisers alone and 0.05 to 0.24 with growth alone, and below the 0.5 to 0.8 I predicted. Agreement rose along the
growth direction (thirds: 0.18, 0.33, 0.59 at slow growth): the last-grown part, near the sheet's far edge, was the most alike.**

| arm | spots per seed | field correlation between seeds (range; thirds along x) | spots in the same place |
|---|---|---|---|
| fixed sheet with D (organisers across only) | 20, 24, 26, 23, 20 | 0.20 (0.01 to 0.32; 0.15, 0.26, 0.20) | 25.2% |
| growing, a column every 500 steps, with D | 22, 27, 24, 22, 23 | 0.33 (0.08 to 0.48; 0.20, 0.32, 0.48) | 35.8% |
| **growing, a column every 2,000 steps, with D** | 25, 24, 24, 24, 25 | **0.37** (0.05 to 0.70; 0.18, 0.33, **0.59**) | 38.2% |
| *C311: growing without D (500; 2,000)* | | *0.24; 0.05* | *38.2%; 22.5%* |
| *C306: fixed free sheet* | | *−0.04* | *17.1%* |

Pictures: `spots-fixed.png`, `spots-500.png`, `spots-2000.png` (five seeds each).

- **Rows fixed by the organisers.** All arms show rows at the same heights in every seed: along the two boundaries and in the bands between.
- **Growth made the rows regular.** At slow growth, spots along each row are evenly spaced, the lattice tidy (by eye), with few defects; with organisers
  alone, the rows are ragged.
- **Positions along the rows still drift.** Each seed's lattice is shifted along x by a different amount: the shift is set at the start, on the initial 16
  columns, by noise, and growth then extends whatever started there.
- **The far end agrees most** (0.59 in the last third at slow growth), where the spots meet the sheet's final edge.

## Reading it

**Each direction needs its own anchor.** Organisers anchor y. Growth extends a pattern in x at the right spacing but copies whatever phase it started
with; the start, on the first 16 columns, had nothing fixing it. So the lattice is reproducible in form and in its rows, and shifted along x by an
amount the start decided. To fix x as well, something must fix the first spot (an organiser at the starting edge, or a vertical boundary), after which
growth would lay the rest at fixed spacing from it. The far edge's higher agreement fits that: the last column is a fixed place (the sheet ends there), and
spots near it settle relative to it.

**Growth and organisers combine but don't multiply.** Each mechanism fixes what it can reach: organisers where they are, growth the spacing from what
came before. Neither supplies the missing starting point.

## What it means (observations for the table)

- **Organisers across and growth along give regular lattices with fixed rows** (the most orderly spots so far), reproducible in form but shifted along the
  growth direction (0.37 at best).
- **Growth propagates a pattern's starting phase**: the lattice is fixed relative to its first elements, which noise sets unless something anchors them.

## Noted, not pursued

An anchor at the starting edge (vertical organiser, or a fixed first spot), predicted to fix x; growth from both ends; the whole cascade on a growing sheet;
lattice regularity measured.
