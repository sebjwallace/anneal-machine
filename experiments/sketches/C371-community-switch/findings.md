# C371 · A community switch: findings

Four runs per part at w 3 (plain: spots core; swapped: rings core, spots cap; C370's seeds), one to two minutes each. Part 1 is the design as written (threshold 0.8). Part 2 is one disclosed change: threshold 0.6.

## Part 1 (threshold 0.8)

| Run | Integrity | Switched by region (0 / 1 / 2 / 3) | Spread (steps to 90%) | Border switched |
|---|---|---|---|---|
| plain s1 | 0.632 | 0 / 1 / 1 / 0 | — / 12 / 18 / — | 0.283 |
| plain s2 | 0.642 | 0 / 1 / 1 / 0 | — / 12 / 18 / — | 0.271 |
| swapped s1 | 0.765 | 0 / 1 / 1 / 0 | — / 13 / 17 / — | 0.244 |
| swapped s2 | 0.760 | 0 / 1 / 1 / 0 | — / 12 / 17 / — | 0.250 |

The core and the cap switched completely and together (within 12 to 18 steps, starting 80 steps after the last division). **The two middle layers never switched at all**: the named failure. They are thin and interleave with each other, so no cell in them has an own-region share near 0.8. Half the body on texture and half not tore the tissue (integrity 0.63 to 0.77).

Predictions, Part 1: switched at least 0.95: **no** (0.50). Spread under 300 in at least 12 of 16 regions: **no** (8; the other 8 never switched). Integrity at least 0.8 and within 0.05 of the clock: **no**.

## Part 2 (threshold 0.6, disclosed)

| Run | Integrity | Switched by region | Spread | Border switched | Layout (0 / 1 / 2 / 3) |
|---|---|---|---|---|---|
| plain s1 | 0.779 | 0.79 / 1 / 1 / 0.48 | — / 7 / 10 / — | 0.711 | 0.108 / 0.109 / 0.169 / 0.132 |
| plain s2 | 0.764 | 0.85 / 1 / 1 / 0.40 | — / 7 / 10 / — | 0.712 | 0.109 / 0.107 / 0.168 / 0.133 |
| swapped s1 | 0.891 | 1 / 1 / 1 / 0.98 | 60 / 8 / 10 / 118 | 0.992 | 0.127 / 0.055 / 0.207 / 0.121 |
| swapped s2 | 0.873 | 1 / 1 / 1 / 1 | 106 / 8 / 10 / 90 | 1.000 | 0.125 / 0.056 / 0.209 / 0.122 |

- **Swapped (rings core)**: every region switches, each within 8 to 118 steps, and integrity matches the clock (0.891 and 0.873 against C369's 0.89 and 0.89). Same picture as the clock: whole honeycomb core, green and red layers, yellow outer shell. No switch time was set.
- **Plain (spots core)**: the green layer is broken into strands by the spot islands and only 40 to 48% of it switches; integrity 0.76 to 0.78, below the clock's 0.84 to 0.86.

Predictions, Part 2: switched at least 0.95: swapped yes, plain no. Spread under 300 in at least 12 of 16: **yes, exactly 12**. Integrity within 0.05 of the clock: swapped yes, plain no.

## By eye
- The switch happens region by region as a group, as the community effect predicts: the core and cap go first and fastest, the layers follow a little later (Part 2).
- Whether a region can switch depends on its **shape**: thick regions reach the threshold, thin or interleaved ones do not. A spot-island core makes its neighbouring layer thin and broken, so that layer cannot switch.
