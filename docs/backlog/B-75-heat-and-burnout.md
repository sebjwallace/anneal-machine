# B-75 · Heat and burnout: local settling, spawning and dying (thread: organic form)

Kind: **experiment**. Status: **parked** (3 December 2026, after C329). Resume with a shared limit (bounded arena or birth budget) or competition between bodies, so selection favours bodies. Raised by: the owner (3 December 2026). Where it sits: **exploratory**. May replace the fixed phases of C322 and B-72.

## The idea, as the owner gave it

Measure each particle's **heat** (its energy or strain): low when it has settled into a stable place, high when it is being thrown about. Then let the dynamics run on that one
local variable instead of global phases:
- A particle whose heat stays low has **found its place**: it settles (becomes quiet) and **spawns** the next generation.
- A particle whose heat stays high **burns out and dies**: a misfit that couldn't find its place. Pruning misfits also makes the simulation faster.
- Particles are **not frozen**: a particle in a low-heat state can later heat up as its surroundings change, and burn out then. Fit is not permanent.
- What persists is what fits; what doesn't falls away. A basic form of selection from a simple local rule, and a return to the project's idea of strain (forces out of place,
  energy rising).
- Ask: if the structure is cut or poked, does it rebuild or reorganise?
- From developmental biology: cells are born and later die because they were only there for a while to help make a shape; constant birth and death, not designed, just the
  consequence of the rules each cell type follows. A proliferation of cells makes a shape; when the shape reaches a certain form some cells become stressed misfits and die,
  leaving behind a structure built from another type they were interacting with (scaffolding that removes itself).

## Notes for the design (mine, to be agreed)

- **Heat** could be a particle's own speed averaged over a short window (kinetic), or the strain it feels: the size of the forces on it, or how far it is from comfortable
  (potential), or both; a short memory so one jolt doesn't kill it.
- Thresholds and timescales for settling, spawning and burnout are new settings to map, not tune; a cap on population (or a cost of spawning) to keep it bounded.
- Readings: population over time, what structure persists, turnover (births and deaths), recovery after a cut.
- Links: flow and heat (the founding note: misfit is heat, heat drives restructuring); search at every level (local search and selection); C322 (phases, to be replaced by local
  settling).

## Progress

- **C325** (3 December 2026): heat as smoothed speed; calm spawns gently, hot burns out. Grew a spreading colony that regrows after a cut, but never limited itself, and almost nothing died.
  Next: heat as strain (the forces a particle holds against, even at rest) and a limit (crowding or a shared birth budget).
- **C326** (3 December 2026): heat as strain. Selection appears (deaths 10% to 51% of births); one cohesive table grew an irregular, lobed, self-limiting body that regrew partly, into a new
  shape, after a cut; others burned out from a strained start or grew without limit. Next ideas: a bias between 0 and 0.3; child kinds by lineage; whether a cut edge heals.
- **C327** (3 December 2026): biases 0.1 to 0.2, six seeds: no bias makes self-limiting reliable (1, 2, 2 of 6); the table decides (one table makes an irregular elongated body at every bias).
  Next ideas: many tables at one bias, read what body-making tables share; or let tables vary by lineage and let burnout select them.
- **C328** (3 December 2026): 60 tables: 18% make self-limiting bodies; cross-attraction orders outcomes on average, but no statistic predicts a body.
- **C329** (3 December 2026): inherited tables with burnout selection: lineages take over and evolve towards spreading (weaker cross-attraction); 3 of 4 grow to the cap; sectors by lineage.
  Next ideas: a shared limit (bounded arena or birth budget), or competition between bodies, so selection favours bodies.
