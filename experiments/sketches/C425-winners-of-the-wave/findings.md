# C425 · Winners of the wave: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md` (the owner's idea). One-kind engine tissue, 3,000 cells; a pacemaker at the centre fires every 40 steps (about 62 waves); cells that fire in the same wave compete (each holds back lower-level cells within 0.105, about 3 cells); winners switch type, pull or push. Seeds 1 and 2.

## Readings

| arm | seed | switched | spacing to nearest switched (mean, spread) | row alignment (random ≈ 0.33) | clumping |
|---|---|---|---|---|---|
| switch, quick | 1 | **130** | 0.116, **0.17** | 0.352 | 0.157 |
| switch, quick | 2 | **137** | 0.114, **0.15** | 0.336 | 0.143 |
| switch, slow | 1 | 106 | 0.121, 0.21 | 0.276 | 0.157 |
| switch, slow | 2 | 103 | 0.120, 0.21 | 0.330 | 0.143 |
| switch, no wave | 1 | 106 | 0.121, 0.21 | 0.276 | 0.157 |
| switch, no wave | 2 | 103 | 0.120, 0.21 | 0.330 | 0.143 |
| pull, quick | 1, 2 | | | | 0.214, 0.218 |
| pull, no wave | 1, 2 | | | | 0.203, 0.197 |
| push, quick | 1, 2 | | | | 0.225, 0.218 |

(Switching is a label only, so all switch arms have the same moving tissue; only the competition differs.)

## Against the predictions
- **Rows (switch, quick: alignment at least 0.5): not met.** 0.35 and 0.34, no different from random. No dotted rings or rows by eye either.
- **Switch, no wave near 0.33: met** (0.28, 0.33). **Switch, slow: identical to no wave** in every number, a design flaw (see disclosures): a wave crosses 3 cells in about 3 steps, so a window of 10 steps already includes every neighbour within reach.
- **Pull, quick: clumping at least 1.5 times no wave: not met** (about 1.07 times). But by eye the forms differ clearly (below).
- **Push, quick: holes or a mesh: not met.** The opposite: the smoothest, most solid tissue of all.

## What the wave did change
1. **Switching: the wave packs winners tighter and more evenly.** With the wave, about 25% more cells switched (130, 137 against 106, 103) and their spacing was more regular (spread 0.15 to 0.17 against 0.21). Competing in wave order, each new winner settles in just beyond the reach of earlier winners, closer to a regular lattice, the way filling a box row by row packs better than dropping things at random. Same rule, same cells, same tissue; only the timing given by the wave differs.
2. **Pull: the centre clears and the tissue becomes a ring of lobes.** In both seeds, the tissue round the pacemaker emptied out, leaving a hole at the centre ringed by loops and lobes, while waves kept coming (`strip-pull-quick-s1.png`, video). Without the wave, pulling gave blobby tissue with scattered holes and no central hole.
3. **Push: a smooth solid disc.** Winners pushing their neighbours away in each wave closed up the holes the tissue started with, rather than opening new ones (`sheet-b.png`, `sheet-s2.png`).

## What this says
- The wave's timing changes the outcome of the same local competition: **ordered competition packs more evenly** (switch), and a **moving front of winners reshapes the tissue round the source** (pull). Plain inhibition with all cells at once gives looser, less even spacing.
- **No rows.** With fixed levels and winners that hold back later winners, every wave fills gaps among earlier winners rather than laying a new row; rows would need the front to lay winners down **only** at the front (for example, a cell only able to switch while a wave is passing for the first time, or fresh tissue appearing behind the front as with growth).
- Why pulling clears the centre is not settled (see corollaries).
