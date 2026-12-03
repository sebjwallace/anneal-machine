# C338 · Spaced, layered bodies: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-78, after C337. **Where it sits: exploratory.**

## Question

C337: short pull within kinds plus long push between kinds gave a lattice of evenly spaced single-kind dots. Combine that spacing rule with a table that layers kinds: do we get **repeated, layered bodies at even
spacing**: cells?

## Design

C337's model (1,000-particle scale, universal push inside 0.03, each pair's pull or push from 0.03 to its range). **Three kinds**: core (0), middle (1), outer (2), in shares 200, 300, 400 (900 particles).

| pair | strength | range | role |
|---|---|---|---|
| core–core | +1 | 0.06 | the core holds together |
| core–middle | +0.8 | 0.06 | middle wraps the core |
| middle–middle | +0.2 | 0.06 | a loose middle layer |
| middle–outer | +0.8 | 0.06 | outer wraps the middle |
| core–outer | −0.3 | 0.06 | outer keeps off the core (layer order) |
| **outer–outer** | **s** | **0.2** | **bodies keep their distance** |

**Mapped**: s = 0 (no long push: the control; outer–outer range 0.06), −0.25, −0.5, −1. Seeds 1 to 4. 16 runs, cap 3,000 steps.

## Arithmetic

- Each body needs a core; with 200 core particles and a body like C337's dots (about 40 to 50), roughly 4 to 8 bodies, or more and smaller if the long push limits their size. A body's outer layer pushes other
  bodies' outer layers out to 0.2, so bodies sit at least about 0.2 plus their own size apart: in a 1 × 1 box, at most about 15 to 20 sites.
- Without the long push, the outer layers don't mind each other; bodies can touch and merge: fewer, bigger, irregular.
- The long push also acts within a body's own outer layer, spreading it into a thin ring round the middle: the outer layer becomes a membrane.
- Cost: as C337, about 1.5 minutes per arm.

## Readings

1. **Bodies**: clusters (linked under 0.045, at least 10) containing core particles: count, size variation, nearest spacing between centres and its variation.
2. **Layering**: for each body, mean distance from its centre of core, middle and outer particles; layered = core < middle < outer. Share of bodies layered.
3. Pictures.

## Predictions

- s −0.5 and −1: bodies evenly spaced (spacing variation under 0.25) and layered (at least 70% of bodies) in at least 3 of 4 seeds.
- s 0: fewer, larger, less evenly spaced bodies than s −0.5 (spacing variation higher) in at least 3 of 4 seeds.
- Body count rises with the strength of the long push.
