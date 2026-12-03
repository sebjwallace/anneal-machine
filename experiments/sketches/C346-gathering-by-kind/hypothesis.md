# C346 · Gathering by kind: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-78. **Where it sits: exploratory.**

## Question

C345: uniform bands of pull and push, the same for every pair, tiled the world evenly ("too much balance", the owner). In the owner's earlier experiments, particles of one kind gathered first, and once a
group had enough mass ("centre of gravity"), other kinds joined and interacted: structure built in stages. Here kinds matter at every range: **each kind pulls its own kind strongly at short range, and other
kinds weakly at long range**. Each long pull is small, but they add up, so a clump draws others only once it is big.

## Design

Plain particles, no bonds, C345's personal space (linear push −5 inside 0.035), N 400, 4 kinds (100 each), all pairs, C319's motion, random starts (C342's by seed). By distance d:

- **same kind**: triangular pull +1 from 0.035 to 0.1;
- **different kinds**: triangular pull +w from 0.1 to R (zero inside 0.1, so different kinds do not pull at contact: clumps can meet without mixing).

Arms: **w 0** (control: own-kind clumps only), and w 0.02 or 0.05 with R 0.2 or 0.35. 5 arms × seeds 1 to 4 = 20 runs, cap 3,000 steps.

## Arithmetic

- Own-kind pull at contact range acts on about 6 to 10 neighbours with strength up to 1: clumps of one kind form in tens of steps (C337).
- A different-kind clump of m particles at distance 0.1 to R pulls with up to w × m: for w 0.05, a single particle (0.05) is far weaker than the short pull holding clumps together, but a clump of 20 pulls
  with about 1: comparable to own-kind bonding. So the cross pull matters only between clumps, after they form: staging.
- No push at long range: nothing stops bodies merging; I expect few bodies (one or two at R 0.35, several at R 0.2, as clumps only feel neighbours within 0.2).

## Readings

At steps 50, 150, 400, 1,000 and the end:
1. **Own-kind share of close neighbours** (within 0.045): above 0.25 (random) means kinds separated.
2. **Clumps**: single-kind single-link clusters at 0.05 of at least 3; count and mean size.
3. **Bodies**: single-link clusters of all particles at 0.08 of at least 10; count; **kinds per body** (a body counts a kind if it holds at least 5 of it).

At the end: empty share (5 × 5), settling, pictures.

## Predictions

- **Staging**: in the w > 0 arms, own-kind share is at least 0.7 by step 150, while the mean kinds per body is still under 1.5 at step 150 and rises to at least 2 by the end, in at least 3 of 4 seeds.
- Control (w 0): bodies stay single-kind (kinds per body under 1.2 at the end).
- R 0.2: more bodies at the end than R 0.35 (same w) in at least 3 of 4 seeds.
- Own-kind share stays above 0.6 at the end in every w > 0 run (kinds stay segregated inside bodies: clumps touching, not mixing).
