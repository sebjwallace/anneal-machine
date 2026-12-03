# C326 · Heat as strain: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-75, after C325. **Where it sits: exploratory.**

## Why

C325 read heat as speed: in open space every newcomer found room, settled and read cool, and a particle squeezed but held still also read cool, so almost nothing died and the colony
never stopped growing. The owner's own word was **strain**: the forces a particle is holding against, even at rest. Here heat is strain; everything else as C325.

## The model (changes from C325)

- **Strain** of a particle each step = the sum of the sizes of the pair forces on it (in units where one pair at full pull or full push is 1), not their net. Balanced but squeezed or
  stretched reads high; neighbours at a comfortable distance read low.
- **Heat** = strain smoothed over about 50 steps. **Cool**: below 0.3. **Hot**: above **H**, mapped: H 1.5 and 3.
- Spawning and burnout rules, gentle births, cap (1,500), cut at step 2,500, 4,000 steps: as C325. Bias 0 and 0.3; seeds 1 to 3; cut or not. 24 runs.

## Arithmetic

- The push zone ends at 0.3 of the range, where the force is zero; attracting pairs come to rest near there (strain near 0 from them). Pushed to 0.2 of the range, a pair's push is 0.33; at
  0.1, 0.67. Six neighbours squeezed to 0.2 give a strain of about 2; to 0.1, about 4. So H 1.5 kills a particle squeezed moderately by its neighbours; H 3 only one squeezed hard.
- A newborn placed at the preferred distance (0.65 of the range, peak pull) feels up to |a| from its parent: it is strained until it moves in, so it reads warm for a while but won't die
  (death needs 150 hot steps after age 100). If its place is crowded, it stays squeezed and dies: selection of where children can live.
- Disliked neighbours (a < 0) push beyond the push zone: a particle stuck beside kinds it dislikes holds strain too.
- Growth: each birth adds to the crowding of the parent's neighbourhood; when the interior is packed enough that new arrivals stay squeezed, births there are balanced by deaths, and growth
  should continue only where there is room at the edge, slowing as the body's own pull packs it.

## Readings

As C325: population over time, births, deaths, edge births, cap, growth in the last 500 steps; after the cut, end ÷ before. Plus the share of deaths among particles under 300 steps old
(children dying young, at birth sites that didn't fit).

## Predictions

- **Turnover**: deaths at least 10% of births in at least 9 of 12 uncut runs (more at H 1.5).
- **Self-limiting**: growth in the last 500 steps under 10% in at least half the uncut runs at H 1.5.
- **Most deaths young** (over half under 300 steps old).
- **Regrowth towards a size**: where uncut runs level off, cut runs end within 0.8 to 1.25 of their pre-cut size.

## Loops

Fixed 4,000 steps; the cap bounds the work.
