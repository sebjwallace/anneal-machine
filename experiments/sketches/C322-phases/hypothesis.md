# C322 · Phases: settle, freeze, spawn, repeat: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-70 (the particle tangent). **Where it sits: objective** (aimed at a target the owner described; relabelled from "a tangent" at his request, 3 December 2026).

## The owner's idea

Mutual pulls, so each phase settles. Phase 1: a subset of kinds self-organises; when it has settled (a threshold), it **freezes**: it stays in place and no longer moves.
Phase 2: new particles are spawned, possibly of different kinds; they interact with each other as usual and with the frozen particles, which still pull and push but don't
move. Repeat for 3 or 4 phases. His hypothesis: phase 1 gives a body plan, a larger structure, and later phases fill in the lower-level structures. Spawning could be from
parents (children appear where their parent is), evenly across space, or other schemes; start simply: once phase 1 has settled, each of its particles spawns an equal number.

## The model

- C319's particle force (push inside 0.3 of range, triangular pull or push beyond; friction half-life 0.04; dt 0.02; force scale 10); wrapped unit box; no noise.
- **Kinds**: 8, two new kinds per phase (phase 1: kinds 0–1; phase 2: 2–3; phase 3: 4–5; phase 4: 6–7). **One mutual table** over all 8 kinds, entries −1 to 1, drawn per seed.
- **Phase 1**: 120 particles, kinds 0 and 1 alternating, placed at random in a disc of radius 0.2 at the centre (an embryo, so the result is one body rather than a field of
  them; my choice, disclosed).
- **Settling**: the phase ends when the moving particles' mean speed, averaged over 50 steps, falls below 2% of that phase's peak, at least 200 steps in; at most 4,000 steps
  (limit). Then all moving particles freeze.
- **Spawning**: each particle of the phase just frozen spawns **2** children, each placed within 0.01 of its parent, each of the next phase's two kinds at random. Phases:
  120 → 240 → 480 → 960 particles; 1,800 in all.
- Frozen particles exert forces on movers as usual but never move. Movers feel everything in range.

**Arms** (decided now):
- **Same range**: every pair at range 0.1.
- **Shrinking range**: a pair's range is set by the newer of the two particles' phases: 0.1, 0.07, 0.05, 0.035 for phases 1 to 4. Reason: with the same range for every phase,
  later particles feel structure at the same scale as the first, so the arithmetic below says they can't make finer structure than phase 1; shrinking range is the simplest way
  to give later phases a finer scale (as signals in development act over shorter distances later on).

Seeds 1, 2, 3; 6 runs.

## Arithmetic

- Particles settle at about the peak of the pull, 0.65 of the range, from each other: 0.065 at range 0.1. A disc of radius 0.2 holds 120 particles at spacing about 0.032
  (crowded: they'll spread to about 0.065 apart, a body of radius about 0.4 if they stay together, or several bodies if pushed apart).
- Children start within 0.01 of their parent, well inside the push zone (0.03 at range 0.1): they'll be thrown outward by their parent and siblings at once, landing at about
  0.03 to 0.065 away, near the frozen structure. With the same range, the 960 phase-4 particles in a box already holding 840 frozen will be packed at spacing about 0.024, under
  the push zone: phase 4 will be crowded, and its structure set mostly by the room left.
- With shrinking range, phase 4's push zone is 0.0105 and its preferred spacing about 0.023: about the room it will have. Its structures should be about a third the size of
  phase 1's.
- Settling time: C319's mutual runs settled within about 2,000 steps at 1,500 particles; each phase here should settle well inside the 4,000-step limit.

## Readings

1. Steps each phase took to settle (and whether any hit the limit).
2. Per phase, among that phase's particles: clusters (linked under 0.4 of that phase's range, at least 5); count, median size, mean radius.
3. **Nesting**: share of each phase's particles ending within that phase's range of an earlier-phase particle (they stay on the scaffold), and their mean distance from their parent.
4. **Scale**: mean radius of each phase's clusters, phase 4 against phase 1.
5. Pictures after each phase (frozen and new), and a film.

## Predictions

- Every phase settles inside the limit.
- Children stay on the scaffold: at least 80% within range of an earlier particle in every phase.
- **Phase 1 sets the overall shape**: the final picture's outline (where any particles are) is phase 1's outline, filled in.
- **Same range**: later phases' clusters no smaller than phase 1's (radius ratio phase 4 / phase 1 above 0.7): structure at one scale, filled in and crowded.
- **Shrinking range**: phase 4 clusters about a third the radius of phase 1's (ratio under 0.5): nested structure at finer scales: the owner's body plan, then lower-level
  structure.

## Loops

Each phase has a 4,000-step limit; spawning and analysis are bounded.

---

## Part 2 · a fairer settling test (added after Part 1 ran and was looked at; disclosed)

**Fault found in Part 1.** Children are born within 0.01 of their parent, deep in the push zone, so each phase opens with a burst of speed far above anything that follows.
"Below 2% of the phase's peak" then measured against the burst, and 6 of the 18 later phases froze at the 200-step minimum, likely while children were still drifting
outward: the halos around the phase-1 bodies may be partly particles frozen in flight.

**Part 2** (same code otherwise, same seeds and tables, `PART=2`): the peak is measured only after the first 100 steps of a phase (after the birth burst), and the minimum is
raised to 400 steps. Predictions as Part 1, plus: fewer phases end at the minimum (at most 2 of 18), and children end nearer their parents than in Part 1 (mean distance from
parent lower in most phases).
