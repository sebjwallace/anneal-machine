# C350 · Polar alignment: findings

Run: five arms in parallel, `OWN=… CROSS=… OWNL=… CROSSL=… TAG=… node run.js` (about 3 minutes; deterministic; states to `/tmp/c350-pos`), then `python3 render.py`. Design in hypothesis.md, written before the
run code. Date: 2026-12-03. Backlog B-87. **Where it sits: exploratory.** Large pictures chosen after the sheet.

## In short

**The owner's rule gives bodies with a direction.** With two-lobed alignment (C348), each petal lined up along one line, but its particles pointed either way, exactly half and half (direction order 0.00 in
every seed). With the owner's polar rule (full effect when two particles face the same way, half at 90°, none when opposite), every petal points one way (direction order 1.00 in every seed). Applied between
kinds as well, each whole body points one way, like a magnetised grain, with different bodies pointing in different directions (cross direction 1.00; `large-polar-both-s2.png`). With the reverse between kinds
(opposites attract), neighbouring petals point opposite ways, the frustrated four-kind ring settling at −0.31 to −0.37 (`large-polar-own-cross-opposite-s2.png`). As predicted from C348, the shapes stayed rosettes:
polarity, like alignment, writes texture, now with a direction, not a new plan.

## Numbers (seeds 1 · 2 · 3 · 4)

| arm | line order | direction order | cross direction | bodies | settled |
|---|---|---|---|---|---|
| control | ≈ 0 | ≈ 0 | ≈ 0 | 5 · 3 · 4 · 4 | 4 of 4 |
| two-lobed parallel, both | 1.00 | −0.00 · −0.01 · −0.01 · −0.00 | ≈ 0 | 4 · 4 · 4 · 4 | 4 of 4 |
| polar own | 1.00 | 1.00 | −0.05 · 0.03 · 0.23 · −0.01 | 4 · 3 · 3 · 4 | 4 of 4 |
| polar both | 1.00 | 1.00 | 1.00 (all) | 5 · 5 · 5 · 4 | 4 of 4 |
| polar own, cross opposite | 1.00 | 1.00 | −0.32 · −0.37 · −0.31 · −0.34 | 4 · 2 · 3 · 4 | 1 of 4 |

Energy fell from step 300 to the end in all 20 runs. Full: `out-*.txt`.

## Against the predictions

- **Bodies within ±1 of the control in 3 of 4 seeds per arm**: held in every arm.
- **Two-lobed: line order at least 0.9, direction order under 0.5; polar: direction order at least 0.8**: held (1.00 and 0.00; 1.00).
- **Polar both: cross direction at least 0.8; cross opposite: at most −0.3**: held (1.00; −0.31 to −0.37).
- **Energy falls; at least 3 of 4 settle per arm**: energy held; settling failed for cross opposite (1 of 4: the frustrated ring keeps adjusting).

## What it means

Polarity adds what two-lobed angles cannot: a direction a body points in. On its own, in a world where nothing moves by itself, that direction is a property, not yet a behaviour. Where it should matter is
in combination: with polar facing (a particle senses ahead), or with motion (a particle drifts the way it points), a body that points one way could move, steer or grow in that direction.
