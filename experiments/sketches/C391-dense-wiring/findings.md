# C391 · Dense wiring: findings

Dense connectomes (about 22 local links per cell, built by `build.js`), threshold 4. Part 1 as designed; Part 2 (disclosed): much weaker brake and inhibition, after Part 1's settings all killed the wave. Seconds in all. **Not a success; no video** (the owner asked for one only on success).

## Readings

| Tissue · mode | Ever fired | Steps to 90% | Far red units reached | Firing in last 50 steps |
|---|---|---|---|---|
| 1 · none | 91% | 21 | 6 of 6 | 0 |
| 2 · none | 99% | 22 | 6 of 6 | 0 |
| 1 and 2 · brake β 20, 40, 80 (Part 1) | 4 to 7% | 2 to 4 | 0 | 0 |
| 1 and 2 · wide H 1, 2, g 1 (Part 1) | 4 to 6% | 1 to 4 | 0 | 0 |
| 1 and 2 · brake β 1, 2, 5, 10 (Part 2) | 5 to 7% | 3 to 4 | 0 | 0 |
| 1 and 2 · wide H 1, g 0.1, 0.25, 0.5 (Part 2) | 6 to 7% | 4 | 0 | 0 |

## Predictions

- **None: at least 80% fire: yes** (91%, 99%). And something new: **the wave ends by itself** (nothing firing in the last 50 steps). At threshold 4 the delayed fibre pulses (most bundles carry fewer than four fibres) cannot re-ignite recovered tissue, so there is no reverberation.
- **Share fired falls in steps across the settings (graded): no.** Every brake and every inhibition, down to a brake of β 1 and inhibition of 0.1, stops the wave at the starting unit (4 to 7%).
- **At least one setting contained in both tissues: no.**

## Why
- **The threshold cliff moved, it did not go away.** A cell's input is a whole number of firing neighbours. At threshold 4 the wave just keeps going (a cell ahead of the front gets about four); anything that raises the bar even slightly (4.02, or 4 minus 0.1 of inhibition) means it needs five, and the wave stops at once. Denser wiring made the flood self-ending, but the tissue still sits on a knife edge between spreading and dying.
- What smooths this in real neurons is **noise**: firing is probabilistic, so a cell with four inputs fires often, with three sometimes, with five almost always. A small change in the threshold then changes how often cells fire, not whether the wave survives.
