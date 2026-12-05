# C434 · Grip: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Bond medium (B-125), after C433. Lightweight: 300 cells, standalone code.

## Question
C433: a bond that pulls until cells touch does nothing at contact, so in a packed body the table's strengths can't sort. Give every pull bond a **grip**: at contact it still pulls with a fraction `grip` of its strength (rising to its full strength as the gap opens), with personal space stopping overlap. Stronger bonds should then pack tighter and win. Does the core-and-shell table now sort, and does partner swapping (C433) then help?

## Design
- C433's medium and table (orange–orange 0.4, orange–blue 0.2, blue–blue 0.05; 6 near and 4 distant pull bonds per cell). Pull force: strength × (grip + (1 − grip) × tanh(gap beyond touching / 0.05)).
- **Arms** (seeds 1, 2, 3): **no grip, no swap** (C433's none), **grip 0.2, no swap**, **grip 0.2, slow swap** (1/200), **grip 0.2, fast swap** (1/20).
- Organise 2,000 steps; squeeze 800; release 1,500 (as C432, C433).

## Readings
Shell over core every 250 steps; swaps; aspect and kept after the squeeze.

## Predictions
- **grip, no swap**: shell over core at least 1.3 by step 2,000.
- **grip with swapping**: higher than grip without (slow at least 1.35, fast at least 1.4).
- **no grip**: about 1.05 (as C433). Every arm still springs back after the squeeze (kept at most 0.3).
