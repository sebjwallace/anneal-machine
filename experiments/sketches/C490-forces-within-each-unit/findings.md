# C490 · Forces within each unit: findings

Date: 2026-12-06. Data: `out-all.txt`, `out-form.txt`, `out-pieces.txt`, `sheet-s1.png`, `sheet-s2.png` (kind above, territory below), `video-forces-within-each-unit.mp4` (seed 2).

| arm | units | contacts | solidity | pieces at the end | form |
|---|---|---|---|---|---|
| commit (control) | 6 / 8 | 5.9 / 6.0 | 0.80 / 0.80 | 1 / 1 | C486's lobed body with arms |
| within | 4 / 6 | 10.5 / 8.8 | **0.96 / 0.96** | 1 / 1 | a **round**, compact body; units packed as patches |
| apart | 6 / 7 | 7.3 / 7.1 | 0.64 / 0.66 | **7 / 8** | **the body splits into separate pieces, each one unit** |

- **Pulls within each unit rounded the body off.** No lobes: solidity rose to 0.96 (round) from the control's 0.80, and the arms disappeared.
  - Each unit's cells pull together, and units press against each other, so the body packs into one rounded mass of patches.
  - Contacts rose to 9 to 10.5, a mild squeeze, though pulls stopped at contact. Units fell to 4 to 6, so some territories merged.
- **Adding a push between neighbouring units' rims split the body into its units.**
  - In both seeds the body ended as 7 or 8 separate pieces. Every piece of 10 cells or more was **made of a single unit** (purity 1.00 in 11 of 12 pieces; 0.74 in one), and most carry their own core.
  - The first split came at step 20,200 (seed 2) and 41,450 (seed 1), while the body was still growing. Units kept separating as they formed.
  - Each piece keeps beating with its own pacemaker. Pieces without a core cell are rim-only units whose core was at the edge.
- **Commitment held** in every arm (0.03 to 0.05 kind switches per cell per 10,000 steps).

## In short
Forces given a per-unit job reshape the body, unlike C489's body-wide table. But not into lobes:
- **pulls within units** round the body into one compact mass;
- **pulls within plus a push between units** split it into its units: the body divides into separate, unit-sized pieces, each with its own beat. That is the budding C472 sought, done by force between units rather than by cutting where waves meet.

Lobes sit between these two outcomes: units that bulge apart but stay joined. That needs the push between units to be weaker than the hold between them, or a binding that crosses unit seams.
