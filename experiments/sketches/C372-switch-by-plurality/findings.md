# C372 · Switch by plurality: findings

Four runs at w 3 (plain: spots core; swapped: rings core, spots cap; C371's seeds), about two minutes each. A cell commits when its own region's shared signal exceeds the strongest other region's signal around it. No threshold.

## Readings

| Run | Integrity (clock) | Switched by region (0 / 1 / 2 / 3) | Spread (0 / 1 / 2 / 3) | Border switched |
|---|---|---|---|---|
| plain s1 | 0.811 (0.84) | 0.91 / 1 / 1 / 0.97 | 485 / 0 / 0 / 307 | 0.949 |
| plain s2 | 0.854 (0.86) | 0.94 / 1 / 1 / 0.95 | 89 / 0 / 0 / 394 | 0.950 |
| swapped s1 | 0.881 (0.89) | 0.95 / 1 / 1 / 0.97 | 52 / 0 / 0 / 54 | 0.963 |
| swapped s2 | 0.886 (0.89) | 1.00 / 1 / 1 / 1 | 47 / 0 / 0 / 43 | 0.997 |

Switched overall 0.971 to 0.999.

## Predictions

- **Switched at least 0.95 in all 4, both middle layers in the plain body: yes overall** (0.97 to 1.00); by region the plain middle layers reach 0.91 to 0.97.
- **Spread under 300 in at least 14 of 16 regions: no, 13 of 16.** The plain body's middle layers take 307 to 485 steps in three cases.
- **Integrity within 0.05 of the clock in all 4: yes** (largest gap 0.03).
- **The named failure, the clock in disguise: partly.** The thick core and cap commit on the very first step after the last division (spread 0): every cell in them leads its neighbourhood at once. The thin middle layers do not: they switch over 43 to 485 steps, carried by the boost from committed neighbours and the shared signal.

## By eye

Same pictures as the clock: in the swapped body a whole honeycomb core, the two middle layers, an outer shell; in the plain body, the spot-island mosaic, now with its green strands switched too. A few unswitched cells remain on borders (dimmed on the right).
