# C465 · Own rhythms: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`. C464's two classes (forces x the pair's mean charge), with kicks going only to touching cells of the firing cell's own class. Disc of 300, 8,000 steps, two seeds. Video `video-own-rhythms.mp4` (seed 1), `still-end.png`; `still-rhythms.png` (each class's mean charge over 1,500 steps).

## Readings (seed 1, seed 2)

| arm | classes' charge in step (correlation from step 2,000; 1 = together) | firings per 500 steps, A and B (end) | cells firing on their own per 500 steps, A and B | sorted at end (0.5 = mixed) | A's distance from centre over B's | body size |
|---|---|---|---|---|---|---|
| charged (C464) | **1.0, 1.0** | 450 and 450 | 3 to 6 in all | 0.72, 0.71 | 1.00 | 0.233, 0.231 |
| own | **0.12, 0.34** | 432 and 403; 345 and 363 | **about 20 to 25 per class** | 0.75, 0.71 | 1.02 | 0.231 |
| own, A faster | **0.15, 0.06** | 817 and 292; 747 and 307 | about 40 to 67 (A) and 13 to 31 (B) | 0.72, 0.72 | 1.02, 1.03 | 0.230, 0.232 |

`still-rhythms.png` shows the difference: with kicks to every class, the two classes' charges rise and fall as one sawtooth; with kicks only to their own class, each class has its own, rougher rhythm, drifting in and out of step; when A charges twice as fast, A beats roughly twice as often as B.

## Against the expectations
- **charged: the classes move together: met** (correlation 1.0).
- **own: each class keeps its own rhythm, out of step: met** (correlation 0.12 and 0.34). The waves are patchy: about 20 to 25 cells per class start pulses on their own in each 500 steps (against 3 to 6 with shared waves), because a class's wave can only travel through touching cells of the same class and dies where that class is thin.
- **own: faster sorting and larger patches: not met.** Sorting ended at 0.75 and 0.71, the same as with shared waves (0.72, 0.71), still below the constant genome (0.79 in C464).
- **own, A faster: A beats twice as fast, out of step: met** (A fires 2.4 to 2.8 times as often; correlation near 0). **B grips longer on average and takes the core: not met.** B's mean charge is higher at most moments, but A's distance from the centre over B's is only 1.02 to 1.03, barely different from 1.

## What this says
1. **Kicking only your own class gives each class its own rhythm.** The classes fall out of step, and each class's waves break into many small local pulses, because a class's wave needs a path of same-class cells to travel.
2. **The body still barely responds.** Even with one class gripping while the other relaxes, the classes sort no faster and neither takes the inside. In a packed, jammed body the brief differences in grip don't move cells far before they swap back.
3. **Across C463 to C465:** charge makes rhythms that the shape sets (C463), and those rhythms can be made to differ by class (C465), but a quickly pulsing grip mostly averages out in the body. The one strong shaping effect was in C463, where firing itself added a large pull or push. Charge scaling the genome's own strengths is too gentle a lever at these rates.
