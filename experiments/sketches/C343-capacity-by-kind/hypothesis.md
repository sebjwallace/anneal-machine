# C343 · Capacity by kind: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-79. **Where it sits: exploratory.**

## Question

C342: capacity plus a long-range push gave small, open, evenly spaced rings and knots of about 8 to 10 particles. Can units grow **larger and more structured** without blobs, if kinds have **different capacities**:
some branch points or hubs (3 or 4 bonds), some strands (2), some end caps (1)?

## Design

C342's model at its best setting (long push −0.2 at range 0.2, density 400, bonds by contact, break beyond range 0.1, tables −1 to 1 plus 0.3, 4 kinds), with each kind's capacity set by the arm:

| arm | kind 0 | kind 1 | kind 2 | kind 3 |
|---|---|---|---|---|
| strands (C342's control) | 2 | 2 | 2 | 2 |
| one branch kind | 3 | 2 | 2 | 2 |
| one hub kind | 4 | 2 | 2 | 2 |
| two branch kinds | 3 | 3 | 2 | 2 |
| branch, strands, caps | 3 | 2 | 2 | 1 |

Seeds 1 to 4. 20 runs, cap 3,000 steps.

## Arithmetic

- Strands alone close into rings or stay short chains (C342). A branch point joins three strands; a hub four; so units should grow into branched shapes (a ring with tails, a star, a small net) of more particles.
- With end caps (capacity 1), chains stop growing at a cap: units become finite, molecule-like, with a definite end.
- Bond counts: mean capacity 2 (strands), 2.25 (one branch kind), 2.5 (one hub or two branch kinds), 2 (branch, strands, caps). Higher mean capacity tends towards networks (C341: capacity 3 made a gel without
  the push); the push should keep them separate.

## Readings

1. Bonded components of at least 4: count, mean size, largest.
2. **Rings and cycles** (as C342).
3. **Repetition of composition**: for components of at least 4, their kind shares; the mean pairwise cosine after subtracting the overall shares (C320's reading): above 0 means the same non-uniform composition recurs
   (molecule-like units).
4. Close neighbours per particle (no blobs: under 6).
5. Settling; pictures with bonds.

## Predictions

- Branch and hub arms: mean component size at least 1.5 × the strands arm's in at least 3 of 4 seeds, with close neighbours still under 6.
- Branch, strands, caps: repetition above 0.2 in at least 2 of 4 seeds (units of recurring make-up).
- All arms settle in at least half the runs.
