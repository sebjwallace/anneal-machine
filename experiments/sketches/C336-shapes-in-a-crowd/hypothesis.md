# C336 · Shapes in a crowd: design and what might happen

Written before the run. Date: 2026-12-03. Backlog B-76, the owner's request after C334 and C335. **Where it sits: exploratory.**

## Question

C334's assemblies with bodies (cores), now with **a diversity of shapes together** (sticks, triangles, squares, pentagons in one world) and **single free particles** among them. What forms?

## Design

C334's model and code (C330's species and tables per seed: each shape has its own pattern of kinds; side 0.05), one world containing all four shapes with equal numbers of particles each (60 sticks, 40
triangles, 30 squares, 24 pentagons: 480 particles) plus **singles**: free particles of the same three kinds, kind at random. Arms: core **0** or **10**; singles **0** or **240**. Seeds 1 to 4. 16 runs.

## Arithmetic

- 720 particles at side 0.05: shapes cover about 0.12 of the box; singles add little area: not crowded.
- Singles have no body and no turning; they feel and exert the same pulls as corners. A single whose kind a shape's corner likes binds to it; singles that like each other clump; so singles can act as glue
  between shapes, or coat them, or form their own droplets.
- Cost: about 1,000 assemblies' worth of particles, under two minutes per arm.

## Readings

C334's: strictly-inside overlap (shapes only), settling, clusters (assemblies touching, singles included), contacts. Plus: **singles bound**: share of singles within 0.05 of a shape's corner; **mixed
clusters**: share of clusters (3 or more assemblies) containing more than one shape. Pictures.

## Predictions

- Core 10 lowers overlap against core 0 (as C334), with or without singles.
- With singles, clusters are larger and more often mixed (singles gluing shapes of different kinds), in at least 3 of 4 seeds at core 10.
- At least half the singles end bound to shapes.
