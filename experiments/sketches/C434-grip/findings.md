# C434 · Grip: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md`. C433's bond medium, with pull bonds that keep 20% of their strength at contact (grip), with and without partner swapping. Seeds 1, 2, 3; a few seconds each.

## Readings: shell over core before the squeeze (random ≈ 1.0); kept after the squeeze

| arm | seed 1 | seed 2 | seed 3 | kept |
|---|---|---|---|---|
| no grip | 1.067 | 1.134 | 1.143 | 0.07 to 0.10 |
| grip 0.2 | 1.063 | 1.127 | 1.137 | 0.03 to 0.07 |
| grip, slow swap | 1.094 | 1.153 | 1.198 | 0.05 to 0.07 |
| grip, fast swap | 1.101 | 1.145 | 1.162 | 0.06 to 0.10 |

## Against the predictions
- **grip, no swap at least 1.3: not met.** Grip made no difference at all (1.06 to 1.14, the same as no grip seed by seed).
- **grip with swapping higher (slow at least 1.35, fast at least 1.4): not met**, though swapping added a little (up to 1.20 in seed 3).
- **no grip about 1.05**: roughly (1.07 to 1.14; this set of starts sorts slightly better than C433's). **All spring back: met.**
- By eye (`still-organised.png`, `video-grip-s3.mp4`): the same speckled mix in every arm, with a slightly bluer rim.

## Why grip didn't help either (my reading)
- **Nothing shakes the cells.** Sorting by stickiness needs cells to try out positions: real cells crawl and jiggle. In this medium there is no random motion at all; once the body has packed (in a few hundred steps, as the tracks show), every cell is wedged in by its neighbours' personal space and nothing moves again. The grip makes some arrangements better than others, but the cells can't get to them.
- **The distant bonds lock in the start.** Each cell keeps 4 distant bonds to random cells, of both types, pulling them towards it throughout; they hold the starting mix together.
- The sandbox's clean sort worked because pushing between types reaches out (to 0.4) and acts before the body packs.
