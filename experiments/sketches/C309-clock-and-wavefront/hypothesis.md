# C309 · Clock and wavefront: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-60, second of the development patterns family (the
owner's go-ahead). **Where it sits: exploratory.**

## The question

Vertebrate segments form from a clock in every cell and a front sweeping across the tissue: as the front passes a cell, the cell's clock stops
and its phase at that moment becomes its identity. A rhythm in time becomes stripes in space. **On the 64 × 64 sheet, what freezes out
when clocks are exact or noisy, started together or at random, alone or coupled to their neighbours, and when the front is ragged or speeds
up? And does a cut heal (C308 predicted that pattern stored in its past would not)?**

## The model (the chemistry lab's sheet, 64 × 64)

Each cell has a **phase** θ that advances by its own frequency each step (period 200 steps; frequencies may carry noise, each cell its own
factor), plus, when coupled, K × Σ sin(θ_neighbour − θ) over its four neighbours (phases pulling into step). A **front** starts at the left edge
after 500 steps and moves right at 0.05 cells a step; a cell **freezes** when the front passes it (its phase stops for good). Its **identity**
is which half of the cycle it froze in (cos θ ≥ 0: A; else B). One period of front travel is 10 cells, so **stripes about 5 cells wide**, A and
B alternating, about 13 across the sheet.

## Arms (5 seeds each)

1. **Ideal**: clocks started together (θ = 0 everywhere), exact frequencies, no coupling.
2. **Noisy clocks**: as 1, frequencies ±5% per cell (each cell's own).
3. **Random start**: noisy clocks started at random phases, no coupling.
4. **Coupled**: as 3, with coupling K = 0.02.
5. **Coupled, ragged front**: as 4, each cell freezing at its own point, ±1.5 cells from the front's line.
6. **Coupled, accelerating front**: as 4, the front's speed rising from 0.03 to 0.09 cells a step across the sheet.

**The cut.** In arms 2 and 4, after everything has frozen, a 16 × 16 square (x 24 to 39, y 24 to 39) is unfrozen: its cells get fresh random
phases and run their clocks again, with no front to pass; after 2,000 steps they are read as they stand. Do stripes reappear?

## Readings

Along each row, identity changes: **stripes** per row, their **widths** (mean and spread), and **straightness**: in each column, the share of
cells with the column's majority identity (1 = stripes straight across the sheet; 0.5 = no order), mean over columns, and by halves (left, frozen
first; right, frozen last). **Reproducibility**: identity agreement between seeds. After the cut: straightness and agreement with before, in the
square. Pictures: identities (seed 1 of each arm; and the cut, before and after).

## The arithmetic, done beforehand

- **Ideal:** every cell's phase is the same function of time, so the frozen phase depends only on when the front passed, that is on x: straight
  stripes 5 cells wide, 12 to 13 across, identical in every seed (agreement 100%).
- **Noisy clocks:** phases drift apart at ±5% of the rate: after t steps the spread is about 0.05 × 2π × t / 200 radians. The front reaches x at
  t = 500 + 20x: at x = 0, a spread of about 0.8 radians (some disorder); at x = 32, 1.8; at x = 63, 2.8 (near random). **Straight stripes at the
  left, dissolving into noise towards the right**; straightness falling from about 0.8 to near 0.5.
- **Random start:** no common phase: **salt and pepper**, straightness about 0.5, no stripes.
- **Coupled:** neighbours pull into step; with K = 0.02 against a spread of frequencies about 0.05 × 0.031 = 0.0016, coupling is ten times the
  spread, so the sheet should synchronise, though from a random start it may form travelling waves or patches (spirals, target patterns) rather
  than one common phase. **If it synchronises, straight stripes; if waves, curved or tilted stripes**: reproducible in kind, not in detail.
- **Ragged front:** freezing points ±1.5 cells against stripes 5 wide: **notched stripe edges**, still stripes.
- **Accelerating front:** stripe width is speed × period / 2: **stripes widening from about 3 to 9 cells** across the sheet.
- **The cut:** without coupling, unfrozen cells run free and are read at random phases: **no stripes in the square**. With coupling, the unfrozen
  cells are pulled by their frozen neighbours, which differ around the square's edge; they may settle into something set by the surrounding
  stripes, but they keep ticking, so what they show at the reading is a moment of a moving pattern, not frozen stripes. **I expect no healing in
  either**, which C308's corollary predicted: pattern stored in time doesn't regrow.

## What counts as "something emerging" (set beforehand, in general terms)

Stripes from clocks (or not); how noise, coupling, a ragged or accelerating front change them; order arising from coupling out of a random start;
and whether a cut heals.

## What might happen

As in the arithmetic; the open one is arm 4: whether coupling from a random start gives one common rhythm or waves, and so what the stripes look
like.
