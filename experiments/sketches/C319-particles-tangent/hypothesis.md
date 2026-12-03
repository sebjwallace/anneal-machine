# C319 · Particles (a tangent): design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-70. **Where it sits: a tangent**, the owner's choice: a reproduction, from his
description, of a particle experiment he ran about a year ago, to illustrate what he means and to look for something more novel from where C317 and C318
left us. Cells on our sheet can't move like this; these particles can.

## The owner's experiment, as he described it

Positive and negative charged particles in a field, thrown in at random, doing what you'd expect. Then particles of different weights, some more strongly
charged than others. Then particles grouped, with rules between groups: some groups attract each other, some repel, each attraction or repulsion weighted;
the combinations gave many interesting dynamics. He may have forgotten details and will recognise it when he sees it.

## The model (one model, three stages; only the interaction rule changes)

- Particles in a wrapped square of side 1, each with a position, a velocity and a group. Each step: velocity × friction, plus force × dt; position += velocity × dt.
  dt 0.02; friction halves velocity every 0.04 time units (× 0.707 a step). No noise.
- Force between two particles within range r_max 0.1, along the line between them: inside 0.3 r_max a universal push apart (so particles never overlap), beyond
  it a pull of strength a, rising to a peak at about 0.65 r_max and back to zero at r_max (a triangle). a > 0 attracts, a < 0 repels. Scaled by r_max × 10.
  This is the standard "particle life" force (Ventrella's Clusters; Tom Mohr's version), chosen because it is what the owner's description most resembles,
  not Coulomb's 1/r² (disclosed).
- **Stage A, charges**: two groups, +1 and −1, 1,000 particles half and half. a(i, j) = −q_i q_j: opposites attract, likes repel.
- **Stage B, weighted charges**: each particle's charge size drawn from 0.3 to 1.5, sign half and half. a(i, j) = −q_i q_j.
- **Stage C, groups**: 6 groups, 1,500 particles; a(i, j) = M[group i][group j] from a table. Two kinds of table, 4 seeds each: **mutual** (M symmetric, entries
  −1 to 1) and **lopsided** (every entry drawn independently, −1 to 1).

## Arithmetic

- Particle i feels a(i, j) from j, and j feels a(j, i) from i. Mutual exactly when a(i, j) = a(j, i). Stages A and B are mutual for every pair (−q_i q_j is
  symmetric), and so is C's mutual table. Then the forces derive from one energy, friction drains it, and with no noise the particles must come to rest: settling
  and chasing's claim, now for free particles. The lopsided table has no such energy.
- Speeds: a force of size F gives a terminal speed of about F × dt / (1 − 0.707) ≈ 0.07 F; with F up to 1 that is 0.0014 a step, so a particle crosses r_max in
  about 70 steps and the box in about 700. Runs: 3,000 steps.
- Neighbours: 1,500 particles in a unit box, about 47 within r_max on average; with a grid of cells r_max wide, about 1,500 × 9 × 15 ≈ 200,000 pairs a step; 3,000
  steps in a few seconds.

## Readings

1. **Mean speed** over time; **late** (steps 2,000 to 3,000) against its peak. Settled = late mean speed under 1% of the peak.
2. **Clusters**: particles linked when closer than 0.04; clusters of at least 10.
3. **Moving bodies** (particles keep their identity, so this is clean): for each cluster at step t (every 200 steps in the late window), the mean displacement of
   its members over the next 100 steps. Moving body = mean displacement at least 0.05 (half r_max) **and** coherence (length of the mean displacement over the
   mean length of the members' displacements) at least 0.7: the members went the same way together.
4. Films of every run; and a live page (the same rules) where the owner can change the table, the stage and the settings.

## Predictions

- **A, B and C mutual**: settle (late speed under 1% of peak) in every run; no moving bodies. A: mixed clumps and chains of alternating charge; B: the same with
  strong charges at the centres of clumps.
- **C lopsided**: doesn't settle (late speed above 20% of peak) in at least 3 of 4 seeds; moving bodies in at least 2 of 4.
- Lopsided structures recognisable from particle life: chasing pairs of groups, rotating or crawling clusters, membranes round cores.

## Loops

Fixed step counts.
