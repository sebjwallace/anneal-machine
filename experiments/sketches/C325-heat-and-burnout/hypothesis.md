# C325 · Heat and burnout: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-75, the owner's idea. **Where it sits: exploratory.**

## The idea

Instead of global phases (C322), one local variable runs everything: each particle's **heat**. A particle that has found its place (low heat for a while) **spawns** a child; a particle
that stays hot **burns out** and dies. Nothing is frozen: a settled particle can heat up later as its surroundings change, and die then. What fits persists and reproduces; what
doesn't falls away. Questions: does a structure grow and limit itself? Is there turnover (births and deaths)? If cut, does it regrow? The owner also asked that things settle quickly and
that we simulate just enough particles; and that children be born gently.

## The model

- C319's isotropic particle force (range 0.1, push inside 0.3 of it; friction half-life 0.04; dt 0.02; force scale 10), open plane (no wrapping), no noise. **4 kinds**, one mutual table
  per seed: entries −1 to 1 plus a **bias** b (b 0 or 0.3: C323's arithmetic said overall cohesion decides whether particles hold together as one body), clipped.
- **Start**: 60 particles, kinds at random, in a disc of radius 0.1 at the centre.
- **Heat**: each particle's speed, smoothed over about 50 steps (exponential average). Reference speed v = 0.068 (a particle pushed by a force of size 1 at its steady speed).
  **Cool**: heat below 0.05 v. **Hot**: heat above 0.3 v.
- **Spawning**: a particle cool for 100 steps in a row spawns one child, of a kind drawn at random, **at the preferred distance** (0.065) in a random direction (gentle birth), then
  waits 200 steps before it can spawn again.
- **Burnout**: a particle at least 100 steps old that stays hot for 150 steps in a row dies (removed).
- **Safety cap**: at most 1,500 particles (if reached, births stop; reaching it means the structure didn't limit itself).
- **Cut test**: at step 2,500, remove every particle left of the population's centre (half the body). Run to step 4,000 in all runs.
- Mapped: b 0 and 0.3; cut or not; seeds 1 to 3. 12 runs.

## Arithmetic

- Doubling time if every particle spawned whenever allowed: about 300 steps (100 cool + 200 wait), so from 60 particles the cap would be reached by about step 1,300. A structure
  that limits itself must therefore stop spawning by crowding: newcomers jostle, heating their neighbours; spawning needs 100 calm steps in a row.
- Settling time of a local disturbance: about 70 steps to cross the range (C319), so a birth disturbs its neighbourhood for roughly 100 to 200 steps: comparable to the 100-step cool
  requirement. That should make crowded regions stop spawning and edges keep spawning: growth at the edge.
- Burnout needs 150 hot steps in a row after age 100: only particles that can't find a place for a long time die. Children pushed off the edge, or squeezed, are the likely misfits.
- Cost: up to 1,500 particles × 4,000 steps; with the cap rarely reached, about 10 to 40 seconds a run; 12 runs in a few minutes.

## Readings

1. Population over time; births and deaths (turnover); whether the cap was reached.
2. Where births happen: share of births at the edge (spawner among the outer third of particles by distance from the centre) against the inside.
3. The cut: population just before the cut, just after, and at the end; recovery = end ÷ before.
4. Pictures over time and films (seed 1, each bias, cut and not).

## Predictions

- **Self-limiting growth**: the population levels off below the cap in at least 4 of the 6 uncut runs (growth in the last 500 steps under 10%).
- **Turnover**: deaths in every run (at least 5% as many deaths as births).
- **Growth at the edge**: more than half of births from the outer third.
- **Regrowth**: after the cut, population recovers to at least 80% of its pre-cut size by step 4,000 in at least 4 of 6 cut runs.
- b 0.3 holds together as one growing body; b 0 grows as scattered clumps.

## Loops

Fixed 4,000 steps; the population cap bounds the work.
