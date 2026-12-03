# C367 · Genes that fit: findings

Run: thirty-two processes, `GENE=… ENV=… LAM=… node run.js` (about 100 seconds each; deterministic; states to `/tmp/c367-pos`; level 1 from C366's cache), then `python3 render.py`; `node coverage-c366.js` for the comparison.
Design in hypothesis.md, written before the run code. Date: 2026-12-03. Backlog B-90. **Where it sits: objective.** Large pictures chosen after the sheets.

## In short

**With a soft boundary and less shrinking, genes fit their space instead of sitting in it.** The frozen parents acted on the gene's particles again (pulled to their own region, pushed from others; no inner walls), and the genes
ran at scale 0.6 instead of 0.37. The **body genes now take their region's shape** (`sheet-scale0.6.png`, rows 1 and 2): spread along the arc of the green ring, split into two arms following the outer red ring
(`large-body-t4-red.png`), stretched into a crescent in the cap, round in the core; their layer order is still recognisable (body-t4 Spearman against open space 0.8 to 1.0 in all four regions). **Rings** stay rings
(roundness 0.94 to 1.00) and grow into large swirls filling their space. **Spots** gather into one to four blobs and leak a few particles past the body's edge. At scale 0.37 with the same soft boundary, the genes are
smaller and fit less (`sheet-scale0.37.png`).

What made C366 look "plonked" was the missing interaction: a boundary that only refuses steps gives a gene nothing to fit against. A boundary that pulls and pushes, as the frozen parents do here (and in C359), makes the
gene conform.

## Numbers (scale 0.6; regions core · green · red · cap)

| gene | placement | identity |
|---|---|---|
| body-t4 | 1.00 · 0.77 · 0.92 · 1.00 | order vs open space 0.8 · 1.0 · 0.8 · 1.0; cap kind 2 in core and cap |
| body-t2 | 1.00 · 0.72 · 0.93 · 1.00 | orders differ by region (as C366) |
| spots | 0.92 · 0.45 · 0.89 · 1.00 | 3 · 3 · 4 · 1 blobs |
| rings | 0.96 · 0.72 · 0.91 · 1.00 | roundness 0.94 · 0.99 · 1.00 · 1.00; 1 · 2 · 2 · 1 rings |

Scale 0.37: placement 0.87 to 1.00 in all 16. Coverage (share of the region's parents with a gene particle within 0.02) was 0.56 to 1.00 here, but also 0.58 to 1.00 for C366's compact genes (`out-coverage-c366.txt`):
the reading does not discriminate (the regions are small against its radius). Full: `out-*.txt`.

## Against the predictions

- **Coverage at 0.6 at least 0.6 in half; C366 at most 0.4 in 12 of 16**: the first held, the second **failed**: the coverage reading cannot tell a fitted gene from a compact one here. The verdict on fit is by eye.
- **Placement at least 0.8 in 12 of 16 at each scale**: held (12 at 0.6, 16 at 0.37).
- **body-t4 order kept in 3 of 4; rings roundness at least 0.7 in 3 of 4**: held (4 of 4 each).
- **By eye, genes follow their region's shape at 0.6**: held for the body genes; rings fill but stay round; spots partly.

## What it means

Composition needs the level above to **act on** the level below, not only contain it. With the frozen parents' pull and push as the boundary, a placed gene fits its region organically while keeping its character. Genes
also changed type with context: the body genes, rigid in C366's hard compartments, became adaptive here; the rings kept their roundness (polymorphic). A gene's type depends on how the environment touches it as well as on
the gene.
