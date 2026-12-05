# C439 · Curling by layers: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. The owner: can we get curls (even spirals) from strips of contracting and expanding cells side by side? **Where it sits: exploratory, on the main line** (particle world plus the engine's fibers). Small strips (176 to 396 cells), seconds per run; one run each (deterministic start).

## Design
- A **strip of layers running its length**, packed as a hexagonal grid: the top rows **contracting** (orange: pull together, fibered), the bottom rows **expanding** (blue: push each other apart up to 0.1, fibered); in the three-layer arm a **neutral** grey middle (no forces of its own, fibered). Fibers form at once between all touching cells, within and across layers, and never break.
- **Arms**: two layers, 6 rows × 44 columns, blue's push ×1, ×4, ×8; three layers (2 rows each), ×4; two layers, longer (6 × 66), ×4; two layers, thinner and long (4 × 66), ×4. 4,000 steps, no load.
- **Added before it ran (after seeing the first six still turning at the end)**: two layers, thin and long (4 × 66), ×8, run for 12,000 steps (the strongest push on the thinnest strip, run three times as long), to see whether it goes on to curl.

## Readings
- **Total turn** along the strip: the strip's midline is followed through 11 segments (by original column), and the changes of direction between segments are added up (degrees); 180° is a U, 360° a closed ring, more a spiral. Pieces; by eye.

## Expectations (loose)
- The strip bends towards the contracting face (the expanding face lengthens).
- More push, more bend; longer and thinner strips turn further. A full curl (360° or more) needs the strong push on a long, thin strip, if at all; I expect the two-layer ×1 strip to bend by less than 90°.
