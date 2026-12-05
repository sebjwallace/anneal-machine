# C401 · Waves on the tissue: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-111. **Where it sits: exploratory.** First of a branch from the settled tissue (before wiring): no connections, only touching neighbours.

## Question

The owner: pulses travel through the tissue through neighbours alone and, later, change it (B-112 to B-115). First, with no changes: what traffic does the settled tissue carry? Where do waves start and go, do the tissue's parts (body regions; module centres, walls, rings) steer or block them, and can activity keep itself going (waves circling round structures)?

## Design

- **Tissue**: the two settled composite tissues used since C381 (1,600 cells each; cell positions, region, role and unit as in C388's connectome files; the wiring is ignored).
- **Neighbours**: cells closer than 1.5 × the mean nearest-neighbour spacing.
- **Cells** (excitable, all alike, no type differences): resting, firing (1 step), resting-after-firing (8 steps, cannot fire). A resting cell fires if at least **θ** neighbours fired on the previous step, or at random (rate 2 × 10⁻⁵ per step: about one random start per 30 steps across the tissue).
- **Arms**: θ = 1 (any one neighbour) and θ = 2 (two neighbours needed: waves should fail at thin necks, edges and sparse spots). 4,000 steps; **random starts stop at step 2,000** to test whether activity keeps itself going. Both tissues, 2 seeds each.

## Readings
- **Firing rate** by region and by role (fires per cell per 1,000 steps, steps 0 to 2,000), against the tissue mean.
- **Reach**: for each random start that sets off neighbours, how many cells fire within 80 steps (as a share of the tissue).
- **Self-sustained**: steps of activity after random starts stop (to 2,000 more); where the last activity runs.
- Contact counts by region and role (the tissue's own geometry), maps of firing rate, and a video.

## Predictions
- **θ = 1**: each start sweeps nearly the whole tissue (median reach ≥ 90%, unless the tissue has separate pieces); firing rates even across regions and roles (all within 20% of the mean); activity dies within 200 steps of random starts stopping (waves meet and cancel; nothing to circle).
- **θ = 2**: waves stop at sparse places: median reach below θ = 1's; firing rates uneven (some region or role below half the mean), following contact counts.
- **θ = 2**: where a wave breaks on a sparse spot, its free end can curl into a spiral; in at least one of four runs, activity keeps itself going for the full 2,000 steps after random starts stop.

## Part 2 (written after Part 1, before running Part 2)

Part 1: with θ = 2 no wave ever started: a random start fires one cell, and no neighbour can then see two firing neighbours. A design error (the θ = 2 predictions were untestable), not a finding about the tissue. Also seen: the neighbour rule leaves about 15% of cells outside the main connected piece (sparse outer cells), which never fire. One fix: **a random start fires a cell and all its neighbours together** (a small patch, like a local stimulus), in both arms. The θ = 2 predictions stand as written; for θ = 1, reach and evenness are read on the main piece.
