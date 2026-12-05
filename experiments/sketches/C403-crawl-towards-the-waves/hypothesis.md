# C403 · Cells crawl towards the waves: design and what might happen

Written before any code for the run was written or run (the physics module was checked first: see disclosures). Date: 2026-12-04. Backlog B-116. **Where it sits: exploratory.**

## Question

C402 changed only how far apart touching cells sit, with no direction, and it replaced the particle world's physics with springs. The owner: whole-tissue reorganisation, **keeping the particle world's physics intact** and building on top. Here: as slime mould cells aggregate, each cell steps towards where a passing wave came from. Does a pacemaker make the whole tissue stream towards it, reorganising the layout?

## Design

- **Physics**: the settled composite tissue 2 (try-everything-together's final state), resumed with its own physics unchanged: body forces by region, texture programs (rings, filled cells, polar grains), the module program, contact repulsion, friction, rotation. Resumed alone, it should stay settled.
- **Activity on top** (C401's): neighbours within 1.5 × mean spacing (rebuilt every 10 steps), cells fire on one firing neighbour (θ 1), rest 8 steps.
- **Crawling**: a cell that fires takes the direction towards the neighbours that fired one step before it (where the wave came from), and for the next 10 steps adds a small force of 0.02 along it (a step of about 0.2 cell spacings per wave if unresisted; the physics resists).
- **Arms** (3,000 steps each; 60 pacemaker beats):
  - **pace 1**: one pacemaker (a patch: the outermost connected cell on the right of the tissue and its neighbours) firing every 50 steps; crawling on.
  - **pace 2**: two pacemakers, right and left, both every 50 steps.
  - **random**: random patch starts at the same overall rate (one every 50 steps on average), anywhere; crawling on.
  - **scrambled**: pace 1, but each cell's crawl direction turned by its own fixed random angle (same amount of crawling, no shared direction).
  - **still**: pace 1 activity, no crawling (the physics alone).

## Readings
- **Gathering**: mean distance of cells to the (first) pacemaker, start against end; for random, to the tissue's centre.
- **Layout**: each region's centre, start and end; the tissue's spread (radius of gyration).
- **Integrity**: share of cells with at least 4 of their 6 nearest in their own region (try-everything-together's reading).
- Pictures and a video.

## Predictions
- **pace 1**: cells move towards the pacemaker: mean distance to it falls by at least 20%; the tissue streams and its layout changes (region centres move towards the pacemaker).
- **pace 2**: the tissue stretches between the two pacemakers or splits into two groups.
- **random, scrambled, still**: mean distance to the pacemaker (or centre) changes by less than 5%.
- **Integrity** stays within 0.1 of the start in every arm (the physics keeps regions together while they move).
