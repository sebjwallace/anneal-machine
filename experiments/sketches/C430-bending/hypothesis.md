# C430 · Bending: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. The owner: show, as a video, how the bond settings look when a small tissue is bent, as tissues are bent in development; do not tune it to work. **Where it sits: a look (exploratory), small and fast.**

## Design
- C429's four genes (one kind, type-blind cohesion; **liquid**: no bonds; **elastic**: bonds never break; **plastic**: break at strain 0.25; **soft**: break at 0.08), each with **260 cells** laid out as a strip (1.3 long, 0.18 high) in a disc world of radius 2.0. Seed 1 for the video; seed 2 for readings only.
- **Settle** 400 steps (bonds form). **Bend** 1,500 steps: the cells in each end sixth of the strip (by position at the start of bending) are pushed up and towards the middle (force 0.01 up, 0.006 inwards), folding the strip into a U. **Release** 1,500 steps.
- Video: the four genes side by side, bonds drawn as lines, pushed cells marked.
- Engine: `external` now also receives the bond map (read only, for drawing); genes without bonds unchanged (checked).

## Readings
- Ends' distance apart (relative to the start) at the end of bending and after release (does the fold spring back?); pieces (does it tear?); neighbours kept.

## Expectations (loose, since this is a look)
- **liquid**: bends and stays bent (it kept shape in C429), and may tear on the outside of the bend.
- **elastic**: bends least, springs back most, does not tear.
- **plastic**: bends and keeps the fold, with bonds breaking on the outside of the bend.
- **soft**: like the liquid.

## Part 2 (added after Part 1's runs, before Part 2 was run)

**Part 1 did not bend the strip.** By eye (the video) the ends lifted as blocks and the strip only dished into a shallow curve; the ends came in only to 0.80 to 0.83 of their distance in every gene, and nothing sprang back. The push (0.01 up, 0.006 inwards for 1,500 steps) was too weak to fold a strip about 5 cells thick. That is my test load, not the tissue, and it was the same for every gene.

**The one fix: a load that folds.** A thinner, longer strip (1.6 long, 0.12 high, 260 cells, about 3 to 4 cells thick); the end sixths pushed harder and for longer (0.03 up, 0.015 inwards, 2,500 steps); release 2,000 steps. Still the same load for every gene; nothing about the genes changes. Video at one frame per 5 steps, bonds drawn brighter.
