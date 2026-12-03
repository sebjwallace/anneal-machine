# C379 · A topographic map: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-96. **Where it sits: exploratory.**

## Question

In vision, the eye's sheet of cells wires to the brain's visual sheet **in order**: neighbours in the eye connect to neighbours in the brain (a topographic map). Sperry's idea (chemoaffinity): both sheets carry the same graded tags, and a fibre seeks the target whose tag matches its own. C378 used a gradient to make bands (a few types); here the gradient is used **graded**: does matching levels make an ordered map?

## Design

C378's setting (C375 tissue snapshots, fixed; tips and guidance as C376 to C378, reach 6 spacings; contact with any unit connects).
- **Two sheets**: units in the left half of the tissue are sources; units in the right half are targets. Only sources send tips (3 each).
- **A graded tag**: a signal made at the top 10% of the tissue spreads on the cell graph and fades (C378's rule); a unit's tag is −ln(its mean level), roughly its distance from the top in signal lengths.
- **Matched**: a tip climbs the targets' summed field, each target weighted by exp(−(tag difference)² / 0.5²).
- **Control**: the same, with every target weighted 1 (C376's free wiring, onto the right half).
- Two tissues: 4 runs.

## Readings

- Connected share; share of connections that land on a target (not on another source).
- **Map order**: Spearman rank correlation between source tag and target tag, over connections that land on targets.
- **Tag error**: median |source tag − target tag|.

## Predictions

- Map order at least 0.8 when matched, at most 0.5 in control, in both tissues.
- Median tag error at least halved by matching.
- At least 70% of connections land on targets in both arms.
