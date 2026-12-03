# C319 · Particles (a tangent): findings

Run: `node run.js` (about 8.5 minutes; the lopsided worlds pack dense clusters, which slows the neighbour search), then `python3 render.py`. Deterministic; frames to
`/tmp/c319-frames`. The live page `index.html` (the same rules, random starts) is published as an artifact, "Particle groups". Design in hypothesis.md, written before
the run code. Date: 2026-12-02. Backlog B-70. **Where it sits: a tangent.** Nothing was changed after the run.

## In short

**Free particles say the same thing as our sheet, more vividly.** Plus and minus charges, with equal or unequal strengths, rush together and freeze. Groups with a
mutual table of pulls freeze too, but into far richer forms than anything on our sheet: cells with concentric rings of different groups round a core, striped worms,
crescents. Groups with a lopsided table never settle: their mean speed stays at a quarter to nine tenths of its peak, and in every lopsided world some clusters
travel as bodies, their members moving together, the fastest crossing a quarter of the box in 100 steps. On free particles, cohesion and motion coexist where on our
lattice (C318) they fought: a body here moves as a unit.

## Numbers (late window, steps 2,000 to 3,000)

| run | late speed / peak | clusters seen | moving bodies | largest shift in 100 steps |
|---|---|---|---|---|
| A charges, seed 1 · 2 | 0.13% · 0.54% | 6 · 8 | 0 · 0 | 0.001 · 0.003 |
| B weighted charges, seed 1 · 2 | 0.18% · 0.00% | 82 · 85 | 0 · 0 | 0.003 · 0.000 |
| C mutual, seeds 1 to 4 | 1.06% · 0.54% · 0.08% · 0.20% | 140 · 198 · 130 · 105 | 0 · 0 · 0 · 0 | 0.032 · 0.043 · 0.001 · 0.003 |
| C lopsided, seeds 1 to 4 | **37% · 24% · 49% · 90%** | 49 · 38 · 27 · 19 | **6 · 2 · 11 · 17** | **0.38 · 0.09 · 0.14 · 0.25** |

Clusters: linked under 0.04, at least 10 particles, sampled every 200 steps. Moving body: members' mean shift at least 0.05 in 100 steps with coherence at least 0.7.

Against the predictions: **mutual runs all settle under 1%**: 7 of 8 (C mutual seed 1 at 1.06%, its long chains still creeping). **No moving bodies in mutual runs**:
held. **Lopsided runs above 20% in at least 3 of 4**: held, 4 of 4. **Moving bodies in at least 2 of 4**: held, 4 of 4. **A as chains of alternating charge**: not quite:
the charges froze into a mesh of tiny same-sign clumps, each surrounded by the other sign (see disclosures: a quirk of the force's shape at short range, not of
charge).

## What the pictures show

`final-charges.png`, `final-groups-mutual.png`, `final-groups-lopsided.png` (last frame of every run); films `film-A-s1.gif`, `film-B-s1.gif`, `film-C-mutual-s1.gif`,
`film-C-lopsided-s1.gif` to `-s4.gif` (all chosen before the run: the first seed of each stage and every lopsided seed).

- **Charges**: a fast collapse, then a frozen mesh. With weights, the same mesh, uneven.
- **Mutual groups**: the most organic static forms of the whole project so far: round cells with two or three rings of different groups (seed 3), segmented worms
  of alternating bands (seeds 1, 4), crescents capping cores (seed 2). They form, wriggle into place, and stop.
- **Lopsided groups**: seed 1 a thin gas with solid balls and small groups that zip through; seed 2 a foam of strands that never stops rearranging; seed 3 a large
  ringed cell and a membrane cluster wandering; seed 4 a few compact multi-group bodies travelling fast across an almost empty box, sweeping up stragglers.

## What it means

The settling and chasing claim holds for free particles as cleanly as for the sheet: mutual pulls have a shared energy that friction drains; lopsided pulls don't, and
motion persists. Two things are new. First, **mutual tables already make rich form** on free particles: membranes and nested rings need no lopsidedness, only room to
move and a range of pulls. Second, **lopsided bodies here move as units**: because a particle is carried by its cluster (velocity is shared through the pulls of all its
neighbours at once), a body's members go the same way together, which C318's cells, each stepping alone at random, could not do.
