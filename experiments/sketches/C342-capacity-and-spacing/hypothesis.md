# C342 · Capacity and spacing: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-79 with B-78. **Where it sits: exploratory.**

## Question

C341: capacity removed the blobs but gave a space-filling mesh. Add a **long-range push** between all particles (C337's spacing ingredient) and try a **lower density**: do separate, spaced chains, rings and small
nets form: open, shaped, nothing wasted?

## Design

C341's model (bonded attraction with capacity v; pushes for everyone), plus a long-range term for every pair, strength **p** at range 0.2 (triangular from 0.03, as C339's long term). **Mapped**: capacity v 2 and 3;
long push p 0 and −0.2; particles N 400 and 800. Seeds 1 to 4. 32 runs, cap 3,000 steps.

## Arithmetic

- A bonded pair at about 0.05 feels its bond's pull (up to its table strength, 0.3 to 1) against the long push there (about −0.2 × 0.24 ≈ −0.05): bonds hold. Unbonded particles 0.1 to 0.2 apart feel only the push:
  separate structures keep apart.
- At N 400, mean spacing is about 0.05, so with a push reaching 0.2 the whole box is in tension: structures should spread evenly. At N 800, crowding as in C341.
- Bond graph: rings show as cycles (edges − nodes + components > 0); with v 2, every closed component is a ring.

## Readings

1. Bonded components (connected through bonds): count, mean size, largest.
2. **Rings** (v 2): components where every particle has two bonds (closed loops); **cycles** (v 3): edges − nodes + components.
3. **Spacing** between components of at least 4: nearest distance between centres, and its variation.
4. Settling; pictures with bonds.

## Predictions

- With the push, components are more separate and more evenly spaced (spacing variation under 0.3) than without, in at least 3 of 4 seeds per setting.
- v 2, N 400, push: at least 5 closed rings in at least 2 of 4 seeds.
- More runs settle with the push than without.
