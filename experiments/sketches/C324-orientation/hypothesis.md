# C324 · Orientation: particles with sites: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-73, the owner's idea. **Where it sits: exploratory.**

## The idea

Particles so far feel others equally in every direction. Give each particle an **orientation** and **sites** spaced evenly round it (2: a north and south pole; 3: a triangle;
4: a square). Each site has its own sensitivity to each kind: in one direction a particle may be drawn to one kind, in another direction to another. Each kind's sites are part of its
"genotype" (the table). The owner's concerns: unbalanced sensitivity could make particles run away; start simple and stable; and (from C323) the structures should settle quickly, with
just enough particles to see what falls out.

## The model

- C319's particle force and settings (push inside 0.3 of range 0.1; triangular pull beyond; friction half-life 0.04; dt 0.02; force scale 10), wrapped unit box, no noise.
  **400 particles**, 3 kinds in equal shares, random positions and orientations.
- **Sites**: a kind with n sites has them at angles φ + 2πs/n round its orientation φ. Each site s has a sensitivity W[kind][s][other kind], drawn −1 to 1.
- **Sensitivity towards a direction** (a smooth lobe per site, cheap to compute): g(θ) = Σ_s W[s][b] · L(θ − φ − 2πs/n), with L(Δ) = ((1 + cos Δ)/2)^p normalised so the lobes
  add to about 1 all the way round; p = 2n (narrower lobes for more sites).
- **Pair strength**: A = ½ (g_i towards j + g_j towards i), each particle's sensitivity in the direction of the other, averaged. The pull or push of size A along the line between them is
  applied **equally and oppositely** to both: momentum is balanced, so no pair can drive itself off (the runaway the owner expected comes from unbalanced pairs; this rules it out by
  construction, and lopsided pairs can be a later arm).
- **Turning**: each particle turns towards the orientation that makes A larger with its neighbours (torque = the rate A changes as it turns, weighted by the pull's distance profile);
  angular velocity with the same friction. Gain set so a particle turns about a radian in roughly 50 steps.
- **Settling**: mean speed and mean turning rate, each averaged over 50 steps, both below 2% of their peaks (peaks from step 100); at least 300 steps, at most **2,000** (a deliberate
  cap: the thread should settle fast).
- **Arms**: n = 1 control (isotropic: every direction the same, g = the site's value; this is C319's mutual world), n = 2, 3, 4. Seeds 1 to 4 (each draws the sensitivities). 16 runs.

## Arithmetic

- Cost: about 12 neighbours a particle in range; 400 × 12 pairs × a few cosines per step; 2,000 steps: well under 10 seconds a run; 16 runs in about 2 minutes.
- **Coordination**: in patchy-particle physics, particles with n narrow attractive patches assemble into structures where each has about n bonded neighbours: chains for 2, honeycomb
  sheets or rings for 3, square nets for 4; isotropic attraction packs about 6 round each. Here sites have mixed signs and the kinds differ, so only the sites that attract the kinds
  nearby bond; I expect each particle's number of close neighbours to fall from about 4–6 (isotropic) towards n, not reach it exactly.
- Settling: C319's mutual runs settled in about 2,000 steps with 1,500 particles; with 400 and the turning, about 500 to 1,500.

## Readings

1. Steps to settle, and whether the cap was hit.
2. **Coordination**: for particles in clusters, the mean number of others within 0.08 (bonded distance about 0.065).
3. Clusters (linked under 0.08, at least 4): count, largest, share in clusters.
4. **Shape**: share of clustered particles with exactly 2 close neighbours (chain-like) and with 3 or more.
5. Pictures: each particle drawn with its sites as short spokes, coloured by kind; all 16 runs.

## Predictions

- **No runaway** in any run (mean speed after settling under 2% of peak; nobody escapes), by construction.
- Most runs settle within 2,000 steps (at least 12 of 16).
- **Coordination falls with fewer sites**: mean coordination n 2 < n 3 < n 4 < isotropic, in at least 3 of 4 seeds.
- **n 2 gives chains and rings** (share with exactly 2 neighbours above 40%); isotropic gives compact blobs (under 25%).
- New shapes the isotropic world couldn't make: open networks, chains, rings, lattices with holes.

## Loops

Each run capped at 2,000 steps.

---

## Part 2 · forces from one energy, and narrow sites (added after Part 1 ran and was looked at; disclosed)

**What Part 1 showed.** No run settled within 2,000 steps (the oriented ones still at 7% to 53% of peak speed), and orientation made clumps, not chains or lattices: every particle
turned its most attractive site towards its neighbours, everything stuck, and particles packed far closer than the bonded distance my arithmetic assumed (20 to 34 neighbours within
0.08). Two causes, both in my design:

1. **The forces had no shared energy.** When the pull depends on direction, the true force has a sideways part (moving round a particle changes which of its sites you face). Part 1
   applied only the straight-line part, and its turning rule wasn't matched to it, so the dynamics weren't the downhill of anything and could keep moving: a lopsidedness I didn't intend.
2. **Sites were wide.** With p = 2n, a site's lobe spans about a radian, so one site can hold several partners. Patchy particles assemble into chains and lattices because each patch
   holds about one partner (valence).

**Part 2**, same particles, seeds and arms (n 1 to 4), same cap of 2,000 steps:
- **One energy per pair**: U = U_push(d) + A · U_pull(d), with U_pull the integral of the pull's distance profile, and A = ½ (g_i + g_j) as before. Forces are its exact gradient
  (straight-line **and** sideways parts, equal and opposite on the pair); each particle's turning is the exact gradient with respect to its own orientation. With friction, the total
  energy can only fall: the world must settle.
- **Narrow sites**: p = 24 (a lobe's half-width about 0.34 radians, about the angle two particles at bonded distance take up next to each other), each lobe peaking at 1 (no
  normalisation), so a site pointing straight at a particle has exactly its table value.
- **Coordination, adaptive**: bonded neighbours counted within 1.5 × the run's median nearest-neighbour distance (Part 1's fixed 0.08 assumed a spacing the particles didn't keep).

Predictions for Part 2: settles in at least 12 of 16 runs; coordination n 2 < n 3 < n 4 < isotropic in at least 3 of 4 seeds; n 2 chain-like (exactly two bonded neighbours) above 40%;
pictures with chains, rings and open networks rather than spiky balls.

---

## Part 3 · a stable time-step for turning (added after Part 2, at the owner's go-ahead; disclosed)

Part 2 had one energy per pair, so with friction the total energy can only fall, yet nothing settled; the likely cause is the explicit update of turning, whose forces change
very steeply with angle at narrow sites (an overshoot each step can add energy). **Part 3**, everything as Part 2 except turning:
- **Overdamped turning**: a particle's orientation changes by gain × turning force × dt each step, with no angular momentum, and by at most 0.05 radians a step. Gain 10 (a turning
  force of about 0.1, typical here, turns a particle about 0.02 radians a step, a radian in about 50 steps, as intended in Part 1).
- **Energy reading**: total pair energy (push plus pull) and kinetic energy every step, to check that the energy falls. If it rises, the integrator is still at fault.

Predictions: energy falls (no rise of more than 1% over any 100 steps after step 200) in every run; at least 12 of 16 runs settle within 2,000 steps (the control may still need longer:
it is unchanged); the rods, chains and filaments of Part 2 remain.
