# C359 · Growing into the plan: findings

Run: six processes, `ARM=… TABLE=… node run.js` (about 105 seconds each: 55 for the body, 50 for the children; deterministic; states to `/tmp/c359-pos`), then `python3 render.py`. Design in hypothesis.md, written before
the run code. Date: 2026-12-03. Backlogs B-88, B-72, B-89. **Where it sits: objective.** Large pictures chosen after the sheet.

## In short

**Global layout, frozen, handed off to children who organise inside it: nested structure.** C357's body (blue core, green ring, red and yellow outer regions) was grown first and frozen; each founder then spawned one
child of a texture kind tied to its region, and only the children moved. The children stayed in their own regions (placement 75 to 99 %) and, under a texture rule, **patterned them**:

- **spots** (short pull, longer push among a texture kind): every region filled with **evenly spaced spots**, 5 to 8 per region: a ring of green spots round the blue core, red and yellow spots in the outer
  regions, a blue cluster at the centre (`large-spots-t4.png`, `sheet.png` middle row);
- **rings** (side-sensing): the green regions became **small nested ring-cells**, two or three rings deep, turning one way; other regions formed tangles; some blue rings formed outside the body
  (`large-rings-t4.png`; roundness 0.47 to 1.00 by region);
- **none** (control): children gathered into one or a few blobs per region (arcs along the green ring).

This is the owner's picture from the start of the thread: a global structure that settles and fixes, then children that fit within it and self-organise, with the global plan and the local texture each written by
a different part of the genome (the founders' table; the children's texture rule).

## Numbers

| arm · table | placement | clusters per texture kind (k0 · k1 · k2 · k3) | roundness (rings) | child spacing |
|---|---|---|---|---|
| none · 2 | 99 % | 3 · 1 · 2 · 2 | — | 0.005 |
| none · 4 | 94 % | 4 · 1 · 1 · 4 | — | 0.004 |
| spots · 2 | 89 % | 7 · 6 · 6 · 5 | — | 0.006 |
| spots · 4 | 84 % | 7 · 8 · 7 · 5 | — | 0.005 |
| rings · 2 | 77 % | 3 · 8 · 2 · 4 | 0.90 · 0.97 · 0.62 · 0.98 | 0.010 |
| rings · 4 | 75 % | 4 · 8 · 2 · 5 | 0.69 · 0.84 · 0.47 · 1.00 | 0.009 |

Full: `out-*.txt`.

## Against the predictions

- **Placement at least 0.8 in every run**: failed in the rings arm (75 and 77 %); held elsewhere. Children of the outermost regions (and blue children, whose region pull is weakest at the edge) drift out.
- **None: at most 3 clusters per texture kind on average**: held (2.0, 2.5).
- **Spots: at least 5 on average in both tables**: held (6.0, 6.75).
- **Rings: mean roundness at least 0.5 in both tables**: held (0.87, 0.75).
- **Under 5 minutes**: held (about 105 seconds).

## What it means

Texture inside a body plan needs local material concentrated in each region, and growth provides it: a frozen parent places its child in its own region. With that, a short texture rule patterns each region (spots,
rings) while the plan stays as laid down. Two cautions: children pack closer than their personal space (0.004 to 0.010 against 0.01) where the region pull is strong, and the ring rule lets children wander out.
Next steps suggested by the pictures: a texture rule per region (different textures in core, ring and cap, written in the genome); a second generation (children freeze and spawn grandchildren, as C354); and the
owner's lineage gradient (B-89), with texture rules shifting by generation.
