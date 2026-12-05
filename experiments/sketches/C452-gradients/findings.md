# C452 · Gradients: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`. The curling strip (6 rows × 66 columns; orange contracting over blue expanding; all fibers nearest unless stated), with one property changing gradually from the left end to the right end. One run each, 4,000 steps.

## Readings: turn in each stretch of 6 columns, left to right (degrees); total turn

| strip | curvature profile (left → right) | total |
|---|---|---|
| uniform | −48 −7 4 2 0 6 3 −8 −48 | −96° |
| push gradient (none → ×8) | −5 0 −1 −2 5 0 1 0 **−34** | −36° |
| stiffness gradient (10 → 60) | −42 −6 3 1 3 5 0 −11 −36 | −83° |
| grain gradient (along → across) | −7 −12 −13 −11 **38 7 −64 70 −43** | −36° |
| length gradient (1.0 → 1.3) | −50 −9 6 5 −4 2 8 −5 −49 | −95° |

## Against the expectations
- **push gradient: a spiral (curvature rising steadily towards the strong end): not met.** The curvature does not rise along the strip: the weak half stays flat and only the strong end curls into a single hook. But the strip **tapers**: the blue layer is thin at the left (no push) and thickens steadily to the right, a horn- or tail-like shape.
- **stiffness gradient: more curl at the soft end: met, slightly** (−42° at the soft end against −36° at the stiff end; both ends still hooks).
- **grain gradient: straight where the grain runs along, folding where it runs across: met.** The left part bends gently as one long, even arc (−7 to −13 per stretch), and the right part breaks into **folds** (38, −64, 70, −43): a smooth curve turning into a meander along one strip.
- **length gradient: little effect: met** (the same as uniform).

## What it looks like (`video-gradients.mp4`, `still-end.png`; blue shaded darker where the gradient is low)
- Push gradient: a tapering strip, thin and straight at one end, thick and hooked at the other.
- Grain gradient: a long, smooth arc that turns into tight waves towards one end, like a frond or a tail.

## What this says
1. **A gradient along a tissue gives shapes that change along their length**: tapering (push), and a smooth curve passing into folds (grain). These are new: until now every strip was the same along its length except at its ends.
2. **A steady rise in curl along the strip (a spiral) did not happen with the push gradient**: as in C439, curl gathers at free ends; the weak end, with little push, simply stays straight. A spiral may need the curvature itself (not the push) to rise along the strip, or a gradient on a strip that already curls everywhere (the grain gradient's arc is the closest: a curve whose bend changes along its length).
3. Gradients are cheap to express (one value at each end) and combine with every property of the fiber layer: a natural way for a genome to make shapes that vary along an axis.
