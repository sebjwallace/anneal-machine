# C462 · Disclosures

## Crutches
- Carried in: the particle world's forces and integrator; personal space.
- Added: node cells as a second kind, laid out on a regular sub-lattice (Part 1) or chosen at random in the same share (Part 2); a one-off stretch at step 3,000 done by moving every cell (a load applied by the sim, as C435's pull).
- Removed: fibers (none in this experiment).

## Possibly faulty or misleading
- **Strength scaling**: at full strength (short cohesion 1.0) the reference collapsed (43 neighbours within 0.06, cells inside personal space), so every strength was scaled by 0.25 before the sweep (disclosed in the hypothesis). The sweep's numbers are for that scale only.
- **J-rows-pull is a numerical collapse**: nodes end 0.015 apart, well inside personal space (0.035): many weak long pulls add up to more than personal space can resist. It shows a limit of the forces, not a structure.
- **The stretch test is confounded when a body is still changing**: F and one B seed kept more than 100% of the stretch because they were still pulling in. "Kept" is meaningful only for settled bodies.
- **Pieces and packing depend on thresholds** (gap 0.06); the thin threads count as several pieces.
- **Part 2's half-density start** decides much of the outcome (condensation into islands that jam). A different density would give different piece counts; the textures are the more robust result.
- Seeds differ only in the jitter (Part 1) or the random start (Part 2); Part 1 is close to deterministic.
- The video of Part 1 comes from a rerun of seed 1 (the original Part 1 frames were overwritten by Part 2's); Part 1 is deterministic for a given seed, and the rerun matches `part1/` (checked for the reference).
- Structures are named by eye from the stills and videos; only packing, pieces, node measures and the stretch are measured.

## Fit with the main line (genome → expression engine → phenotype)
Fully on the main line: only gene pair terms (two terms per pair where needed) read by the expression engine, with no engine change. The regular node pattern of Part 1 is a starting condition set by the sim.

## Force-field views (added after the findings)
- `field.py` shows the summed pair energy a test cell would feel, using the engine's own energy formula (triU), without personal space; colour is tanh(energy / 0.004), so inside dense bodies the colour saturates and only the edges and far halos show differences. It is a picture of the gene's terms on the recorded positions, not a measurement used in the findings.
- `ranges.py` draws the force against distance for each pair; the far terms look small next to the near spike because each one is weak, but they act across many cells at once.
