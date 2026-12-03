# C398 · Segments bud off: findings

C397's strand (roles on, coupling 0.05), 6,000 steps after growth. Part 1: core–border adhesion 0 against 0.05 (`part1/`). Part 2: core–border repulsion −0.1 and −0.3 (`out-all.txt`). Pictures: `part1/sheet-part1.png` (period 600 cut, period 600 weak, period 300 cut), `sheet.png` (period 600 at −0.3 and −0.1, period 300 at −0.3 and −0.1). Video (not committed): `video-T600-c-0.3-s1.mp4`.

## Readings

| Core–border | Period | Pieces (≥ 5 cells) | Isolated cores |
|---|---|---|---|
| 0.05 (C397) | 300 | 1, 2 | 0 of 15, 0 of 15 |
| 0 (cut) | 300 | 1, 2 | 0 of 15, 0 of 16 |
| 0.05 | 600 | 3, 3 | 1 of 8, 1 of 8 (the first) |
| 0 (cut) | 600 | 3, 3 | 1 of 8, 1 of 8 (the first) |
| **−0.1 (push)** | 300 | 32, 28 | **16 of 16, 15 of 15** |
| **−0.3 (push)** | 300 | 28, 26 | **16 of 16, 15 of 15** |
| **−0.1 (push)** | 600 | 16, 16 | **8 of 8, 8 of 8** |
| **−0.3 (push)** | 600 | 17, 17 | **8 of 8, 9 of 9** |

Segment spacing is kept through the break-up (wavelength 6.1 to 6.5 and 12.0 to 12.4).

## Predictions
Part 1:
- At least half the cores isolated with adhesion cut: **no** (1 of 8: only the first, as with 0.05).
- Cut separates more than weak: **no** (identical).
- Period 300 separates less than 600: **yes, trivially** (0 against 1 of 8).
- Budding from the free end: **yes** (the only isolated core is the first).

Part 2 (fix: boundary repulsion, as Eph–ephrin in embryos):
- At −0.3, period 600, at least half the cores isolated: **yes** (all).
- More at −0.3 than −0.1: **no**: both separate everything.
- Less at period 300 than 600: **no**: everything separates at both.

## By eye
- Part 1: the strand stays whole except the first core ball and first border block, whatever the adhesion.
- Part 2: the strand comes apart into a row of separate pieces in order: core balls (orange) alternating with border blocks (blue). In the video, each segment pushes away from its neighbour soon after freezing, so the row forms behind the front as the strand grows. Cores round into balls; border blocks stay squarer (weaker self-adhesion). At −0.3 the pieces drift further apart and some border blocks tilt.
- The borders separate as units of their own: they do not wrap their cores.
