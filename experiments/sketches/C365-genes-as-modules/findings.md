# C365 · Genes as modules: findings

Run: twelve processes, `MODULE=… ARM=… START=… node run.js` (about 6.5 minutes: 2.5 for level 1, 2.3 to 4 for level 2; deterministic; states to `/tmp/c365-pos`), then `python3 render.py`. Design in hypothesis.md,
written before the run code. Modules in `modules/`. Date: 2026-12-03. Backlogs B-88, B-89. **Where it sits: objective.** Large pictures chosen after the sheet.

## In short

**A body plan packaged as a gene runs as a small copy of itself, inside itself.** The module file (`modules/body-t4.json`: kinds, counts, reaches, table, force shape, personal space, steps) was expressed at full size,
frozen, and expressed again at a smaller scale (every length and force multiplied by the scale factor). For **table 4's body** the small copy had **exactly the same plan** in every case: the same layer order
(self-similarity 1.00) and the same cap kind (yellow): free at a quarter size; **inside the frozen body's own core** at 0.36, a miniature body with a blue core, green and red rings and a yellow cap sitting in the core
of the big one (`large-body-t4-core-s1.png`); and filling the whole frozen body at 0.8 (`large-body-t4-body-s1.png`, its cap turned a different way: the plan is fixed, its orientation is not).

**Table 2's gene has two outcomes.** C357 found it gave either a four-layer onion or the onion with a side lobe. Its full-size body here took the lobed form; 5 of its 6 small copies took the onion (self-similarity 0.40),
one took the lobed form (1.00). The scaling did not change the gene; the gene itself is bimodal.

## Numbers

| module · arm | scale | self-similarity (starts 1 · 2) | cap kind (level 1 → level 2) |
|---|---|---|---|
| body-t4 · free | 0.25 | 1.00 · 1.00 | 2 → 2 · 2 |
| body-t4 · core | 0.36 | 1.00 · 1.00 | 2 → 2 · 2 |
| body-t4 · body | 0.80 | 1.00 · 1.00 | 2 → 2 · 2 |
| body-t2 · free | 0.25 | 1.00 · 0.40 | 0 → 3 · none |
| body-t2 · core | 0.31 | 0.40 · 0.40 | 0 → none · none |
| body-t2 · body | 0.80 | 0.40 · 0.40 | 0 → none · none |

Level-2 radii divided by the scale match level 1's to within about 0.002 for table 4. Full: `out-*.txt`.

## Against the predictions

- **Free: at least 0.8 in every run**: failed (table 2, start 2: 0.40, the gene's other form).
- **Inside body: at least 0.8 in 3 of 4**: failed (2 of 4: table 4 yes, table 2 no).
- **Inside core: at least 0.8 in 2 of 4**: held (table 4, both).
- **Same cap kind in at least half the runs where level 1 has a cap**: held (6 of 12: all of table 4's).

## What it means

The owner's idea works for a reliable gene: a structure can be packaged as a module, scaled, and composed into another module's region, including its own. Two conditions came out of it. The scaling rule must scale
forces with lengths (then the module behaves identically at any size). And a gene must be **reliable** (one outcome from any start) for composition to be predictable; a bimodal gene like table 2's composes into either
of its forms. A genome of modules is a program, but only modules that pass the repeatability test (C357) are dependable instructions.
