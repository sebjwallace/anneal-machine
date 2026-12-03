# C283 · Corollaries and conjectures

Written 2026-12-02, after the run. Corollaries follow from what C283 measured, under its rules. Conjectures are
inferences about what it might mean computationally and as theory: **none has been tested**.

## What C283 established (the ground)

On C282's substrate, routes between modules (bundles) were given two local rules: empty slots sprout a bundle at a steady
chance, and a bundle whose source module lit while its receiving module never did withers with a fixed chance. Episodes
of activity (one module lit on a cleared sheet) ran throughout. From overgrown and from bare starts, the share of routes
settled at the same value for each growth rate, moved about 1.6 times while growth moved sixteenfold, and settled at the
upper edge of C282's every-size band; at the two slowest growth rates the settled substrate gave avalanches of every size.
Routes between neighbouring modules were pruned first.

## Corollaries

1. **Structure can have a balance of its own.** Activity-dependent pruning against steady growth gives the number of
   routes a settled value, reached from either side. This answers part of frontier F-03 (a balance for structure): growth
   need not flood if pruning is driven by use.
2. **The balance follows activity, not just the rates.** Because pruning only judges routes that were tried, the
   substrate's own activity sets how hard it prunes. That makes the settled structure far less sensitive to the rates
   than a rate-only balance would be.
3. **The balance sits at the edge, not in the middle.** Pruning needs activity to act on, so it can't push structure deep
   into the quiet side; the settled point is where activity is just enough to prune at growth's pace. Slow growth puts
   that at the edge of the every-size band.
4. **Rivalry shapes which routes survive.** Routes into neighbours of lit modules fail more and are pruned first, so a
   settled substrate keeps more of its longer-range routes.

## Conjectures (untested)

5. **A structural twin of self-balancing.** Self-balancing holds activity in its band by each cell tuning its
   sensitivity; growth and pruning hold structure near its band by each route's use deciding its survival. The conjecture
   is that the two together could keep a substrate in the balance from both sides, activity and structure, without
   anything set by hand to the band.
6. **Learning lives at the edge.** If structure always settles where activity is just enough to prune, a learning
   substrate would naturally sit near the edge between contained and runaway activity: responsive enough to learn,
   constrained enough not to flood. This would be the structural version of the idea that brains run near criticality.
7. **Pruning that sees only "sender on, receiver off" learns what doesn't follow.** The rule keeps routes whose receivers
   do light when their senders light. With activity from a world rather than random pokes, the surviving routes should
   be those along which things actually follow one another: a substrate that keeps the routes the world uses. This is the
   learning the co-occurrence gap (G-01) has been missing, by removal rather than by adding.
8. **Sparse long-range structure as a stable state.** With rivalry, routes between neighbours are pruned and long-range
   ones survive, which is the brain's own shape: local clusters with sparse long-range bundles. The conjecture is that this
   shape is what a substrate settles into when local competition and activity-driven pruning meet.

## Predictions for experiments (untested)

- **Slower growth** (s 0.001 and below): the settled share should fall towards and into the band, and the spread of sizes
  become more even (corollary 3).
- **A world instead of random pokes:** with episodes driven by things that go together, surviving routes should link
  modules that light together in the world more than chance, and new routes sprouting near used ones should sharpen it
  (conjecture 7, gap G-01).
- **Self-balancing added:** with cells also tuning their own sensitivity (C275), the settled share should move into the
  band, or the band should widen (conjecture 5).
- **Going cold instead of deleting:** pruned routes kept but cold (able to be rewarmed) should settle at a similar share
  but return faster after a change in the world (the owner's "nothing breaks").

## Limits

One substrate, one temperature, one pruning chance, five growth rates, random pokes rather than a world, routes deleted
rather than going cold, one wiring seed per run, and a bundle's links shared by its whole module (a difference from
C282). The every-size spread in the settled state is weighted to large avalanches.
