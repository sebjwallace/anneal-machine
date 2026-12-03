# B-73 · Orientation: particles that sense in some directions more than others (thread: organic form)

Kind: **experiment**. Status: **parked** (3 December 2026, after C324; the owner has a hunch it could work). Resume with a stiffer short-range push or a smaller time-step. Raised by: the owner (3 December 2026). Where it sits: **exploratory**, a new family in the particle
world.

## The idea, as the owner gave it

So far every particle responds to the others equally in all directions. Instead, give each particle an **orientation** and a **receptive field** around it that isn't the same in
every direction. The simplest case is a north and south pole; beyond that, imagine sites spaced round the particle's edge: 3 (a triangle), 4 (a square), 5, 6. The sensitivity
going round the particle is like a waveform whose number of peaks can change. Each site can be sensitive to a different kind of particle: in one direction it responds to one kind,
in another direction to another. Each kind can have its own geometry of sites. Not to be taken literally as code: there should be a principled, efficient mathematical form.
He tried something like this last year and doesn't think he pulled it off. The table, in this picture, is something like a genotype.

Expected trouble, his: if a particle's sites all face one way, it will be pushed or pulled one way and run away; unbalanced orientations mean explosions. There needs to be a
balance (equal attraction and repulsion round the particle), perhaps something visible in the table. Start with the simplest, most stable geometry (he wonders whether three equal
sites, a triangle, is most stable) and each site sensitive to a different kind; then play.

## Notes for the design (mine, to be agreed)

- **Efficient form**: describe each kind's sensitivity round its edge as a short Fourier series in the angle between its orientation and the direction to the other particle:
  sensitivity(θ) = a₀ + Σ aₙ cos(n(θ − φₙ)), one set of coefficients per pair of kinds. n = 1 is a dipole (north and south), n = 3 a triangle, n = 4 a square. A few numbers per pair,
  one cosine per term per pair evaluated: cheap.
- **Rotation**: if a particle has an orientation, the forces on it also have a turning effect (torque); particles rotate, with rotational friction. This is what patchy particles
  in soft-matter physics do (Janus particles, patchy colloids), and what makes them self-assemble into chains, rings, lattices and capsules.
- **Balance and runaway**: if the force from i on j isn't matched by an equal and opposite force on i, the pair can propel itself. Making each pair's force symmetric (both particles'
  sensitivities multiplied into one shared force, applied equally and oppositely, with matching torques) keeps momentum balanced and stops runaway; the lopsided version can be added
  later as a deliberate arm. A balanced site pattern (n ≥ 2, no mean term pushing one way) may be another route.
- **Readings**: what assembles (chains, rings, lattices, shells); whether it settles; whether one-kind and multi-kind geometries differ; pictures with each particle drawn with its
  orientation.

## Progress

- **C324** (3 December 2026): wide sites clump everything; narrow sites with forces from one energy give rods, chains and branching filaments (two sites) and open networks (three, four);
  nothing settled within 2,000 steps, most likely the explicit time-step with steep turning forces. Stopped to check in. Next if continued: a stable integrator (turning damped more
  strongly, or a smaller step for turning), then per-kind geometry.
- **C324 Part 3** (3 December 2026): overdamped turning made little difference; the energy reading showed the explicit step adding energy where particles pack about 0.01 apart (weak push
  at short range, steep sideways forces). A lookup-table fault was fixed on the way. Next, the owner's choice: a stiffer short-range push or a smaller time-step.
- **C347** (3 December 2026): orientation revived as a gene of the relationship (facing), energy-derived with broad lobes: filaments, bundles, segmented ribbons; energy falls. Next: alignment (C348), then mixing.
- **C348** (3 December 2026): alignment: rosettes kept, petals become heading domains; perpendicular gives woven bodies, parallel one domain per body. Facing shapes, alignment textures. Next: combine (C349).
