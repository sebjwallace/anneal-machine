# C376 · First wiring: findings

Four runs (two C375 tissues, signal reach 3 and 8 spacings), 3 tips per unit, a few seconds each. Tissue 1 has 19 units, tissue 2 has 26.

## Readings

| Tissue · reach | Connected | Target rank 1 / 2 / 3 / 4+ | Ranks 1 to 3 | Median tortuosity | Pairs (both ways) | Crossings / nearby thread pairs |
|---|---|---|---|---|---|---|
| 1 · 3 sp | 100% | 15 / 18 / 14 / 10 | 82% | 1.10 | 36 (10) | 49 / 227 (22%) |
| 1 · 8 sp | 100% | 7 / 8 / 16 / 26 | 54% | 1.06 | 39 (5) | 152 / 415 (37%) |
| 2 · 3 sp | 100% | 28 / 11 / 14 / 25 | 68% | 1.04 | 55 (11) | 63 / 314 (20%) |
| 2 · 8 sp | 100% | 13 / 8 / 9 / 48 | 38% | 1.07 | 52 (4) | 239 / 709 (34%) |

Added after looking at the pictures (`hubs.py`, `out-hubs.txt`): arrivals per unit.

| Tissue · reach | Top in-degrees | Arrivals at the top two units | Units receiving none |
|---|---|---|---|
| 1 · 3 sp | 8, 7, 7 | 26% | 4 of 19 |
| 1 · 8 sp | 15, 13, 12 | 49% | 12 of 19 |
| 2 · 3 sp | 7, 6, 6 | 17% | 8 of 26 |
| 2 · 8 sp | 35, 13, 9 | 62% | 13 of 26 |

## Predictions

- **At least 70% of tips connect: yes** (all of them, at both reaches).
- **At least 80% of connections to ranks 1 to 3 at both reaches: no.** Only tissue 1 at short reach (82%); 68% in tissue 2 at short reach; 38 to 54% at long reach.
- **Long reach straighter: mixed** (tissue 1 yes, tissue 2 no); every path is nearly straight (median 1.04 to 1.10).
- **Short reach leaves more tips wandering: no** (every tip connected).
- **Crossings under 10%: no** (20 to 37%).

## What the pictures show

- **Short reach makes a local mesh**: threads go to near units, spread across all of them, and many pairs connect both ways, drawn as lens shapes (two slightly curved threads, one each way).
- **Long reach makes hubs**: the summed signal from many units peaks near the body's centre, so tips from all round run past their neighbours to one or two central units (in tissue 2 one unit receives 35 of 78 threads). Half the units receive nothing. The wiring becomes a star, with dense crossing in the middle.
- So the one number "how far the signal reaches" switches the wiring between a **local mesh** and a **hub-and-spoke** pattern. Neither is specific: no unit can choose a partner.
