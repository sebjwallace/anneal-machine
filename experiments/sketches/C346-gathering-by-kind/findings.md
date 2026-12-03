# C346 · Gathering by kind: findings

Run: five arms in parallel, `W=… R=… TAG=… node run.js` (about 2 minutes; deterministic; states to `/tmp/c346-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlog B-78. **Where it sits: exploratory.** Large pictures chosen after the sheet.

## In short

**Kind-specific ranges broke the balance and gave composite bodies: rosettes.** Each kind gathered into round clumps of its own kind, and the weak long pull between kinds then drew clumps of different kinds
together into flower-like bodies: one clump at the centre, four to eight clumps of other kinds packed around it like petals, each still pure (`sheet.png`, rows 2 to 5; `large-w0.05-r0.35-s4.png`). The kinds never
mixed (own-kind share of close neighbours 0.75 to 0.87 at the end). Range set how many bodies: a cross pull reaching 0.2 gave three to five rosettes per world with empty space between (empty share 0.24 to
0.52); reaching 0.35, one or two larger ones (empty share 0.44 to 0.80). Without the cross pull (w 0) the clumps stayed small and spread evenly (empty 0), with no bodies.

This is the first time in the tangent that a world built **two levels with several bodies**: pure clumps inside, composite bodies above, spaced apart, without any long push.

## Numbers (seeds 1 · 2 · 3 · 4, end)

| arm | own-kind share | bodies | clumps (mean size) | empty share | settled |
|---|---|---|---|---|---|
| w 0 | 0.88 · 0.86 · 0.86 · 0.83 | (reading broken) | 53 to 59 (6.0 to 6.7) | 0 | 4 of 4 (396 to 522) |
| w 0.02, R 0.2 | 0.82 · 0.80 · 0.81 · 0.80 | 4 · 2 · 4 · 4 | 24 to 31 (12.8 to 16.6) | 0.44 · 0.44 · 0.36 · 0.28 | 2 of 4 |
| w 0.02, R 0.35 | 0.83 · 0.81 · 0.82 · 0.87 | 1 · 3 · 2 · 2 | 8 to 19 (21 to 49) | 0.72 · 0.44 · 0.64 · 0.68 | 4 of 4 |
| w 0.05, R 0.2 | 0.76 · 0.77 · 0.75 · 0.76 | 5 · 3 · 4 · 4 | 19 to 27 (14.5 to 20.8) | 0.24 · 0.52 · 0.40 · 0.40 | 4 of 4 |
| w 0.05, R 0.35 | 0.85 · 0.80 · 0.81 · 0.79 | 1 · 2 · 2 · 2 | 6 to 14 (28 to 66) | 0.72 · 0.68 · 0.72 · 0.80 | 4 of 4 (475 to 683) |

Snapshots at steps 50, 150, 400 and 1,000 are in `out-*.txt`.

## Against the predictions

- **Staging (own-kind share at least 0.7 by step 150; kinds per body under 1.5 at 150 and at least 2 at the end)**: the own-kind part held in both w 0.02 arms and w 0.05 at R 0.2 (0.75 to 0.83 at step 150),
  and failed at w 0.05, R 0.35 (0.59 to 0.71: clumps met before they had finished forming). The kinds-per-body part **cannot be judged**: the bodies reading is broken (see disclosures).
- **Control: bodies single-kind**: cannot be judged by the reading; by eye, the control has no bodies at all, only small pure clumps spread evenly.
- **R 0.2 more bodies than R 0.35**: held (w 0.02: 3 of 4 seeds; w 0.05: 4 of 4).
- **Own-kind share above 0.6 at the end in every cross-pull run**: held (0.75 to 0.87).

## What it means

The owner's picture works: pure groups first, then groups of groups, because the cross pull is weak per particle and only adds up once a clump is big. Kinds that pull each other only beyond contact meet without
mixing, so the bodies are made of distinct parts. The cross pull's reach sets the spacing and number of bodies, with no push needed at the large scale: unlike C344 and C345, where uniform bands tiled the world
or made one body. Open: whether the stages really run in order (the reading failed), and whether a third level (rosettes of rosettes) follows from a still weaker, still longer pull.
