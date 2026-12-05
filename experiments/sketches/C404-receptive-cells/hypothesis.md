# C404 · Receptive cells: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-116 (and B-118). **Where it sits: exploratory.**

## Question

C403: on the particle world's own physics, when every cell crawls towards the waves, the whole body travels towards a pacemaker without changing its layout. The owner's idea: only some cell types are receptive, and with several pacemakers each type can be attracted or repelled by each signal. Does that reorganise the tissue: types sorting through the body towards or away from particular pacemakers?

## Design

C403's setup (tissue 2 on its own physics, unchanged; waves between touching neighbours, θ 1, rest 8; crawl 0.02 for 10 steps), with:
- **Two pacemakers with their own signals**: **A** at the right edge (beats at steps 0, 50, 100, …) and **B** at the left edge (beats at 25, 75, …), so their waves alternate. Each wave carries its pacemaker's signal; a firing cell takes the signal of the neighbours that set it off.
- **A response table** by region and signal: **+1** crawl towards where the wave came from, **−1** crawl away, **0** ignore.
- **Arms** (3,000 steps each, tissue 2; regions: 0 filled cells, 1 rings in the core, 2 modules, 3 polar grains):
  - **one type**: A only; region 0 attracted (+1); everything else ignores.
  - **two signals**: A and B; region 0 attracted to A, region 3 attracted to B; everything else ignores.
  - **attract–repel**: A only; region 0 attracted (+1), region 3 repelled (−1).
  - **random responders**: as two signals, but the responding cells are chosen at random across the tissue (as many as in regions 0 and 3, the same split), not by type.

## Readings
- **Region shift**: each region's centre moves along the line between the pacemakers (right is +); reported relative to the whole tissue's shift.
- **Integrity** by region (share of a region's cells with at least 4 of their 6 nearest in their own region).
- Pictures, and a video of the two-signal arm.

## Predictions
- **one type**: region 0 moves towards A by at least twice the whole tissue's shift (C403's prediction).
- **two signals**: region 0 and region 3 move apart: region 0 right of its start relative to the tissue, region 3 left, by at least 0.02 each (about 1.5 cell spacings).
- **attract–repel**: region 0 right and region 3 left, relative to the tissue, by at least 0.02 each.
- **random responders**: no region shifts by more than 0.01 relative to the tissue (responding cells spread across types pull each type equally).
- **Integrity** of regions 0 and 3 stays within 0.1 of the start (the textures move as groups) in the type-based arms.

## Part 2 (written after Part 1, before running Part 2)

Part 1: in **one type** and **attract–repel**, the whole tissue moved towards A (0.013 to 0.014) and no region moved relative to it (all within 0.003): the responding region drags the whole body with it. In **two signals** and **random responders**, B's waves died within 3 steps: A's waves, started 25 steps earlier, reached B's side before B beat, so B's signal never spread (a design error: with a 50-step period and waves taking about 46 steps to cross, the tissue is never free for B). Two changes:
- **The fix**: A beats at 0 mod 100 and B at 50 mod 100, so each wave has the whole tissue to itself (two signals, random responders).
- **A stronger crawl** (0.1, five times Part 1's) in the one-type arm, to see whether sorting appears when crawling can rival the body's cohesion.
Predictions: **two signals (fixed)**: region 0 and region 3 each move at least 0.02 apart relative to the tissue; **random responders (fixed)**: no region more than 0.01; **one type, strong**: region 0 moves towards A relative to the tissue by at least 0.02.
