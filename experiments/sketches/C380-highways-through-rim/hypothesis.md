# C380 · Highways through the rim: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-102. **Where it sits: exploratory.**

## Question

The owner, on C376 to C379: threads detour round the tissue's outer edge, while the grey rim tissue between units (white matter, in effect) sits unused. Diagnosis: tips feel nothing of the tissue; signals travel in straight lines; the outer edge is the only thing that pushes back, so it becomes a rail. If the rim is made the permissive ground and signals spread through it cell by cell, do threads run **through the tissue** between units?

## Design

C377's pairs wiring (types dealt by hand, A seeks B, B seeks A, 3 tips per unit, iteration limit 600) on C375's 1,600-cell snapshots, with three arms:
- **Baseline**: C377's rules (straight-line signal, reach 6 spacings; tips may cross anything inside the tissue).
- **Signal through tissue**: each type's signal is made by its units' core cells and spreads on the cell graph (neighbours within 1.6 sp; spread 0.5, loss 0.002, 3,000 rounds), but only through **rim cells** and the cells of units of that type (core, middle); other units' cells do not carry it. A tip steers up this field, read from the cells within 2.5 sp of it. Movement as baseline.
- **Highways**: the same signal, and tips may only step where the nearest cell is rim, or belongs to their own unit or a unit of the sought type (other units are closed to them; a blocked step turns 30°).
Cells of a unit: its core cells and the middle cells nearest to it (within 3 sp). Contact with any unit's core still connects. Two tissues: 6 runs.

## Readings

- Connected share; specificity (share reaching the sought type).
- **Edge share**: share of trail points beyond 85% of the tissue's radius from its centre.
- **Rim share**: share of trail points whose nearest cell is a rim cell.
- Median path length (sp) and tortuosity; crossings.

## Predictions

- Highways: edge share at most half of baseline's; rim share higher than baseline's.
- Highways: specificity at least 95% (wrong units are closed), connected at least 80%.
- Highways' median path length at most 1.5 times baseline's.
- Signal through tissue alone sits between the two on edge share.
- The named risk: narrow places in the rim pinch channels shut; tips that cannot reach a target are the sign.
