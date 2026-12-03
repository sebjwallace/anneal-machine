# C367 · Genes that fit: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-90. **Where it sits: objective.**

## Question

The owner, on C366's pictures: the placed genes look **hand placed, plonked in**, not organically fitted to their space; perhaps because they do not interact with the boundary, and are scaled down too much. Diagnosis: C366's
walls only refused steps (no force), and at scale 0.37 the body genes gathered into compact blobs far smaller than their region. C359's children, which the owner liked (no rule, top left), felt the frozen parents: pulled
to their own region, pushed from others. Do genes **fit** their space when the boundary acts on them and they are not shrunk so far?

## Design

C366's level 1 (C357 table 4, frozen) and genes (body-t4, body-t2, spots, rings; module files), 100 particles per placement, in the core, green, red and cap regions. Changes:
- **Soft boundary**: frozen parents act on the gene's particles (C359's rule, at the parents' scale): pull +1 over 0.01 to 0.04 from parents of the gene's own region; push −0.5 over 0.01 to 0.04 from parents of other regions;
  personal space against parents −5 inside 0.01. **No walls between regions**; a step is refused only if it leaves the body (further than 0.03 from every parent).
- **Scale**: 0.6 (less shrinking: the genes are larger than their regions and must press into them) and 0.37 (C366's scale, now with the soft boundary). Lengths and forces among the gene's own particles scale as in C365.

4 genes × 4 regions × 2 scales = 32 runs, 3,000 steps.

## Readings

- **Coverage**: share of the region's parents with a gene particle within 0.02 (does the gene fill its region?). Computed for C366's saved states too, for comparison (same reading).
- **Placement**: share of gene particles whose nearest parent is of their region's kind.
- Identity as C366 (body order against C366's open-space run; spots count and size; rings roundness).
- Pictures: parents dimmed, gene particles in normal colours (no rim).

## Predictions

- Coverage at scale 0.6 at least 0.6 in at least half of the 16 placements; C366's coverage at most 0.4 in at least 12 of 16.
- Placement at least 0.8 in at least 12 of 16 at each scale (the soft boundary holds genes in their regions).
- Identity: body-t4 order kept (Spearman at least 0.8) in at least 3 of 4 regions at scale 0.6; rings roundness at least 0.7 in at least 3 of 4.
- By eye: genes follow their region's shape (curves, crescents) at scale 0.6.
