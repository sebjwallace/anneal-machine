# C330 · Assemblies: findings

Run: `WORLDS=2,3 node run.js` and `WORLDS=4,5,mixed node run.js` (about 30 seconds each; deterministic; final states to `/tmp/c330-pos`), then `python3 render.py`. Design in hypothesis.md,
written before the run code. Date: 2026-12-03. Backlog B-76. **Where it sits: exploratory.** Nothing changed after the run; the large pictures were chosen after it (disclosed).

## In short

**Rigid shapes with kinds at their corners self-assemble into recognisable, repeated structures, and they settle.** 18 of 20 worlds settled within the cap, some in a few hundred steps: treating
each assembly as a rigid body moved by ordinary balanced forces avoided C324's trouble entirely. The clearest result is the sticks: a stick with one end of a self-attracting kind and the other
of a kind that avoids it formed **micelles**, rings of sticks with the attracting ends inward and the other ends pointing out, the structure soap molecules make, repeated across the whole
space (seeds 2 and 3). Sticks with the same kind at both ends made an open, branching mesh (seed 4) or tight balls (seed 1). Triangles made rosettes and ringed cells, squares and pentagons
cored bodies, stacked arcs and, in one seed, an even lattice-like gas; mixed worlds made composite rosettes of several shapes. The shape and the arrangement of kinds round it gave each
assembly a direction, the owner's north and south pole, with no angular forces at all.

## Numbers (seeds 1 · 2 · 3 · 4)

| world | steps to settle | clusters (≥3), largest | mean contacts | regularity |
|---|---|---|---|---|
| sticks (300) | 379 · 2,377 · 2,264 · cap | 15/44 · 24/30 · 2/283 · 1/300 | 23 · 12 · 9 · 4 | 0.04 · 0.14 · 0.26 · 0.09 |
| triangles (200) | 2,384 · 1,984 · 2,746 · 464 | 18/29 · 1/200 · 5/56 · 13/22 | 6 · 7 · 32 · 15 | 0.24 · 0.28 · 0.31 · 0.06 |
| squares (150) | 1,337 · 300 · 508 · 313 | 18/13 · 11/22 · 8/34 · 12/26 | 8 · 14 · 23 · 15 | 0.12 · 0.76 · 0.93 · 0.89 |
| pentagons (120) | 403 · 1,805 · 604 · 1,817 | 11/18 · 7/45 · 8/25 · 1/120 | 12 · 6 · 16 · 5 | 0.08 · 0.57 · 0.68 · 0.08 |
| mixed (193) | 1,742 · 1,416 · 1,029 · cap | 16/18 · 9/40 · 7/40 · 6/81 | 11 · 10 · 18 · 7 | 0.11 · 0.51 · 0.80 · 0.24 |

Contacts count other assemblies with a corner within 0.05; high counts (above about 6) mean assemblies pressed into each other in dense balls, as free particles do. Regularity: how consistently
touching same-shape assemblies are turned relative to each other (0 random, 1 fixed). Full: `out-23.txt`, `out-45mixed.txt`.

## Against the predictions

- **Settles in at least 15 of 20**: held (18).
- **Single-species more regular than mixed in 3 of 4 seeds**: **failed** (2 of 4).
- **Sticks form chains or ladders (contacts 2 to 3)**: **failed**: sticks made micelles, meshes and balls; contacts 4 to 23.
- **Pentagons cluster like round particles (contacts above 4)**: held (5 to 16).
- **Recognisably different structure for each shape**: held by eye, with the kinds at the corners mattering as much as the shape.

## What the pictures show

`sheet.png`: all 20 worlds (rows sticks, triangles, squares, pentagons, mixed; columns seeds). `large-sticks-s3.png` (micelles), `large-triangles-s2.png`, `large-squares-s3.png`,
`large-mixed-s3.png`. Micelles of sticks (seeds 2, 3); a branching stick mesh (seed 4); rosettes of triangles round a red core (seed 1) and ringed triangle cells (seed 4); square and pentagon
bodies, ringed or capped; a pentagon lattice-gas (seed 4); composite rosettes in the mixed worlds.

## What it means

This is the owner's assemblies idea working: spatial constraint plus kinds gives self-assembly, the way real molecules do, without any new force. The pattern of kinds on a shape decides what it
builds, as the table decided bodies in C327: a stick that is attracting at one end and indifferent or repelling at the other is an amphiphile, and amphiphiles make micelles. And because these
worlds settle quickly, they could be a base for the next steps: the micelle is a compartment, a membrane round an inside, which is where the owner's particle memories of membranes and
compartments began.
