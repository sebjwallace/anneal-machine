# C412 · Branching: findings

A new minimal model (no pulses): one cell type with C411's type-blind physics; a nutrient diffusing in from a rim 70 cells away, held at level n₀; cells eat up to 0.05 per step and divide after eating 1, if they have room. Grown from 19 to 1,500 cells; seeds 1 and 2. Part 1 in `part1/`; Part 2 (the fix) in `out-all.txt`. Picture: `sheet.png` (Part 2: n₀ 1, 0.2, 0.05 s1, 0.05 s2; cells coloured by birth time, violet first, yellow last). Video (not committed): `video-n0.2-s1.mp4`.

## Part 1: an artefact
Daughters were placed towards the best of the 8 surrounding grid squares, so growth followed the grid's diagonals: every colony grew into an X (scarce nutrient) or a square (plentiful). Discarded as the grid's shape, not the model's.

## Part 2 readings (daughter towards the nutrient gradient, any angle)

| n₀ | Compactness (s1, s2; ~0.8 to 0.9 for a disc) | Reach (cells) | Steps to 1,500 | By eye |
|---|---|---|---|---|
| 1.0 (plentiful) | 0.56, 0.58 | 23 | 588 | a round colony with a ruffled edge (short bumps) |
| 0.2 | **0.16, 0.15** | 45 to 46 | 2,180; 2,250 | **many thin branching fingers** radiating out, side branches on them |
| 0.05 (scarce) | 0.29, 0.20 | 32, 39 | 16,550; 16,220 | four to six **thick arms** |

## Predictions
- **n₀ 1.0: round and compact (≥ 0.6): nearly** (0.56, 0.58; round with a ruffled edge).
- **n₀ 0.05: branched (< 0.35): yes** (0.29, 0.20), but as a few thick arms, not fine branches.
- **n₀ 0.2 in between: no**: it is the **most** branched (0.15, 0.16). Branching peaks at middling scarcity.

## By eye
- n₀ 0.2: the colony sends out fingers that split as they grow, each tip racing towards the nutrient; hollows between fingers starve. It looks like a bacterial colony on a lean plate, or a coral.
- n₀ 0.05: growth is so slow that the cells' general attraction has time to round off the fingers, which thicken into arms.
- Some four-fold bias remains (arms tend to follow the grid's axes and diagonals), weaker than Part 1's.
