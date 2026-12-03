# C307 · A cascade of organisers: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-58 (inserted in the development thread after C306; the
owner's go-ahead). **Where it sits: exploratory.**

## The question

C306: two gradients read through thresholds gave 9 regions in the same places every seed (96.6% agreement), but self-organised repeats
(Turing spots) landed in different places each seed (field correlation −0.04), and a gentle edge gradient pinned them only near its source.
In embryos, each level of pattern is laid down from the boundaries of the level before. **Do boundaries that emit new chemicals give
reproducible nested structure, and do they pin the repeats?**

## The cascade (C306's sheet and noise, the same 5 seeds)

- **Level 0** (as C306): gradients A (left edge) and B (top edge), thresholds, 9 regions.
- **Level 1, organisers at boundaries.** Each cell whose A band differs from a left or right neighbour's makes chemical **C** (vertical
  boundaries); each whose B band differs from an upper or lower neighbour's makes **D** (horizontal boundaries). Each cell's decay rate carries
  ±20% noise, as for A and B. C and D diffuse and decay with a short decay length (**4 cells**). Each cell reads them through a threshold
  (half the noise-free value one decay length from a straight boundary, about 0.37 of the source): near a vertical boundary or not, near a
  horizontal one or not. Within each region this gives **4 zones**: core, vertical rim, horizontal rim, corner: 36 identities in all.
- **Level 2, repeats anchored to organisers.** The Turing chemistry of C306 (γ 1), with the activator's production raised by the organisers:
  a → a + 0.2 × (C + D), capped at +0.2.

## Conditions (each 5 seeds)

1. **Free repeats** (C306's condition 2, rerun as the reference).
2. **Edge-anchored, stronger** (C306's condition 3 with A's boost raised from 0.1 to 0.2, the same strength as the organisers' boost): a fair
   comparison of anchoring by a global edge gradient against anchoring by local organisers.
3. **Organiser-anchored** (the cascade).

Plus the level 1 identities themselves.

## Readings

Level 1: identity agreement between seeds over all pairs (36 identities), and per zone kind. Level 2: field correlation between seeds (mean over
pairs, and within region cores against rims), spots per seed and per region, and **spots in the same place** (a spot centre in one seed within 3
cells of one in another, as a share). Pictures: the 36 identities (five seeds), and repeats under each condition (five seeds), and one composed view.

## The arithmetic, done beforehand

- **Level 1.** Region boundaries wobble by a cell or two between seeds (C306). Rims follow their boundary, so a rim shifts with it, and the
  threshold at 0.37 of the source sits about 4 cells from the boundary with its own small noise. Regions are about 21 cells wide, so each holds
  two rims of about 4 cells and a core of about 13. **I expect agreement a little below level 0's (about 90%), lowest at rim edges.**
- **Level 2.** The organisers raise the activator in bands about 4 cells wide along every boundary: spots should form there first, in rows
  along the boundaries, and then the interior fills in relative to them. With cores about 13 cells across and spots about 12 apart, each core has
  room for roughly one spot per row, so there is little freedom left for noise. **I expect spots in rows along boundaries, the same each seed, and
  field correlation well above C306's (perhaps 0.4 to 0.7)**; the stronger edge gradient should pin only near the left edge, as before (about 0.1
  to 0.2 overall).

## What counts as "something emerging" (set beforehand, in general terms)

Nested structure (regions, zones within them, repeats within those) that comes out the same across seeds, against structure that doesn't; and
whether organisers at boundaries pin repeats where a global gradient of the same strength didn't.

## What might happen

My guess: level 1 zones reproducible (about 90%); repeats in rows along boundaries and reproducible under organisers (correlation around 0.5),
not under the edge gradient; the picture should look like a grid of tiles, each with a rim of spots and a core, the same each time.
