# C308 · Breaking and grafting: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-59, first of the development patterns family (the owner's
choice). **Where it sits: exploratory.**

## The question

C307's cascade (two edge gradients, thresholds into regions, boundary organisers, repeats anchored to them) gives the same layout every seed.
Does it know what it is supposed to be? **Part A, cutting:** wipe a piece out and let it regrow: does the same pattern come back? **Part B,
grafting:** put a source or an organiser where it doesn't belong: does the structure duplicate or rearrange around it, as classic grafts do?

## Everything as C307 (the same code, settings, noise and 5 seeds), plus:

**Part A · cut and regrow.** After full development (organiser-anchored repeats, and free repeats as the control), a 20 × 20 square in the
middle of the sheet (cells 22 to 41 in x and y, covering the centre region's core and parts of its rims) is wiped: every chemical there set to
zero (gradients, organisers) and the repeat chemistry reset to its uniform state with fresh noise (a new random stream). Then the gradients
and organisers are recomputed from their sources as before (the cells keep their own rates) and the repeat chemistry runs another 20,000 steps
from its current state. Read: identities in the square against before the cut; the repeat field in the square against before (correlation);
spots in the square back in the same places (within 3 cells).

**Part B1 · a second source (mirror).** Morphogen A is made at the right edge as well as the left (both held at 1); the thresholds are unchanged.
Read: the bands across the sheet, the regions, and how mirror-symmetric the repeats are (correlation of the field with its left-right mirror),
against the normal sheet; reproducibility across seeds as in C307.

**Part B2 · a grafted organiser.** A short line of cells in the top-left region's core (x = 10, y = 4 to 16) is made to produce C permanently, as
if a piece of boundary had been grafted there. Read: zones near the graft, and the repeats against the same seed without the graft: how many spots
moved, how many now sit on the graft line, and whether the change stays local (field correlation with the ungrafted sheet inside the grafted region
and outside it).

## The arithmetic, done beforehand

- **Cutting.** The gradients and organisers come from sources outside the square (edges and boundaries), and every cell keeps its own rates, so they
  should return exactly. The repeats regrow from fresh noise, but anchored to the same organisers: **I expect the organiser-anchored repeats to come
  back nearly as they were (correlation in the square around 0.8) and the free ones to come back different (around 0)**, with the free pattern
  outside the square meeting the new one at a seam.
- **Mirror source.** With A made at both edges, A at the middle is about 2 × e^(−32/16) ≈ 0.27, close to the first threshold (A at x = 21, about 0.27).
  So the outer thirds keep band 0, the middle becomes band 1, and band 2 mostly disappears: **regions 0-1-0 rather than 0-1-2, mirror-symmetric**,
  with organisers along both inner boundaries and repeats placed symmetrically (mirror correlation well above the normal sheet's).
- **Grafted organiser.** A line of C sources in a core makes a new rim on both sides of it, splitting the core: **spots should move onto or beside the
  line**, within about one repeat spacing (12 cells); outside the grafted region, little change.

## What counts as "something emerging" (set beforehand, in general terms)

Faithful regrowth (or not); duplication or mirroring of structure by a second source; local reorganisation around a grafted organiser that stays
local (or spreads).

## What might happen

As above: faithful regrowth with organisers and not without; a mirror-image sheet with a lost middle band; a core split in two by the graft, the
rest untouched.
