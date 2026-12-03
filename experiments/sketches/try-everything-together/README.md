# Try · Everything together (not an experiment)

The owner asked to see everything since C368 mixed into one run. One population, no freezing, no boundary rules:
- **Growth** by division from 50 to 1,600 cells (clock), body gene body-t4 by region, pull shared out by 100 / N (C368).
- **Switch by plurality** at the end of growth (C372): each region changes program as a group, no threshold.
- **Placement by role** (C369): rings in the core (compartment maker), filled-cells in the inner layer, polar-grains in the outer layer, texture strength 3.
- **Repeated modules** in the cap (C374, C375): activator–inhibitor among the cap's cells from 400 steps after growth, roles committed 1,400 steps later, module program at strength 1.
Two seeds, about 10 minutes each on one core.

## What came through
- Integrity 0.96 to 0.97 (the highest of any run in this line) and 99% of cells switched; regions switched within 17 to 51 steps.
- The core is a honeycomb of ring compartments; the inner layer became a ring of cell-like units (light centres with dark walls) from filled-cells; the green layer carries small grains; the cap sits to one side.
- `filmstrip-s1.png` and `filmstrip-s2.png` show development at one scale: a mixed ball, regions sorting while growing, the switch at step 2,000, compartments within a few hundred steps.

## What did not
- **The modules in the cap barely formed**: one or two units (orange core, yellow ring) in a loose, sparse cap, where C374 and C375 made many in a dense tissue. The cap at 1,600 cells is spread thin by the body gene, so the activator–inhibitor's neighbours are few and the module program is weak against the gaps. Modules would show better in a dense region; the red layer, already broken into cell-like units by filled-cells, shows what a modular layer could look like.

## Videos (3 December 2026)
`video.py <tag>` draws every 10th step of a run (written by `FRAMES=10 node run.js <seed>`) at 1080 × 1080, 30 fps, about 21 seconds, with a caption naming each stage; the camera follows the body. Modules are drawn magenta (core), pink (middle), pale (rim) in the videos.
- `video-s1.mp4`, `video-s2.mp4`: the runs above (deterministic, identical to the pictures).
- `video-s3-dense.mp4`: a variant (`VARIANT=dense`) with the modules in the inner layer and filled-cells in the cap. **The modules did not form there either**: the inner layer is a band a few cells wide, too narrow for the activator–inhibitor's spots, which need room in two directions. The cap with filled-cells became one large filled cell (yellow centre, orange wall). Integrity 0.94; about 4% of cells did not switch.
The videos and frame files are not committed (large; `.gitignore`); they are rebuilt from `run.js` and `video.py`.

## Files
`lab/`, `run.js <seed>` (built from C372's run by text substitution), `render.py` (colour families per region, shades for each region's own pattern), `out/`, `out-s*.txt`, `filmstrip-s*.png`, `final-s*.png`.

Note: the run's step-5,800 snapshot was never taken (the loop stops at step 5,799); `render.py` uses the final state for that frame.
