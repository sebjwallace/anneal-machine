# C452 · Gradients: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-05. The owner: have we tried properties that change gradually across a tissue (direction, strength, length, even the forces)? No: until now everything was uniform or changed in steps by region (C446). Here, on the curling strip, one property changes gradually along its length. **Where it sits: exploratory, on the main line** (an engine addition). One run each.

## Engine
`fibers.gradient = { of: 'stiffness' | 'restScale' | 'axis', from, to }`: the value changes linearly from the leftmost to the rightmost cell at the start, by the fiber's midpoint (stiffness, length) or by the cell laying it out (direction); fixed when the fiber forms. Genes without it are unchanged (checked). The push gradient uses the engine's existing state and blend sections (C442): blue cells' state is their position along the strip, so their push rises from nothing at the left end to full at the right.

## Design
C443's curling strip (orange contracting on top, blue expanding below, all 6 fibers to nearest cells, fixed), made longer (6 rows × 66 columns), push ×8. 4,000 steps.
- **uniform** (the comparison).
- **push gradient**: blue's push from 0 (left end) to ×8 (right end).
- **stiffness gradient**: fibers from 10 (left) to 60 (right).
- **grain gradient**: half the fibers reach up to 7 cells, their direction turning from along the strip (left) to across it (right).
- **length gradient**: fibers' set point from 1.0 (left) to 1.3 (right) of their starting length (fibers increasingly push).

## Readings
Turn along the strip in stretches of 6 columns (the curvature profile, left to right); total turn; by eye.

## Expectations (loose)
- **push gradient**: curvature rising steadily from left to right: a **spiral** (curl tightening towards one end), the strip rolling up at its right end.
- **stiffness gradient**: more curl at the soft (left) end, less at the stiff end.
- **grain gradient**: straight at the left (along-grain, C444), folding at the right (across-grain).
- **length gradient**: the right end lengthens; little curl (all layers lengthen together).
