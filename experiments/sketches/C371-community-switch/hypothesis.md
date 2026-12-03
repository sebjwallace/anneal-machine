# C371 · A community switch: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-93. **Where it sits: objective.**

## Question

C370: switching cell by cell from a headcount of neighbours tore the tissue; a region must change program together. In development this is the **community effect**: cells commit as a group through a signal that builds up among like cells and is boosted by cells that have already committed. Can a signal that each region makes and shares only within itself, with committed cells boosting it, switch each region together, as completely as the clock but without a set time, and keep the clock's integrity?

## Design

C370's run with the switch rule replaced. From the last division (step 1,600) each cell carries a signal level s (starting at 0). Every step:
- **Input**: the share of a cell's neighbourhood (within R = 0.04, weight 1 − d/R, all regions counted in the total) that is its **own region**, with each own-region neighbour that has switched counting 1 + B (B = 1). An interior cell gets about 1, a border cell about 0.5; switched neighbours raise it.
- **Shared within the region**: s moves towards the input at rate 0.02, and towards the mean s of its own-region neighbours at rate 0.2 (the signal spreads only among cells of the same region).
- **Commit**: a cell switches when s passes 0.8, and stays switched.

So switching should start in the thick middles of regions and spread as a wave to borders and thin parts, region by region, not across regions. Divisions are still on the clock; the switch is not.

Arms at w 3: plain (spots core) and swapped (rings core). Two seeds each, same seeds as C370. 4 runs.

## Readings

C370's (integrity, layout, sorting among switched cells, share switched, share of border cells switched), plus per region the **spread time**: steps from its first switch to 90% of its cells switched.

## Predictions

- Share switched at least 0.95 in all 4 (borders and thin layers switch through the relay).
- Spread time under 300 steps in at least 12 of the 16 regions (the region switches together).
- Integrity at least 0.8 in all 4, and within 0.05 of the matching clock arm (C368 w 3: 0.84, 0.86; C369 w 3 swapped: 0.89, 0.89).
- If the thin green layer never starts (no cell in it reaches 0.8 alone), that region's share switched stays low: a named way this can fail.
