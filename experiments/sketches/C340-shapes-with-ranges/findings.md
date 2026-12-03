# C340 · Shapes with ranges: findings

Run: `ARM=one`, `ARM=pairs`, `ARM=reference node run.js` (3 to 4.5 minutes each, in parallel; deterministic; states to `/tmp/c340-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlogs B-78 and B-76. **Where it sits: exploratory.** Nothing changed after the run; large pictures chosen after the sheets.

## In short

**With shapes, ranges made stripes and spaced bodies.** The reference relationships (own kind pulls close, other kinds push far), which gave single particles a lattice of dots (C337), gave shapes **stripes**:
sticks in parallel rows, triangles in wavy bands, squares in curving parallel chains like a fingerprint, and in one world squares closed into a ring. In 15 of 16 reference worlds one connected structure spanned the
space; its lanes are evenly spaced. This is the striped phase that short-range attraction with long-range repulsion gives when the units are not round dots: a shape carries several kinds at its corners, so it can't
collapse into a dot and lines up into lanes instead, the same family as the chemistry thread's stripes. With **random ranges per pair**, many worlds made separate bodies (stick micelles, rosette balls of triangles,
square barrels) spaced evenly: nearest-neighbour spacing variation 0.02 to 0.15 in 11 of the 13 worlds with several clusters, the spaced bodies that C338 and C339 were after, though not concentric.

## Numbers

| arm | worlds forming one spanning structure | worlds with separate clusters: spacing variation |
|---|---|---|
| one range | 7 of 16 | 0.08 to 0.27 (9 worlds) |
| ranges per pair | 3 of 16 | 0.02 to 0.32; **11 of 13 under 0.2** |
| reference | 15 of 16 (striped) | – |

Settled within the cap: one range 10 of 16, ranges per pair 13 of 16, reference 11 of 16. Overlap and contacts by world in `out-*.txt`.

## Against the predictions

- **Reference: evenly spaced clusters in 3 of 4 seeds per world**: **failed as stated**: not clusters but evenly spaced stripes (one connected structure).
- **Ranges per pair look different from one range in half the runs**: held (by eye, most runs).

## What the pictures show

`sheet-one.png`, `sheet-pairs.png`, `sheet-reference.png` (rows sticks, triangles, squares, mixed; columns seeds). `large-reference-triangles-s1.png`, `large-reference-mixed-s4.png`, `large-pairs-triangles-s2.png`. Reference:
parallel lanes of shapes, fingerprint-like, a closed ring of squares; pairs: spaced micelles, rosettes and barrels; one range: C334-like nets, tilings and stacks.

## What it means

Range carries over to shapes and gives the two pattern families the project has met in chemistry: spots and stripes. Which one appears depends on the units: round single particles make spots (C337), shapes with
mixed corners make stripes; random ranges with shapes made spaced bodies. Strength decides who binds, range decides spacing, and the shape decides spots or stripes.
