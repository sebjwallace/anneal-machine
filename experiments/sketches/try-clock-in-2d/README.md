# Try · Clock growth in 2D (not an experiment)

The owner asked to see C399's module pipeline in the usual 2D view. The tissue grows outward from a small disc: the growth zone is a ring of tail cells whose radius grows at 0.02 per step (3 to 36), each leaving daughters behind, inward. Front, clock, roles, identity by tick count and C399 Part 1's adhesion (push −0.3 between segments) as in C399. Period 300, 4,000 steps after growth.

What it looks like: segments form as concentric rings behind the growing edge; each ring then beads up into round modules (core inside its border), leaving a field of about 70 modules, loosely in rings. The tail ring's clocks are not in step all the way round (each couples only to its ring neighbours), so the unfrozen zone shows sectors of different phase and rings can come out partly spiral.

- `run.js <T> [extra]`: `out/` (frames not committed); `video.py <T> [--still]`: `still-T300.png`, `video-T300.mp4` (not committed)
