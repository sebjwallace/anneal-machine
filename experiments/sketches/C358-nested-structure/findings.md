# C358 · Nested structure: findings

Run: six processes (three arms × two pairs of tables), `ARM=… TABLES=… node run.js` (about 4 minutes; deterministic; states to `/tmp/c358-pos`), then `python3 render.py`. Design in hypothesis.md, written before
the run code. Date: 2026-12-03. Backlogs B-88, B-78, B-87. **Where it sits: objective.** Large pictures chosen after the sheet.

## In short

**No nested texture.** Making the short-reach kinds hard-edged among themselves did not pattern the inside of the body. In every arm the long kinds laid out loose regions (a yellow region, a red-and-blue region),
and the three short kinds (60 particles each) were **scattered thinly** through and around them, as sparse halos and in-between particles, never dense enough in any one place to form spots or stripes of their own
(`sheet.png`; `large-mixed-t2-s1.png`). Mixed and all-smooth arms look much the same. With side-sensing, one short kind sometimes swirled its headings round the body (roundness up to 0.57) but formed no rings.
The plan of the long kinds still repeated between starts in 3 of 4 tables (Spearman 1.00), though these six-kind plans are looser and less clean than C357's. The stiffer personal space only partly fixed the
packing (nearest spacing 0.014 to 0.033, against 0.013 in C357 and the intended 0.035).

**Diagnosis.** A local pattern needs **enough of its own kind close together**. Here each short kind is placed by its smooth pulls to the long kinds, which spread it over the whole body; its own hard-edged pulls
(reach 0.04 to 0.08) then meet only a few of its kind, too far apart. In C337 to C340 the same hard-edged forces patterned because the kind filled the world densely. So texture inside a region needs the short kinds
**concentrated in that region**: more of them, or placed there.

## Numbers (tables 1 to 4, starts 1 · 2)

| arm | plan repeatability (long kinds) | mean clumps per short kind | nearest spacing | main body share |
|---|---|---|---|---|
| all smooth | 0.50 · 1.00 · −0.50 · 0.50 | 1.3 to 4.7 | 0.015 to 0.031 | 33 to 100 % |
| mixed | 0.50 · 1.00 · 1.00 · 1.00 | 1.0 to 3.7 | 0.014 to 0.033 | 30 to 100 % |
| mixed with rings | 0.50 · 1.00 · 1.00 · −1.00 | 1.0 to 5.3; roundness up to 0.57 | 0.015 to 0.033 | 28 to 100 % |

Table 4 makes small scattered bodies (main body 28 to 51 %), so its repeatability numbers compare different fragments. Full: `out-*.txt`.

## Against the predictions

- **Packing: nearest spacing at least 0.028 in every run**: failed (0.014 to 0.033).
- **All smooth: short kinds mostly in one piece in 6 of 8**: failed narrowly (5 of 8).
- **Mixed: short kinds textured (3 or more clumps) in 6 of 8, plan repeating in 3 of 4 tables**: texture failed (2 of 8); plan held (3 of 4).
- **Rings: roundness at least 0.5 in 6 of 8**: failed.

## What it means

Global and local structure can come from different parts of the genome only if the local kinds are **where** the local pattern is to form, **in numbers**. Mixing force shapes alone does not do that. Two principled
ways: let the body plan place them, by growth (the scaffold freezes; children are born inside its regions, so their density is set by the region), or give each region its own dense short kinds that the plan's
long kinds hold strongly (a region kind and its texture kinds, like a cell type and its contents).
