# C315 · A shape that answers back: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-68 (1), the first experiment after the theory note
[overlay and loop](../../../docs/theories/overlay-and-loop.md) (the owner's go-ahead). **Where it sits: exploratory.**

## The question

Every form so far was patterned on a fixed square. Here the tissue's shape is free: it grows where its own chemistry is high, and the chemistry lives
on the shape it has grown. **Does closing that loop give forms that don't read as an overlay (buds, branches, lobes), and are they the same in kind
from seed to seed?**

## The model

A 128 × 128 space, mostly empty. **Tissue** starts as a disc of radius 6 in the centre. On the tissue, C306's chemistry (Schnakenberg: activator u,
inhibitor v 40 times as diffusive, ±5% per-cell rates, small initial noise); diffusion only between tissue cells (nothing flows into empty space).
**Growth**: every 20 steps, each empty cell touching the tissue becomes tissue with chance G if the touching tissue cell with the most activator is in a
spot (u above the tissue's mean u); a new cell takes that cell's chemistry. So tissue grows out of spots, carrying the spot's chemistry with it, and the
chemistry then reorganises on the new shape. Run until the tissue reaches **3,000 cells** (or 400,000 steps).

## Arms (5 seeds each)

1. **Uniform growth (control)**: every empty cell touching the tissue becomes tissue with chance G / 4 every 20 steps, whatever the chemistry (the loop
   open: shape doesn't depend on pattern).
2. **Loop, γ 1** (spots about 12 apart), G 0.05.
3. **Loop, γ 2** (spots about 8 apart), G 0.05.
4. **Loop, γ 1, faster growth** (G 0.2).

## Readings

At the end: area; **compactness** (perimeter² ÷ area: about 4π ≈ 12.6 for a disc, larger for a lobed or branched shape); **arms** (separate pieces of tissue
crossing the circle at 70% of the furthest reach from the centre); **tips** (tissue cells with only one tissue neighbour in eight, a crude count of branch
ends); spots; steps taken. Spread across seeds of compactness and arms (the same in kind?). Pictures: final shapes (five seeds per arm) coloured by activator,
and growth in snapshots for one seed.

## The arithmetic, done beforehand

- **Control**: growth everywhere at the edge: a roughly round, rough-edged blob (compactness perhaps 15 to 25 from roughness), arms about 1 (one connected ring).
- **Loop**: growth only out of spots at the edge. A disc of radius 6 holds one or two spots; growth there makes a bulge; on the bulge the spot moves outward with
  the tip (the new cells carry its chemistry); behind it the inhibitor's reach (about 12 cells) lets new spots form along the sides only once the bulge is long
  enough: **fingers that grow from their tips and, as they widen or lengthen, may split or sprout side branches**. The number of arms at 3,000 cells: perhaps 4
  to 10; compactness well above the control's (40 or more). γ 2 (closer spots): thinner, more numerous fingers. Faster growth (G 0.2): growth outpaces the
  chemistry's reorganisation, so tips may not hold their spots: blobbier, closer to the control.
- **Same in kind?** Arm counts and compactness should vary little across seeds in each loop arm (the chemistry sets finger width and spacing), while the exact
  shape differs.

## What counts as "something emerging" (set beforehand, in general terms)

Forms the control can't make (fingers, branches, lobes) arising from the loop alone, with a character set by the chemistry (width, spacing) and the same in kind
across seeds; or blobs, which would say this loop isn't enough.

## What might happen

As above: branched, coral-like forms from the loop, finer with γ 2, blobbier with fast growth.
