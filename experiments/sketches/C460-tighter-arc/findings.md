# C460 · A tighter arc: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`. C459's 2x strip with the orange (top) fibers set to want 90%, 80%, 70% or 60% of the length they formed at. 12,000 steps, one run each (deterministic). Video `video-tighter-arc.mp4`; `still-end.png`; `still-90-stages.png` (the 90% strip at six moments).

## Readings

Total turn over time (degrees):

| top fibers want | step 1,000 | 2,500 | 4,000 | 5,000 | 8,000 | 12,000 | orange length at end (start 1.48) | at the end |
|---|---|---|---|---|---|---|---|---|
| 100% (C459) | -54 | -78 | -91 | -98 | -117 | -137 | 1.26 | an even arc |
| 90% | -57 | -88 | -134 | -164 | -220 | -331 | 0.26 | one ball |
| 80% | -62 | -145 | -227 | -265 | -348 | -325 | 0.26 | one ball |
| 70% | -73 | -193 | -263 | -294 | -321 | -321 | 0.26 | one ball |
| 60% | -80 | -217 | -284 | -319 | -329 | -329 | 0.28 | one ball |

Bend along the strip at the end (`analyse-bend.py`, `out-bend.txt`): the reference is even (-12 to -19 between stretches); every shortened arm is uneven (-15 to -57), since it is no longer a strip.

**What happens** (`still-90-stages.png`): for the first thousand or so steps every shortened strip bends as an even arc, a little tighter than the reference (-57 to -80 against -54 at step 1,000). Then a **knot starts at one free end**: the orange band begins to gather into a ball there, and the ball **reels in the rest of the band** like a tape measure winding up, travelling along the strip. For a while the shape is a ball at one end with a curved tail, the curve tightest near the ball. In the end the whole orange layer is one ball, with the blue layer wrapped round it like petals round a flower's centre. The shorter the fibers want to be, the sooner the knot starts and the faster it reels in (at 60% the ball is complete by about step 6,000; at 90% only at the very end).

## Against the expectations
- **The arc tightens step by step towards a circle: not met.** Not one arm made a tighter even arc that held. Even a 10% shortening tipped the strip into a different outcome.
- **It stays even while the orange layer is a band: met only early.** For about the first thousand steps.
- **At 60% the band may bead into knots: met, and much earlier than expected.** Every shortened arm, even 90%, ended as one knot, not several.

## What this says
1. **An even arc is not stable once the contracting band pulls harder.** The reference sits just below a tipping point: asking the top's fibers to be even 10% shorter tips it over. The band then gathers into a knot instead of shortening evenly.
2. **The knot starts at a free end and travels.** It nucleates where the band ends (as hooks and scrolls did in earlier strips), then reels in the band behind it. While it travels, the strip has a tight curl near the knot and a gentle curve behind it, which is a curve whose tightness changes along its length.
3. **The arc's limit was not only the fibers' resistance.** Relaxing it didn't give a tighter arc; it gave a different shape. The band's evenness, which made the arc, depended on the band not being able to gather. What kept the arc gentle is also what kept it even.
