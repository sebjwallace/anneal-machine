# C386 · Columns and a small world: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-103, B-106. **Where it sits: exploratory.**

## Question

C385: local wiring by touch stays inside units but is like-to-like; links between a unit's centre and its wall (the "top to bottom" of a column) are few. Two steps:
1. **Unlike-first**: if centre cells reach first for wall cells and wall cells for centre cells (as cortical cells target other layers), do units become column-like circuits joining their two layers, still inside units?
2. **A small world**: add C384's long-range bundles to the local wiring. Brains have high clustering (dense local wiring) and short paths (a few long links). Does the tissue's wiring become a small world?

## Design

The frozen composite tissues; C385's roles, units and budget (6 nearest within reach), reach 3 sp; touch candidates (any cell), so the whole tissue is wired and connected.
- **Touch** (C385's touch rule at 3 sp).
- **Unlike-first**: centre and wall cells take up to 3 of their choices from the other role first (nearest first), then fill to 6 by nearest; all other cells as touch.
- **+ bundles**: C384's control connections (20 per inner-layer unit, those that connected) added as edges, each joining the centre cell nearest its start to the cell nearest its end.
4 graphs × 2 tissues.

## Readings

- Red units: centre–wall edges, inside share (as C385).
- Whole graph (largest connected part): **clustering** C, **mean path length** L in hops (breadth-first from 300 sampled cells), and both for a random graph with the same cells and edges (C_r = k / n, L_r = ln n / ln k); **small-world index** σ = (C / C_r) / (L / L_r).

## Predictions

- Unlike-first: centre–wall edges at least three times touch's; inside share still at least 90%.
- Adding bundles cuts mean path length by at least 25% while clustering falls by under 5%.
- σ rises with bundles in every case.
