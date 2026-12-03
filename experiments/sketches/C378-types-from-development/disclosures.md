# C378 · Disclosures

## Crutches carried in
C377's wiring (fixed tissue snapshots, straight-line signals for guidance, tip rules, contact with any unit). **Added**: a position signal on the cell graph from the left 10% of the tissue (spread 0.5, loss 0.002, 3,000 rounds), thresholds at e^−1.5, e^−1 and e^−2 by hand; lateral inhibition between units (C364's rule, neighbours within 1.5 times the mean nearest-unit distance, 2,000 rounds).

## Places the code could be wrong
- `run.js` is C377's edited by text substitution (syntax checked). A "band order" value is computed but its definition is muddled; it is not used in the findings (the band layout is judged by eye).
- A unit's level is the mean over its core cells, matched to clusters by index; checked in passing (levels fall with distance from the source by eye in the pictures), not by a separate test.
- Chance is the share of the sought type among each source's three nearest units; with a rare type it is low.
