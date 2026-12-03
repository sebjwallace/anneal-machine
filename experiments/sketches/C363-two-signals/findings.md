# C363 · Two signals: findings

Run: six processes, `ARM=… TABLE=… node run.js` (about 2.5 minutes each; deterministic; states to `/tmp/c363-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code. Date: 2026-12-03.
Backlogs B-89, B-88. **Where it sits: objective.** Large pictures chosen after the sheet.

## In short

**A second signal gives the body a front and a back.** With signal A from the core and signal B from the cap kind (the parent kind sitting furthest to one side, chosen by the body: offset 0.69 and 1.15), children
expressing both made bodies that are **polarised along an axis**:

- **flag two** (kind from high or low A and high or low B): a **yellow mass on the cap side** (low A, high B), a **white core** (high A, low B) and a **blue crescent wrapping the opposite side** (low A, low B), in both
  tables (`large-flag2-t2.png`, `large-flag2-t4.png`): a head, a middle and a tail-sheath. Separation along the axis between high-B and low-B kinds 1.59 and 1.76 body radii.
- **graded two** (reach set by A, cluster size scaled up by B): the **largest cluster sits at the cap end**, smaller ones trailing away round the rest of the body (`large-graded2-t4.png`); front-back gradient in
  cluster size 0.39 and 0.79.
- **graded** (one signal, C362 reproduced): radial, but already lopsided in table 4 (front-back 0.81), because that body's core sits off-centre: one signal can give an axis when the body itself is lopsided.

## Numbers

| arm · table | cap kind (offset) | front-back Spearman (size vs position on axis) | separation (high B − low B), kinds |
|---|---|---|---|
| graded · 2 | 0 (0.69) | 0.20 | — |
| graded · 4 | 2 (1.15) | 0.81 | — |
| graded two · 2 | 0 (0.69) | 0.39 | — |
| graded two · 4 | 2 (1.15) | 0.79 | — |
| flag two · 2 | 0 (0.69) | — | 1.59 · kinds 6 / 54 / 189 / 151 |
| flag two · 4 | 2 (1.15) | — | 1.76 · kinds 0 / 84 / 241 / 75 |

No child left the body. The kind "high A and high B" barely appears (6 and 0 children): the core and the cap do not overlap. Full: `out-*.txt`.

## Against the predictions

- **Cap offset at least 0.5 in both tables**: held (0.69, 1.15).
- **Graded two: front-back at least 0.3 in both; graded at most 0.15 in both**: graded two held (0.39, 0.79); the control failed (0.20, 0.81): table 4's body already has an axis from one signal.
- **Flag two: separation at least 0.5 in both**: held (1.59, 1.76).
- **By eye, lopsided along the axis**: held in both two-signal arms.

## What it means

Two signals from the frozen body give each child two coordinates (centre to edge, and towards or away from the cap), and one shared genome expressed by them builds a body with a head, a middle and a tail-sheath, all
lined up on the body's own axis. This is positional information in the developmental-biology sense, arising from the body's own layout: the first level sets the coordinates, the next level reads them. The control
shows a lopsided body can give an axis even from one signal; the second signal makes it explicit and stronger in table 2.
