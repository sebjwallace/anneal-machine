# C354 · Growth: findings

Run: nine genomes in parallel, `GENOME=… node run.js` (2 to 3 seconds each; deterministic; states and snapshots to `/tmp/c354-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlog B-72 (revisited). **Where it sits: objective.** Large pictures chosen after the sheet.

## In short

**Settle, freeze, spawn works, quickly, and grows layered forms from global to local.** Each particle froze when its own motion settled and spawned the next generation beside it; frozen parents kept acting on
their children. In 8 of 9 genomes the generations **overlapped in time** (children froze while other founders were still settling), so growth ran as a response to local settling, not as phases. Runs took 2 to 3
seconds (C323 was stopped for slowness). The hand-set **layered** genome did what it was written for: founders spread evenly across the world (spacing 0.16), each wrapped in a ring of children (0.05) and a halo
of grandchildren (0.03): a world of nested, dandelion-like units, global layout above local detail (`large-layered.png`). **Shells** gave much the same. **Clumping** collapsed into three dense balls. The six random
genomes mostly grew the same kind of founder-with-halo units, some merged into larger patches; in three of them about half the founders never settled (hollow in the pictures) and so never spawned.

**Honest reading: the growth rule shapes the result more than the genes do.** Children are born at a fixed distance from their parent, four at a time, in random directions, and the genome's pulls and pushes then
adjust them locally; so nearly every genome makes a parent with a halo. The layering is real but simple. The forms are less varied than C349's random genomes without growth.

## Numbers

| genome | steps | particles | overlap | g0 freezes (first to last) | g1 freezes | g2 freezes | spacing g0 · g1 · g2 |
|---|---|---|---|---|---|---|---|
| layered | 1,414 | 420 | yes | 157 to 952 | 260 to 1,105 | 320 to 1,412 | 0.162 · 0.046 · 0.029 |
| clumping | 754 | 420 | yes | 106 to 396 | 174 to 692 | 234 to 752 | 0.037 · 0.008 · 0.006 |
| shells | 1,113 | 420 | yes | 157 to 901 | 241 to 1,041 | 308 to 1,111 | 0.157 · 0.055 · 0.032 |
| random 1 | 2,295 | 420 | yes | 60 to 1,142 | 120 to 1,448 | 180 to 2,293 | 0.113 · 0.036 · 0.031 |
| random 2 | cap | 240 | no | 11 of 20 froze | 124 to 304 | 184 to 1,140 | 0.102 · 0.052 · 0.031 |
| random 3 | cap | 220 | yes | 10 of 20 froze | 170 to 516 | 246 to 590 | 0.099 · 0.036 · 0.024 |
| random 4 | 3,682 | 420 | yes | 332 to 3,442 | 392 to 3,560 | 452 to 3,680 | 0.114 · 0.033 · 0.030 |
| random 5 | cap | 200 | yes | 9 of 20 froze | 231 to 1,256 | 291 to 1,614 | 0.102 · 0.059 · 0.032 |
| random 6 | 607 | 420 | yes | 60 to 386 | 120 to 509 | 180 to 605 | 0.101 · 0.031 · 0.030 |

Clumping's spacings (0.006 to 0.008) are inside personal space: its pulls overwhelmed it (stacking). Full: `out-*.txt` (with genomes).

## Against the predictions

- **All three generations, at least 50 % of 420 born, in 7 of 9**: held (8 of 9; random 5 reached 48 %).
- **Overlap in 6 of 9**: held (8 of 9).
- **Layered: spacing falls with generation, g0 at least 0.12**: held (0.162, 0.046, 0.029).
- **Under 3 minutes**: held (seconds).

## What it means

The mechanism the owner described is sound and cheap: local settling triggers growth, generations overlap, frozen structure guides what comes next, and shrinking ranges per generation give global-to-local layering.
What limits it is where and how children appear: a fixed number, at a fixed distance, in random directions, so every lineage becomes a halo. The genome would shape more if birth itself were in it: where children
appear (towards the weakest pull, or along the parent's heading), how many, and with what orientation genes (C351's rings and C352's cells could then grow rather than gather).
