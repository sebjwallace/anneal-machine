# C459 · Dense top, sparse bottom: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`. C458's plain strip with the expanding (blue) bottom spaced out (1.5x, 2x) under a dense contracting (orange) top. 12,000 steps, one run each (deterministic). Video `video-dense-top-sparse-bottom.mp4`; `still-start.png`, `still-end.png`; bend along the strip from `analyse-bend.py` (`out-bend.txt`).

## Readings

| arm | cells (orange + blue) | total turn | orange length, start → end | blue length, start → end | turning between the 11 stretches of the strip (degrees) | by eye |
|---|---|---|---|---|---|---|
| equal (reference) | 132 + 132 | -391 | 1.48 → 1.15 | 1.48 → 2.22 | -82 -78 -44 1 14 -1 -36 -79 -88 | two scrolls round orange knots, a straight middle (as C458) |
| bottom 1.5x | 132 + 87 | **-409** | 1.48 → **0.67** | 1.47 → 1.80 | -54 -71 -56 -16 12 -35 -52 -61 -77 | two **bigger, tighter scrolls** with bigger orange knots, nearly touching; the middle short |
| bottom 2x | 132 + 66 | -137 | 1.48 → 1.26 | 1.48 → 1.71 | **-19 -16 -14 -13 -12 -13 -14 -16 -18** | a **smooth, even arc**, a U; the orange layer stays an intact band three cells deep; **no knots, no hooks** |

The reference matches C458's (-391 against -392; the small difference is in how columns are assigned for the measure, not the run). The 1.5x strip had stopped; the 2x arc was still bending slowly (about 1 degree per 250 steps).

## Against the expectations
- **Less curl, because the bottom pushes less: met at 2x, not at 1.5x.** At 1.5x the curl went slightly up (-409 against -391) and the orange layer shortened far more (to 0.67 against 1.15). At 2x the curl dropped to -137.
- **The bottom ends shorter than the reference's: met** (1.80 and 1.71 against 2.22).
- **At 2x, the bottom pulled into folds or gathered under orange knots: not met.** There were no knots at all.

## What this says
1. **A sparse expanding layer gives a clean, even bend.** At 2x, the strip bends as a smooth arc with nearly the same curvature all along (-12 to -19 degrees between stretches), the first even curvature in the strip work. Every earlier strip put its bend into hooks or scrolls at the ends.
2. **Knots come from the contracting layer being stretched.** In the equal and 1.5x strips the expanding layer stretches the orange layer until it thins to a thread in the middle, and the orange cells collect into knots at the ends, round which the ends roll. At 2x the bottom is too weak to stretch the orange band; it stays three cells deep, shortens evenly, and bends the strip evenly. (A reading of the pictures and lengths; not tested directly.)
3. **There is a sweet spot for rolling.** At 1.5x the bottom is soft enough to let orange gather hard (shortening by more than half) but still pushes, and the scrolls are the tightest yet. At 2x the push is too weak and orange can't knot. So the balance between the layers chooses between scrolls at the ends and an even arc.
4. **Read with C458**: thinning the contracting layer weakens the curl; thinning the expanding layer can strengthen it (1.5x) or turn it into an even arc (2x). The two layers do not play symmetric roles.
