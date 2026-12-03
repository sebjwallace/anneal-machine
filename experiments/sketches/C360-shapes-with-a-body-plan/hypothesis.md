# C360 · Shapes with a body plan: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-76 (assemblies), B-88. **Where it sits: objective** (a body plan made of shape assemblies).

## Question

C330 to C340 built rigid shape assemblies (sticks, triangles, squares, pentagons, each corner a particle of some kind): micelles, bilayers, tilings, stripes, spaced bodies; never one body with a plan. C356 and C357
then found the core ingredient for body plans: smooth forces (no end) and kinds on a ladder of reach. Can shape assemblies make a body plan with it?

## Design

C340's assemblies (rigid bodies: force / n, torque / inertia; side 0.05; core push 10 inside each assembly's circumradius against other assemblies' particles and cores; friction, dt and force scale as C319), with
C357's relationships between corner particles of different assemblies: four kinds with reaches 0.3, 0.15, 0.075, 0.04, pair reach the geometric mean, exponential shape with depth matched, all pairs (no cut-off),
plus C357's personal space (linear −5 inside 0.035). Tables: C342's tables 2 and 4 (C357's cleanest plans). Mixed world: 60 sticks, 40 triangles, 30 squares, 24 pentagons (154 assemblies, 480 particles). Starts 1 and 2.

Arms:
- **one kind per shape**: every corner of a shape is the same kind: sticks kind 0, triangles 1, squares 2, pentagons 3 (shape type = kind).
- **mixed corners**: each shape type has its own random corner kinds (C340's species by seed).

2 arms × 2 tables × 2 starts = 8 runs, cap 3,000 steps.

## Arithmetic

- One kind per shape: the plan of C357 with kinds carried by shapes: each shape type should take one layer, so the body is layered by shape (for table 4: squares in the core? the order follows the table, not
  the shape; shapes only change packing).
- Mixed corners: a shape's corners want different layers, so shapes should turn and sit across layer boundaries, like the micelles and bilayers of C330 to C333: boundaries between layers lined with
  oriented shapes.

## Readings

Main body: assemblies linked when any of their particles are within 0.05 (C340's touch), largest group; centre by circular mean. Per kind, mean radius of its particles in the main body (C357); per shape type, mean
radius of its centres. **Repeatability** between the two starts: Spearman of the kinds' radii (and of the shape types' radii). Overlap (C340's strict reading); settling; pictures.

## Predictions

- Main body holds at least 60 % of assemblies in at least 6 of 8 runs.
- One kind per shape: shape types layered the same way in both starts (Spearman at least 0.8) in both tables.
- Mixed corners: kinds layered the same way in both starts (Spearman at least 0.8) in both tables.
- Overlap at most 0.1 in every run.

## Part 2 (written after Part 1, before Part 2 was run)

Part 1: the layering repeated perfectly (Spearman 1.00 for kinds and shapes, both arms, both tables), but overlap was 0.97 to 1.00: the smooth pulls summed over 480 particles overwhelmed the cores (10) and personal
space (5), and the shapes interpenetrated into a tangle (`part1/sheet.png`). A fault of scale in the design (C357 already showed over-packing with single particles), not of the code. Part 2 scales every smooth
(exponential) term by λ, everything else unchanged: λ 0.1 and 0.03. Both arms, both tables, both starts: 16 runs.

Predictions:
- Overlap at most 0.3 at λ 0.1 and at most 0.1 at λ 0.03, in every run.
- Main body at least 60 % of assemblies in at least 12 of 16 runs (the smooth tail still gathers, more gently).
- Repeatability (kinds and shapes) at least 0.8 in at least 6 of 8 table-and-arm pairs.
