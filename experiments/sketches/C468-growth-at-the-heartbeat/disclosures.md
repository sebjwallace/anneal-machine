# C468 · Disclosures

## Crutches
**Carried in:**
- C463's charge rule (kick 0.3) and the one-class gene with C462 cohesion 0.25.
- C411's room rule: a cell divides only with fewer than 5 touching cells.
- C418's parking of unborn cells.

**Added:**
- One division per firing on its own, which sets the growth rate.
- The daughter is placed away from the parent's neighbours, with a random turn of up to ±0.5 radians. Placing it outward helps fingers form. Random placement (as in C411) was not tested.
- The wave-end arm falls back to a random cell with room when needed (18 to 28% of its divisions).

**Removed:** none.

## Possibly faulty or misleading
- **Order of work:** `sim.js` was written before `hypothesis.md`. The hypothesis was written before any run.
- **Parking:** the engine has a fixed number of cells, so unborn cells are parked far away and held still by the engine's `allowed` check.
  - In the first runs the parking area was at y = 1.2 in a world of radius 3. Pacemaker seed 3's finger reached it, and cells there were frozen; seed 2 probably met the world's wall.
  - Everything was rerun with the parking area at y = 5 in a world of radius 8. No cell came near it (`strayed` = 0 in every run).
  - Pacemaker seed 1, random and wave-end gave identical results before and after.
- **Overcrowding:** 15 to 54 cells end with 7 or more touching cells. Some crowding comes from daughters placed inside personal space (0.03 against 0.035).
- **The jump count** in `out-jumps.txt` is crude: it counts back-and-forth between two growing tips as jumps. It reads cell positions from frames taken every 100 steps.
- **Thin share:** the "thin share" and "tips" measures use touching counts, which miss a chain whose cells sit just within touching distance of each other.
- **Seeds:** three per arm. The fingers are consistent; branching differs a lot between seeds.

## Fit with the main line (genome → expression engine → phenotype)
- Division isn't an engine feature. It is emulated by parking cells, as in C418.
- To fit the main line, the engine needs a variable number of cells. The growth numbers are kept in the gene (`growth`).
- The charge rule and the choice of which cell divides live in the sim's hook.
