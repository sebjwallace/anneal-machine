# C228 · Only just supported: findings

Run: `node run.js` (seconds). Deterministic (mulberry32). Design and expectations in hypothesis.md, written before any
code was run. Date: 2026-11-30. An exploration, as agreed with the owner. Nothing was changed after the run.

**Accepted crutches:** random items; strengths, thresholds and noise set by hand; the page held by the code.

## Results (100 runs × 200 sweeps; X's own cell, after the first 20 sweeps)

| X's places held (margin above threshold) | completion blocked: cell on · drop-outs per 100 sweeps, at T 0.05 / 0.1 / 0.2 / 0.3 | completion free: same |
|---|---|---|
| 3 (0.5) | 100%·0 / 99%·0.6 / **92%·7.1** / **84%·13.2** | 100%·0 / 100%·0 / 100%·0.1 / 100%·0.3 |
| 4 (1.5) | 100%·0 / 100%·0 / 100%·0.1 / 99%·0.6 | all 100%, ~0 |
| 5 (2.5) | all 100%, 0 | all 100%, 0 |
| 6 (3.5) | all 100%, 0 | all 100%, 0 |

## What it showed

**Being only just supported is noise against the margin, nothing more.** An assembly one member above its threshold
drops out under noise (13 times per 100 sweeps at the highest temperature); one member more and it almost never does.
The curve is steep, and it is the plain consequence of a threshold plus noise.

**Completion moves an assembly away from the edge; strain keeps it there.** With the other places free, X completes to
all six members, and even starting from three it almost never drops out. Only when completion is blocked (the other
places hold different symbols: strain) does it stay at the edge. **Fragile assemblies are strained assemblies.**

**A drop-out matters only when something can take its place.** Here, with the page held, a dropped X comes straight back
(its three letters are still on). In C218's tie and C225's mixtures, the drop-out let a rival take X's places, so it was
permanent. Fragility turns into change only where there is competition for the places.

## For the taxonomy

Not an element, as expected: a property of thresholds and noise. What it adds: **noise removes strained assemblies first**,
because strain is what keeps an assembly near its threshold. That is how noise resolved mixtures (C225) and why the tie's
loser rested (C218): a selection by fit, made by noise acting on margins.

## Against the expectations

All right: off often at margin 0.5, rarely above, except at low temperature, where even 0.5 held; completion rescues it;
not an element.
