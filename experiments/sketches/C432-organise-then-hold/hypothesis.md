# C432 · Organise, then hold: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. **Where it sits: first numbered experiment in the bond medium** (the owner's idea, tried in `sandbox-bond-medium`). Lightweight: 300 cells, standalone code with the engine's integrator conventions, not yet in the engine.

## The medium (from the sandbox)
No fields between cells: personal space (cells never overlap) plus a fixed set of bonds per cell. **Pull bonds** pull until the two cells touch; **push bonds** push, fading with distance; strengths from a type-pair table (the genome). **Holding bonds** remember the distance they were made at and hold it like a spring; nothing breaks. Sandbox: pull and push bonds sort cells; holding bonds made at the start freeze the mix and block sorting, but make a tissue that bends without tearing or springs back.

## Question
Does the order solve it: **organise first** with pull and push bonds, **then hold**, turning each cell's distant bonds into holding bonds at the distances they have reached? Do we get a body that is both organised (sorted) and a material (springs back)?

## Design
- 300 cells, two types at random in a disc (radius 0.45); a core-and-shell table: orange–orange pull 0.4, orange–blue pull 0.2, blue–blue pull 0.05. Each cell: bonds to its 6 nearest cells (pull by the table) and 4 random distant cells within 0.3 (pull by the table, or holding, by arm).
- **Arms** (seeds 1, 2, 3): **never hold** (distant bonds pull throughout), **hold from the start** (distant bonds hold from step 0), **hold after** (distant bonds pull until step 1,500, then become holding bonds at their current distance).
- **Load**, the same for all: from step 2,000, the cells in the left and right quarters (by position) are pushed inwards (squeeze, 0.02 each) for 800 steps; then released for 1,500 steps.

## Readings
- **Organisation** at step 2,000: shell over core (blue cells' mean distance from the centre divided by orange cells'); a random mix gives about 1.0; core-and-shell above 1.2.
- **Squeeze**: aspect (height over width) before the squeeze (A0), at its end (A1), after release (A2); **kept** = (A2 − A0) / (A1 − A0): 0 springs back, 1 keeps the squeezed shape.
- Organisation after release.

## Predictions
- **never hold**: organises (above 1.2); keeps the squeezed shape (kept at least 0.7).
- **hold from the start**: does not organise (at most 1.1); springs back (kept at most 0.4).
- **hold after**: organises like never hold (above 1.2), then springs back (kept at most 0.4), and keeps its organisation through the squeeze.
