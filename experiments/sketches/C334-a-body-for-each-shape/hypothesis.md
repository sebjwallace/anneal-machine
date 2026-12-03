# C334 · A body for each shape: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-76, the owner's idea after C330 to C333. **Where it sits: exploratory.**

## The idea

Shapes overlapped in C330 (triangles sliding through each other): an assembly is only its corner points, with nothing in between. The owner: a mutual push from the centre of each assembly, acting on
everything outside the assembly but not on its own members, not too strong, so shapes don't overlap and meet at their edges, composing structure from there. This is **excluded volume**: the shape's
own body. Patchy-particle models are built the same way (a hard core plus sticky sites).

## The model

C330's rigid assemblies and particle force, plus a **core** at each assembly's centre, of radius ρ = the shape's circumradius (a stick: half its length):
- core of A on a particle j of another assembly, at distance d < ρ_A: a push of size **k** × (1 − d / ρ_A), along the line, equal and opposite;
- core of A on core of B, at distance d < ρ_A + ρ_B: a push of size k × (1 − d / (ρ_A + ρ_B)).
Forces are scaled like the particle force (× range); a core's force acts on its assembly's centre (no turning from it). Balanced, so there is still one energy and the world should settle.

**Mapped**: k 0 (C330, the control), 0.5, 1 (a particle's own push at contact is 1). Shapes: sticks, triangles, squares, pentagons (C330's species and tables per seed; side 0.05); seeds 1 to 4. 48 runs.

## Arithmetic

- Circumradius at side 0.05: stick 0.025, triangle 0.029, square 0.035, pentagon 0.043. The particle push zone is 0.03 (0.3 of range), so without a core a corner can sit 0.03 from a neighbour's corner,
  i.e. inside a neighbour's shape (most of a triangle is within 0.03 of a corner). A core of radius ρ pushes anything inside the shape outwards; at k 0.5, a particle halfway in feels 0.25, comparable
  to a moderate pull (pulls are up to 1 at 0.065): enough to stop deep overlap, not enough to stop edges touching.
- Cost: cores add one point per assembly: about a third more work; about a minute per arm.

## Readings

1. **Overlap**: share of assemblies with any other assembly's particle inside 0.8 × its circumradius of its centre.
2. Settling (steps; cap 3,000); clusters; contacts; regularity (as C330).
3. Pictures, side by side with C330's (k 0).

## Predictions

- Overlap falls with k: at k 0.5 under half of k 0's, in every shape.
- Settling no worse than k 0 (at least as many settle).
- With cores, triangles, squares and pentagons meet edge to edge: tilings, rings, chains of shapes (by eye), rather than dense balls.

---

## Part 2 · stronger cores, and a corrected overlap reading (added after Part 1 ran and was looked at; disclosed)

**Part 1**: cores at k 0.5 and 1 barely changed overlap; squares still stacked into tubes and pentagons into piles. **The overlap reading was also flawed**: "a foreign particle within 0.8 of the
circumradius" counts a neighbour merely touching an edge from outside (a triangle's edges are much nearer its centre than that). Corrected reading (`inside.py`): a foreign particle **strictly inside**
the polygon (sticks: within 0.01 of the stick between its ends). It told the same story (Part 1: squares 0.90 to 0.99 at k 1).

**Part 2**: k **3** and **10** (pulls from a crowd of corners sum to several units, so a core needs that order to hold its body; k 10 checks whether too strong a core stiffens the world so it won't settle).
Predictions: inside overlap at k 3 under half of k 0's for triangles, squares and pentagons in at least 3 of 4 seeds; settling at least as good as k 0 at k 3; at k 10 shapes meet edge to edge but
some runs may fail to settle. C335 then takes k by its rule over k 0.5, 1, 3, 10.
