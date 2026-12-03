# C399 · Whole modules: findings

C398's strand with a segment identity (odd or even) frozen with the clock; push only between segments; core–border 0.3 inside a segment. 6,000 steps after growth. Part 1: push −0.3 (`part1/`). Part 2: push −0.1 (`out-all.txt`). Pictures: `part1/sheet.png` (period 300 count; period 600 count s1, s2; period 600 clock2 s2), `sheet.png` (same layout, Part 2: period 300 count s2; period 600 count s1, s2; period 600 clock2 s1). Video (not committed): `video-T300-count-push-0.3-s1.mp4` (Part 1).

## Readings

| Push | Identity | Period | Cores in whole modules (seeds 1, 2) | Wrap offset (0 round, ~1 side by side) |
|---|---|---|---|---|
| −0.3 | count | 300 | 100%, 93% | 0.11, 0.09 |
| −0.3 | clock2 | 300 | 100%, 93% | 0.09, 0.10 |
| −0.3 | count | 600 | 67%, 50% | 0.10, 0.12 |
| −0.3 | clock2 | 600 | 78%, 85% | 0.18, 0.14 |
| −0.1 | count | 300 | 93%, 100% | 0.32, 0.12 |
| −0.1 | clock2 | 300 | 93%, 100% | 0.08, 0.09 |
| −0.1 | count | 600 | 88%, 75% | 0.21, 0.93 |
| −0.1 | clock2 | 600 | 100%, 64% | 0.45, 0.10 |

## Predictions
Part 1 (push −0.3):
- count, ≥ 80% whole at both periods: **period 300 yes, period 600 no** (50 to 67%). In the period 600 segments that failed, the border left its core: by cycle count, segments 1, 2, 5, 6 of seed 2 had core and border about 5 cells apart; 3, 4, 7, 8 were wrapped.
- Wrapping offset < 0.5 at period 600: **yes** (0.10 to 0.18); weaker at 300: **no**, as good (0.09 to 0.11).
- clock2 fewer than count but ≥ 50%: **≥ 50% yes; fewer than count no** (at period 600 clock2 did better: 78 to 85%); clock2 at period 600 made more core patches than ticks (9 and 13 against 5.4) where its flip missed the wrap.

Part 2 (push −0.1, the one fix):
- count ≥ 80% at both periods: **period 300 yes (93, 100%); period 600 one of two** (88%, 75%). clock2 ≥ 50%: **yes** (64 to 100%).
- **By eye, the weaker push trades one failure for another**: borders now stay with their cores, but at period 600 most whole modules have not rounded by the end: core and border sit side by side as a rectangular block (wrap offset up to 0.93). At period 300 they round as in Part 1.

## By eye
- Part 1, period 300: a row of round modules, each a core inside its own border, in order along the strand. Cores are often broken into a few clumps inside the border rather than one ball. Some segments near the tail have not finished separating.
- Period 600 (both parts): modules are bigger and slower; at −0.3 half the borders leave, at −0.1 most stay as blocks within the time.
