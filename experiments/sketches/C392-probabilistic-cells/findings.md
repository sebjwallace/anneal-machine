# C392 · Probabilistic cells: findings

48 runs (two dense connectomes from C391; 8 arms; 3 repeats with different chance draws), seconds in all. Means over repeats (individual shares fired in brackets).

## Readings

| Tissue · arm | Ever fired | Far red units reached (of 6) | Contained |
|---|---|---|---|
| 1 · none | 35% (8, 52, 46%) | 4.3 | 2 of 3 |
| 1 · brake β 5 | 18% (18, 7, 30%) | 2.7 | 2 of 3 |
| 1 · brake β 10 | 10% | 0.7 | 2 of 3 |
| 1 · brake β 20 | 8% | 0.7 | 1 of 3 |
| 1 · brake β 40 | 5% | 0.3 | 1 of 3 |
| 1 · wide g 0.5 / 1 / 2 | 5 to 6% | 0 | 0 of 3 |
| 2 · none | 29% (26, 19, 41%) | 3.3 | 3 of 3 |
| 2 · brake β 5 | 28% | 2.7 | 2 of 3 |
| 2 · brake β 10 | 16% | 2.0 | 2 of 3 |
| 2 · brake β 20 | 12% | 1.3 | 2 of 3 |
| 2 · brake β 40 | 8% | 0 | 0 of 3 |
| 2 · wide g 0.5 / 1 / 2 | 5 to 7% | 0 | 0 of 3 |

No run in any arm kept firing in the last 50 steps.

## Predictions

- **None: at least 60% fire: no** (29 to 35% on average). With chance in every cell, the wave thins as it goes and fizzles out partway: it contains itself.
- **Graded across the brake: yes.** The share fired falls step by step with β: 18, 10, 8, 5% in tissue 1 and 28, 16, 12, 8% in tissue 2. Three distinct values between 10% and 90% in tissue 2; two in tissue 1 (the third is 8%).
- **A setting contained in most repeats of both tissues, reaching at least half the far units on average: yes, with no brake** (2 of 3 and 3 of 3; 4.3 and 3.3 of 6 far units). The mildest brake (β 5) is contained in 2 of 3 in both, reaching 2.7 of 6.
- Wide inhibition (one hop) stops the pulse at its start at every strength tried: with 20% of cells inhibiting all their roughly 22 neighbours, too many cells are held down.

## By eye (videos)
- `video-s1-none-r2.mp4`: the pulse spreads from its unit as a ragged, patchy front (cells fire by chance), sends pulses along the fibres, lights up all six far units, and fades out: contained, with no brake.
- `video-s1-brake5-r3.mp4`: with a mild brake, the same kind of pulse covers less ground but still reaches five far units, then the tissue falls quiet.
