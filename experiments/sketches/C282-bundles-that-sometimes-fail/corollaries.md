# C282 · Corollaries and conjectures

Written 2026-12-02, after the run. Corollaries follow from what C282 measured, under its rules. Conjectures are
inferences about what it might mean computationally and as theory: **none has been tested**.

## What C282 established (the ground)

On C281's substrate (modules of 16 fully wired cells; cells lighting on half of a gate's members, most open gate; bundles
of 6 links from one source module on one gate; rivalry between neighbours), each module's bundle at each level was
present with chance p, fixed in the wiring. A whole module was lit and let go. From p = 0.2 to 0.4, at both temperatures
tried, avalanches came in every size, from nothing to hundreds of cells, spread across 6 to 8 doubling bins with no gaps.
Above that range relay was all or nothing; below, activity stayed in its module. Activity lit about a fifth of what the
wiring could reach when routes were plentiful, and most of it when they were few.

## Corollaries

1. **How many routes exist between modules sets the substrate's regime.** With certain relay, the number of present
   routes alone took the substrate from contained, through every-size cascades, to all or nothing.
2. **A band can be held by structure.** The every-size stretch didn't depend on temperature in the range tried and needed
   no regulation: wiring placed the substrate in it. This is a second route to the balance found by self-balancing
   (C275 to C277), which holds a band through activity.
3. **Rivalry widens a structural band.** By capping how much of a well-connected web can be lit at once, rivalry makes
   spread fall off more gently than reach as routes thin, stretching the band beyond the bare structural switch.
4. **Reach is the ceiling; rivalry is the share.** What a lit module can set off is bounded by what the bundles can reach,
   and rivalry decides how much of that lights.

## Conjectures (untested)

5. **Graded influence from all-or-nothing parts.** Each relay here is all or nothing, yet across the substrate a single
   lit module's influence came in every size. Computationally, a substrate of reliable digital parts can still give graded,
   variable outcomes if its routes are sparse enough. That may be how assemblies could have influence of every strength
   without any connection being weak.
6. **Sparse routes make a substrate both stable and responsive.** Too many routes and everything cascades; too few and
   nothing travels. In the band, a disturbance can stay local or travel far depending on where it lands. The conjecture
   is that associative memory works best on a substrate in this band: cues spread to related assemblies without lighting
   everything.
7. **Learning could place a substrate in the band.** If forming adds routes and pruning removes them (backlog B-29,
   frontier F-03), a balance between the two could keep the number of routes near the band, a structural counterpart of
   self-balancing. This would connect the balance for structure (F-03) with the narrow bands of activity seen across the
   arc.
8. **Where a cascade goes is a readout of structure.** Since activity follows the reachable web, which modules light from
   a given module says which are connected downstream of it: a substrate whose spreading reports its own wiring, which is
   close to what recall is.

## Predictions for experiments (untested)

- **Larger sheets, finer p:** the band's width in p should hold, or widen, as the sheet grows; if it shrinks towards a
  point, this was a small-sheet effect (corollary 2 would weaken).
- **Rivalry varied:** stronger rivalry should stretch the band further and lower the all-or-nothing ceiling (corollary
  3).
- **Warmer:** above about 0.6, noise ignites modules (C281); the band should shrink as noise takes over.
- **Assemblies on the band:** memories laid on a substrate with p in the band should recall from a cue without the whole
  sheet lighting, where p = 1 should flood and p = 0.1 should fail to complete across modules (conjecture 6).
- **Growth and pruning:** a rule that adds bundles where modules are used together and removes unused ones should settle
  the number of routes, possibly inside the band (conjecture 7; backlog B-29, F-03).

## Limits

One sheet size, one module size, bundles that relay almost surely, presence decided at random, rivalry fixed, two
temperatures, three wirings. The sizes are broad but not a clean power law, and the fizzles form a separate spike. With a
different lighting rule, or bundles that relay only by chance, the picture could differ.
