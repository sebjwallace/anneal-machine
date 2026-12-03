# C330 · Assemblies: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-76, the owner's idea. **Where it sits: exploratory.**

## The idea

Particles held in rigid shapes (assemblies): sticks (2), triangles (3), squares (4), pentagons (5), each corner a particle of some kind. The shape is a spatial constraint. What structures form?

## The model

- C319's particle force between particles of **different** assemblies (range 0.1, push inside 0.3 of it, triangular pull beyond; friction half-life 0.04; dt 0.02; force scale 10). Particles of
  the same assembly don't act on each other: the shape holds them.
- Each assembly is a **rigid body**: a centre, an angle, a velocity and a turning rate. It moves by the sum of the forces on its particles (divided by its number of particles) and turns by the
  sum of their turning effects (divided by the sum of their squared distances from the centre), both with the same friction. Forces are mutual and straight-line, so every pair is balanced
  and there is one energy, which friction can only lower: the world must settle (unlike C324, where steep angular forces broke this).
- Side length of every shape **0.05** (inside the pull's range, so neighbouring corners of different assemblies can bind at about 0.03 to 0.065).
- **Kinds**: 3; one mutual table per seed (entries −1 to 1). A **species** is a shape with a kind at each corner (drawn at random per seed).
- **Worlds**: one species only (sticks, triangles, squares, pentagons: every assembly identical), or **mixed** (one species of each shape, in equal numbers of particles). About **600 particles**
  per world (300 sticks, 200 triangles, 150 squares, 120 pentagons; mixed: 150 particles of each), wrapped unit box, random positions and angles.
- Settling: mean speed of corners (moving and turning) over 50 steps below 2% of its peak (from step 100), at least 300 steps, at most 3,000.
- Seeds 1 to 4. 20 runs.

## Arithmetic

- Cost: 600 particles, about 12 others within range each; 3,000 steps: a few seconds a run.
- Every assembly in a single-species world is identical, so whatever contacts suit one suit all: I expect **regular, repeated structure** (chains, ladders, sheets, rings) more than free particles
  gave, and its form set by the shape: sticks bind end to end or side by side (chains and ladders); triangles and their kinds' arrangement favour sheets or rings; larger shapes, being rounder,
  behave more like single big particles.
- The kinds at the corners give each assembly a direction: a stick with a red end and a blue end is the owner's north and south pole, with no angular force needed.

## Readings

1. Steps to settle.
2. **Clusters of assemblies** (two assemblies touch if any of their corners are within 0.05): count, largest, share of assemblies in clusters of at least 3.
3. **Contacts**: mean number of other assemblies each touches.
4. **Regularity**: for clustered assemblies, the spread of angle between touching assemblies (a low spread means they line up in a repeating way): circular spread of the relative angle,
   folded by each shape's symmetry.
5. Pictures: every assembly drawn as its shape with coloured corners.

## Predictions

- Settles within 3,000 steps in at least 15 of 20 runs.
- Single-species worlds more regular than mixed ones (lower relative-angle spread) in at least 3 of 4 seeds.
- Sticks form chains or ladders (mean contacts about 2 to 3); pentagons cluster more like round particles (contacts above 4).
- Recognisably different structure for each shape, by eye.

## Loops

Each run capped at 3,000 steps.
