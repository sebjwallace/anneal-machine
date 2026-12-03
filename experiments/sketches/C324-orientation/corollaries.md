# C324 · Corollaries

## Established here

1. Wide sites let each particle present its most attractive side; everything sticks into mixed clumps: orientation then removes structure.
2. Narrow sites (about one partner each) with forces from one energy give new shapes: rods, chains and branching filaments at two sites; open networks at three and four.
3. With a simple explicit time-step and narrow sites, the runs don't settle within 2,000 steps; nor does the plain control at this cap.

## Corollaries

- The owner's runaway worry is answered by balance in each pair (equal and opposite forces), not by balancing the sites round a particle.
- A hidden lopsidedness can come from approximations: Part 1's straight-line-only forces had no shared energy. Any new force law should be written as one energy first.

## Conjectures (untested)

- A stable integrator (smaller time-step for turning, or damping turning more strongly than moving, or a semi-implicit update) will let Part 2's worlds settle in well under 2,000 steps,
  keeping the rods and filaments.
- With settling fixed, three narrow sites will give honeycomb-like open nets and rings, four sites square-ish nets, as in patchy colloids.
- Per-kind geometry (one kind with 2 sites, another with 3) will give the mixed structures the owner imagined: chains anchored on branch points.

## Predictions for next experiments

- With turning damped 4× more than moving, Part 2's arms settle (below 2% of peak) in at least 12 of 16 runs within 2,000 steps.

## Limits

400 particles, 3 kinds, 4 seeds; one lobe shape; one turning gain; a 2,000-step cap. Bonded-neighbour readings in Part 2 are adaptive but blind to rods a few particles thick.
